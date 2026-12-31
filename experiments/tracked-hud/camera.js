import { createTracker } from './tracking.js';

const vendor = new URL('../mediapipe/vendor/', import.meta.url);

async function loadModel(signal) {
  const { FaceLandmarker, FilesetResolver } = await import('../mediapipe/vendor/vision_bundle.mjs');
  const response = await fetch(new URL('face_landmarker.task', vendor), { signal });
  if (!response.ok) throw new Error('Missing model');
  const modelAssetBuffer = new Uint8Array(await response.arrayBuffer());
  const files = await FilesetResolver.forVisionTasks(new URL('wasm', vendor).href);
  signal.throwIfAborted();
  return FaceLandmarker.createFromOptions(files, {
    baseOptions: { modelAssetBuffer, delegate: 'CPU' },
    runningMode: 'VIDEO',
    numFaces: 1,
    outputFaceBlendshapes: false,
    outputFacialTransformationMatrixes: false
  });
}

export function setupCamera(size, onFrame, onStop) {
  const video = document.querySelector('video');
  const toggle = document.querySelector('#toggle');
  const status = document.querySelector('#status');
  let current = null;

  function stop(message) {
    const session = current;
    current = null;
    if (session) {
      session.abort.abort();
      cancelAnimationFrame(session.frame);
      session.stream?.getTracks().forEach(track => track.stop());
      video.srcObject = null;
      session.model?.close();
    }
    toggle.textContent = 'Start camera';
    onStop(message);
  }

  function run(session) {
    const raw = document.createElement('canvas');
    raw.width = raw.height = size;
    const ctx = raw.getContext('2d');
    ctx.setTransform(-1, 0, 0, 1, size, 0);
    const track = createTracker(size);
    let lastTime = -1;
    let lastFrame = -Infinity;

    function update(now) {
      if (current !== session) return;
      // Bound synchronous inference and skip duplicate camera frames.
      if (video.readyState >= 2 && video.currentTime !== lastTime && now - lastFrame >= 1000 / 24) {
        lastTime = video.currentTime;
        lastFrame = now;
        try {
          const { videoWidth: w, videoHeight: h } = video;
          const side = Math.min(w, h);
          ctx.drawImage(video, (w - side) / 2, (h - side) / 2, side, side, 0, 0, size, size);
          const points = session.model.detectForVideo(raw, now).faceLandmarks[0];
          onFrame(raw, track(points, now));
        } catch {
          stop('Tracking stopped. Check browser WebGL support and try again.');
          return;
        }
      }
      session.frame = requestAnimationFrame(update);
    }
    session.frame = requestAnimationFrame(update);
  }

  async function start() {
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      stop('Use localhost or HTTPS in a browser with camera support.');
      return;
    }
    const session = { abort: new AbortController() };
    current = session;
    toggle.textContent = 'Cancel';
    status.textContent = 'Loading local Face Landmarker…';
    let failure = 'Cannot load tracking. Check experiments/mediapipe/vendor/ and WebGL support.';
    try {
      const model = await loadModel(session.abort.signal);
      if (current !== session) {
        model.close();
        return;
      }
      session.model = model;
      failure = 'Camera unavailable. Check the device and try again.';
      status.textContent = 'Waiting for camera permission…';
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false
      });
      // A permission prompt can outlive the session.
      if (current !== session) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }
      session.stream = stream;
      stream.getVideoTracks()[0].addEventListener('ended', () => {
        if (current === session) stop('Camera disconnected. Start again to retry.');
      }, { signal: session.abort.signal });
      video.srcObject = stream;
      await video.play();
      if (current !== session) return;
      toggle.textContent = 'Stop camera';
      status.textContent = 'Face the camera and stay inside the square for best tracking.';
      run(session);
    } catch (error) {
      if (current === session) {
        stop(error.name === 'NotAllowedError'
          ? 'Camera access denied. Allow camera access in site settings to retry.'
          : failure);
      }
    }
  }

  toggle.disabled = false;
  toggle.addEventListener('click', () => current ? stop() : start());
  window.addEventListener('pagehide', () => stop());
}
