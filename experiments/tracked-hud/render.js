// Approved eye crosshair centers in SVG coordinates, including the 18-unit
// group translation. Type 03 has a slight slope between its two markers.
const crosshairs = [
  [154, 96, 438, 96],
  [137, 91, 459, 91],
  [133, 99, 439, 91],
  [138, 105, 456, 105],
  [132, 106, 451, 106]
];

export function createRenderer(canvas, filter) {
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  const grid = document.createElement('canvas');
  const resolution = filter.settings.resolution;
  grid.width = grid.height = resolution;
  const pixels = grid.getContext('2d', { willReadFrequently: true });
  const process = filter.create(resolution, resolution, filter.settings);

  function filtered(frame) {
    pixels.drawImage(frame, 0, 0, resolution, resolution);
    const image = pixels.getImageData(0, 0, resolution, resolution);
    process(image.data);
    pixels.putImageData(image, 0, 0);
    return grid;
  }

  return function draw(frame, pose, images, selected, fit, useRipley) {
    if (frame) {
      ctx.drawImage(useRipley ? filtered(frame) : frame, 0, 0, size, size);
    } else {
      ctx.clearRect(0, 0, size, size);
      pixels.clearRect(0, 0, resolution, resolution);
    }
    if (!pose) return;

    const { span, angle, mouthWidth } = pose;
    function place(name, x, y, scale, correction = 0) {
      const image = images[name][selected[name]];
      const point = pose[name];
      const factor = scale * fit.scale / 100;
      ctx.save();
      ctx.translate(point.x, point.y);
      ctx.rotate(angle);
      ctx.translate(0, span * fit[name] / 100);
      ctx.rotate(-correction);
      ctx.scale(factor, factor);
      ctx.drawImage(image, -x, -y);
      // At webcam distances the cyan strokes can be narrower than one
      // pixel. Reinforce their coverage without changing the SVG geometry.
      if (factor < 0.5) {
        ctx.globalAlpha = Math.min(1, (0.5 - factor) * 4);
        ctx.drawImage(image, -x, -y);
      }
      ctx.restore();
    }

    const [ax, ay, bx, by] = crosshairs[selected.eyes];
    place('eyes', (ax + bx) / 2, (ay + by) / 2,
      span / Math.hypot(bx - ax, by - ay), Math.atan2(by - ay, bx - ax));
    // Align the nasal guide with the tip and the lip seam with the aperture.
    // Keep the natural width differences between the five nose designs.
    place('nose', 210, 188, span / 300);
    place('mouth', 318, selected.mouth === 3 ? 104 : 118, mouthWidth / 400);
  };
}
