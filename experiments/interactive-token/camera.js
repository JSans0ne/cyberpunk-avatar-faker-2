// Adapted from the isolated Face Landmarker test. Reuse its pinned local vendor files.
const vendor = new URL('../mediapipe/vendor/', import.meta.url);

// Suppress small movements near center. Snap with hysteresis because a small
// continuous change can switch an entire cell in the token's discrete grid.
function axis() {
  let smooth = 0;
  let output = 0;
  return (value, alpha) => {
    const target = Math.abs(value) < 0.06 ? 0 : Math.max(-1, Math.min(1, value));
    smooth += (target - smooth) * alpha;
    if (Math.abs(smooth - output) > 0.04) output = Math.round(smooth * 20) / 20;
    return output;
  };
}

function motionMapper(onMotion) {
  const spacing = axis();
  const alignment = axis();
  let previousTime;
  return (points, width, height, now) => {
    let horizontal = 0;
    let roll = 0;
    if (points?.length) {
      // In mirrored screen coordinates, use only position and rotation.
      // Never scale synthetic features by eye distance or face dimensions.
      const a = points[33];
      const b = points[263];
      horizontal = (0.5 - (a.x + b.x) / 2) / 0.25;
      const angle = Math.atan2((a.y - b.y) * height, (b.x - a.x) * width);
      roll = angle / (Math.PI / 8);
    }
    // Ease back to the manual values when the face leaves the frame.
    const elapsed = previousTime === undefined ? 40 : Math.min(now - previousTime, 100);
    previousTime = now;
    const alpha = 1 - Math.exp(-elapsed / 160);
    onMotion(spacing(horizontal, alpha), alignment(roll, alpha), Boolean(points?.length));
  };
}

export function setupCamera(onMotion) {
  const video = document.querySelector('video');
  const overlay = document.getElementById('landmarks');
  const context = overlay.getContext('2d');
  const toggle = document.getElementById('toggle');
  const status = document.getElementById('cameraStatus');
  const state = document.getElementById('cameraState');
  const standby = document.getElementById('standby');
  const instructions = status.textContent;
  let current = null;

  function stop(message = instructions) {
    const session = current;
    current = null;
    if (session) {
      cancelAnimationFrame(session.frame);
      session.abort.abort();
      session.stream?.getTracks().forEach(track => track.stop());
      video.srcObject = null;
      overlay.width = 0;
      session.model?.close();
      session.model = null;
    }
    standby.hidden = false;
    toggle.textContent = 'Start camera';
    state.textContent = 'Off';
    status.textContent = message;
    onMotion(0, 0, false);
  }

  function draw(points) {
    if (overlay.width !== video.videoWidth || overlay.height !== video.videoHeight) {
      overlay.width = video.videoWidth;
      overlay.height = video.videoHeight;
      context.fillStyle = '#65ffe5';
    }
    const { width, height } = overlay;
    context.clearRect(0, 0, width, height);
    const label = points?.length ? 'Live' : 'Looking for face';
    if (state.textContent !== label) state.textContent = label;
    if (!points?.length) return;
    const size = Math.max(2, width / 240);
    for (const { x, y } of points) {
      context.fillRect(x * width - size / 2, y * height - size / 2, size, size);
    }
  }

  function run(session) {
    const mapMotion = motionMapper(onMotion);
    let lastTime = -1;
    let lastFrame = -Infinity;
    function nextFrame(now) {
      if (current !== session) return;
      // Synchronous CPU inference. Skip duplicate frames and limit work to 24 Hz.
      if (video.readyState >= 2 && video.currentTime !== lastTime && now - lastFrame >= 1000 / 24) {
        lastTime = video.currentTime;
        lastFrame = now;
        try {
          const points = session.model.detectForVideo(video, now).faceLandmarks[0];
          draw(points);
          mapMotion(points, video.videoWidth, video.videoHeight, now);
        } catch {
          stop('Detection stopped. Check WebGL support or continue with manual controls.');
          return;
        }
      }
      session.frame = requestAnimationFrame(nextFrame);
    }
    session.frame = requestAnimationFrame(nextFrame);
  }

  async function start() {
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      stop('Use Live Server on localhost or HTTPS in a browser with camera support.');
      return;
    }
    const session = { abort: new AbortController() };
    current = session;
    toggle.textContent = 'Cancel';
    state.textContent = 'Starting';
    status.textContent = 'Loading the local model…';
    let failure = 'Cannot load MediaPipe. Check the files in experiments/mediapipe/vendor/.';
    try {
      const { FaceLandmarker, FilesetResolver } = await import('../mediapipe/vendor/vision_bundle.mjs');
      if (current !== session) return;
      const response = await fetch(new URL('face_landmarker.task', vendor), { signal: session.abort.signal });
      if (!response.ok) throw new Error();
      const modelAssetBuffer = new Uint8Array(await response.arrayBuffer());
      if (current !== session) return;
      failure = 'Cannot initialize detection. Check the local model, WebAssembly files and WebGL support.';
      const files = await FilesetResolver.forVisionTasks(new URL('wasm', vendor).href);
      if (current !== session) return;
      const model = await FaceLandmarker.createFromOptions(files, {
        baseOptions: { modelAssetBuffer, delegate: 'CPU' },
        runningMode: 'VIDEO',
        numFaces: 1,
        outputFaceBlendshapes: false,
        outputFacialTransformationMatrixes: false
      });
      if (current !== session) {
        model.close();
        return;
      }
      session.model = model;
      status.textContent = 'Waiting for camera permission…';
      failure = 'Camera unavailable. Check the device or continue with manual controls.';
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false
      });
      // A native permission prompt can outlive the session that opened it.
      if (current !== session) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }
      session.stream = stream;
      stream.getVideoTracks()[0].addEventListener('ended', () => {
        if (current === session) stop('Camera disconnected. Start again to retry.');
      }, { once: true });
      video.srcObject = stream;
      await video.play();
      if (current !== session) return;
      standby.hidden = true;
      toggle.textContent = 'Stop camera';
      status.textContent = instructions;
      run(session);
    } catch (error) {
      if (current !== session) return;
      stop(error.name === 'NotAllowedError'
        ? 'Camera access denied. Check permissions or continue with manual controls.'
        : failure);
    }
  }

  toggle.addEventListener('click', () => current ? stop() : start());
  window.addEventListener('pagehide', () => stop());
}
