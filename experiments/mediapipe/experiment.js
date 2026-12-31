'use strict';

const video = document.querySelector('video');
const overlay = document.querySelector('canvas');
const context = overlay.getContext('2d');
const toggle = document.querySelector('#toggle');
const statusLine = document.querySelector('#status');
let current = null;

function report(message) {
  if (statusLine.textContent !== message) statusLine.textContent = message;
}

function stop(message = 'Camera off.') {
  const session = current;
  current = null;
  if (session) {
    cancelAnimationFrame(session.frame);
    session.stream?.getTracks().forEach(track => track.stop());
    video.srcObject = null;
    overlay.width = 0;
    session.model?.close();
  }
  toggle.textContent = 'Start camera';
  report(message);
}

function draw(points) {
  if (overlay.width !== video.videoWidth || overlay.height !== video.videoHeight) {
    overlay.width = video.videoWidth;
    overlay.height = video.videoHeight;
    context.fillStyle = '#65ffe5';
  }
  const { width, height } = overlay;
  context.clearRect(0, 0, width, height);
  if (!points?.length) {
    report('Camera on. Looking for a face…');
    return;
  }
  const size = Math.max(2, width / 240);
  for (const { x, y } of points) {
    context.fillRect(x * width - size / 2, y * height - size / 2, size, size);
  }
  report('Camera on. Landmarks detected.');
}

function run(session) {
  let lastTime = -1;
  function nextFrame(now) {
    if (current !== session) return;
    if (video.readyState >= 2 && video.currentTime !== lastTime) {
      lastTime = video.currentTime;
      try {
        const result = session.model.detectForVideo(video, now);
        draw(result.faceLandmarks[0]);
      } catch {
        stop('Detection stopped. Check WebGL support and reload the page.');
        return;
      }
    }
    session.frame = requestAnimationFrame(nextFrame);
  }
  session.frame = requestAnimationFrame(nextFrame);
}

async function start() {
  if (!window.isSecureContext || location.protocol === 'file:' || !navigator.mediaDevices?.getUserMedia) {
    report('Use Live Server on localhost or HTTPS in a browser with camera support.');
    return;
  }

  const session = {};
  current = session;
  toggle.textContent = 'Cancel';
  report('Loading the local model…');
  let failure = 'Could not load MediaPipe. Check vendor/vision_bundle.mjs and use Live Server.';
  try {
    const { FaceLandmarker, FilesetResolver } = await import('./vendor/vision_bundle.mjs');
    if (current !== session) return;
    failure = 'Model missing or unreadable. Check vendor/face_landmarker.task.';
    const response = await fetch('./vendor/face_landmarker.task');
    if (!response.ok) throw new Error();
    const modelAssetBuffer = new Uint8Array(await response.arrayBuffer());
    if (current !== session) return;

    failure = 'Could not initialize detection. Check vendor/wasm/, the model, WebAssembly and WebGL support.';
    const files = await FilesetResolver.forVisionTasks('./vendor/wasm');
    if (current !== session) return;
    const model = await FaceLandmarker.createFromOptions(files, {
      baseOptions: { modelAssetBuffer, delegate: 'CPU' },
      runningMode: 'VIDEO',
      numFaces: 1,
      outputFaceBlendshapes: false,
      outputFacialTransformationMatrixes: false
    });
    // Initialization and native permission prompts may finish after cancellation.
    if (current !== session) {
      model.close();
      return;
    }
    session.model = model;
    report('Waiting for camera permission…');
    failure = 'Camera unavailable. Check that it is connected and free to use.';
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
      audio: false
    });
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
    toggle.textContent = 'Stop camera';
    run(session);
  } catch (error) {
    if (current !== session) return;
    if (error.name === 'NotAllowedError') {
      failure = 'Camera access denied. Allow camera access in your browser or system settings and try again.';
    }
    stop(failure);
  }
}

toggle.addEventListener('click', () => current ? stop() : start());
window.addEventListener('pagehide', () => stop());
