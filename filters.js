// RIPLEY adapted from Yautja by Pete Hottelet (MIT, license below).
// https://github.com/petehottelet/yautja/tree/ad4a271b87e5be4c2dfca935587a2dc8798faaf6/src/yautja
// See looks.py (ripley), thermal.py (CinematicHeatField), render.py and colors.py.
const ripleySettings = {
  resolution: 256,       // Longest edge of the processing grid, in pixels.
  contrast: 1.10,
  warmthBias: 0.4,       // Extra weight for warm colors (red minus blue).
  gamma: 0.6,            // Lower values brighten midtones.
  patchRadius: 0.025,    // Fraction of frame height.
  patchMix: 0.55,        // Balance between local detail and broad patches.
  bandMix: 0.2,
  bands: 16,
  // Heat position, red, green, blue.
  palette: [
    [0,    13,  14,  9],
    [0.25, 20,  20, 12],
    [0.46, 54,  32,  9],
    [0.63, 129, 57,  4],
    [0.82, 211, 93, 12],
    [1,    238, 176, 61]
  ]
};

// Precompute the temperature curve, gentle banding and linear palette interpolation.
function ripleyLookup({ gamma, bands, bandMix, palette }) {
  const table = new Uint8Array(256 * 3);
  for (let i = 0; i < 256; i++) {
    const level = i / 255;
    const ambient = 0.17 + 0.22 * level;
    const warmth = level ** gamma;
    const banded = warmth + bandMix * (Math.round(warmth * bands) / bands - warmth);
    // Blend shadows into the cool ambient range without a segmentation mask.
    const blend = Math.min(1, level / 0.45);
    const heat = ambient + blend * (banded - ambient);
    let stop = 1;
    while (heat > palette[stop][0]) stop++;
    const low = palette[stop - 1];
    const high = palette[stop];
    const t = (heat - low[0]) / (high[0] - low[0]);
    for (let c = 1; c <= 3; c++) {
      table[i * 3 + c - 1] = low[c] + t * (high[c] - low[c]);
    }
  }
  return table;
}

// Sliding box average with clamped edges. Transpose on write so the next pass
// runs along the other axis and restores the original orientation.
function blurRows(source, target, width, height, radius) {
  const span = radius * 2 + 1;
  for (let y = 0; y < height; y++) {
    const row = y * width;
    let sum = source[row] * radius;
    for (let x = 0; x <= radius; x++) sum += source[row + Math.min(x, width - 1)];
    for (let x = 0; x < width; x++) {
      target[x * height + y] = sum / span;
      sum -= source[row + Math.max(0, x - radius)];
      sum += source[row + Math.min(width - 1, x + radius + 1)];
    }
  }
}

function createRipley(width, height, settings) {
  const { contrast, warmthBias, patchMix, patchRadius } = settings;
  const colors = ripleyLookup(settings);
  const radius = Math.round(height * patchRadius);
  const local = new Float32Array(width * height);
  const scratch = new Float32Array(local.length);
  const broad = new Float32Array(local.length);

  return function process(pixels) {
    // Yautja's luminance path with a color bias in place of pose and surface masks.
    for (let i = 0, p = 0; i < local.length; i++, p += 4) {
      const r = pixels[p], g = pixels[p + 1], b = pixels[p + 2];
      const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      const level = (luma - 127.5) * contrast + 127.5 + warmthBias * (r - b);
      local[i] = Math.max(0, Math.min(255, level));
    }
    blurRows(local, scratch, width, height, radius);
    blurRows(scratch, broad, height, width, radius);
    for (let i = 0, p = 0; i < local.length; i++, p += 4) {
      const index = 3 * Math.round(local[i] + patchMix * (broad[i] - local[i]));
      pixels[p] = colors[index];
      pixels[p + 1] = colors[index + 1];
      pixels[p + 2] = colors[index + 2];
    }
  };
}

// Each filter builds an in-place RGBA processor once per input size.
const videoFilters = {
  ripley: { settings: ripleySettings, create: createRipley }
};

function createFilterPreview(video, canvas, onError) {
  const useVideoFrames = typeof video.requestVideoFrameCallback === 'function';
  let pending = null;

  function stop() {
    if (pending !== null) {
      if (useVideoFrames) video.cancelVideoFrameCallback(pending);
      else cancelAnimationFrame(pending);
      pending = null;
    }
    canvas.hidden = true;
    canvas.width = 0; // Discard the previous preview and its backing buffer.
  }

  function setFilter(filter) {
    stop();
    if (!filter) return;

    let ctx, process;
    let sourceWidth = 0, sourceHeight = 0;
    let lastTime = -1;
    function draw() {
      pending = null;
      try {
        if (video.readyState >= 2 && (useVideoFrames || video.currentTime !== lastTime)) {
          const { videoWidth, videoHeight } = video;
          if (videoWidth !== sourceWidth || videoHeight !== sourceHeight) {
            sourceWidth = videoWidth;
            sourceHeight = videoHeight;
            const scale = Math.min(1, filter.settings.resolution / Math.max(videoWidth, videoHeight));
            canvas.width = Math.max(1, Math.round(videoWidth * scale));
            canvas.height = Math.max(1, Math.round(videoHeight * scale));
            ctx = canvas.getContext('2d', { willReadFrequently: true });
            process = filter.create(canvas.width, canvas.height, filter.settings);
          }
          const { width, height } = canvas;
          ctx.drawImage(video, 0, 0, width, height);
          const frame = ctx.getImageData(0, 0, width, height);
          process(frame.data);
          ctx.putImageData(frame, 0, 0);
          if (canvas.hidden) canvas.hidden = false;
          lastTime = video.currentTime;
        }
        pending = useVideoFrames ? video.requestVideoFrameCallback(draw) : requestAnimationFrame(draw);
      } catch (error) {
        stop();
        onError(error);
      }
    }
    draw();
  }

  return { setFilter };
}

/*
MIT License

Copyright (c) 2026 Pete Hottelet

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
