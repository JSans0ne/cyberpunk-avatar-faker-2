// The video element is the local input for the HUD, independent of avatar export.
function setupWebcam(video, button, status, onActiveChange) {
  const startLabel = button.textContent;
  let current = null;

  function release(stream) {
    for (const track of stream.getTracks()) track.stop();
  }

  function stop(message = '') {
    current = null;
    if (video.srcObject) release(video.srcObject);
    video.srcObject = null;
    video.hidden = true;
    button.textContent = startLabel;
    status.textContent = message;
    onActiveChange(false);
  }

  async function start() {
    if (!navigator.mediaDevices?.getUserMedia) {
      status.textContent = status.dataset.unsupported;
      return;
    }

    const session = {};
    current = session;
    status.textContent = '';
    button.textContent = button.dataset.cancel;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
        audio: false
      });

      // A browser permission prompt can outlive cancellation or navigation.
      if (current !== session) {
        release(stream);
        return;
      }

      video.srcObject = stream;
      const [track] = stream.getVideoTracks();
      track.addEventListener('ended', () => {
        if (current === session) stop(status.dataset.ended);
      }, { once: true });

      video.hidden = false;
      await video.play();
      if (current === session) {
        button.textContent = button.dataset.stop;
        onActiveChange(true);
      }
    } catch (error) {
      if (current !== session) return;
      stop(error.name === 'NotAllowedError' ? status.dataset.denied : status.dataset.unavailable);
    }
  }

  button.addEventListener('click', () => {
    if (current) stop();
    else start();
  });
  window.addEventListener('pagehide', () => stop());
}
