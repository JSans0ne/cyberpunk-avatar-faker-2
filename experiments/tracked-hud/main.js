import { setupCamera } from './camera.js';
import { saveToken } from './export.js';
import { createRenderer } from './render.js';

const canvas = document.querySelector('canvas');
const state = document.querySelector('#state');
const status = document.querySelector('#status');
const selectors = document.querySelector('#selectors');
const form = document.querySelector('#fit');
const ripley = document.querySelector('#ripley');
const save = document.querySelector('#save');
const selected = { eyes: 0, nose: 0, mouth: 0 };
const images = {};
const fit = {};
const preview = {
  eyes: { x: 300, y: 174 }, nose: { x: 300, y: 318 }, mouth: { x: 300, y: 428 },
  span: 200, angle: 0, mouthWidth: 184
};
let frame = null;
let pose = preview;

async function loadImages() {
  const folders = { eyes: 'eyes', nose: 'noses', mouth: 'mouths' };
  for (const [name, folder] of Object.entries(folders)) {
    images[name] = Array.from({ length: 5 }, (_, i) => {
      const image = new Image();
      image.src = `../../assets/hud/${folder}/${name}_0${i + 1}.svg`;
      return image;
    });
  }
  await Promise.all(Object.values(images).flat().map(image => image.decode()));
}

function createSelectors(redraw) {
  for (const name of Object.keys(selected)) {
    const group = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = name[0].toUpperCase() + name.slice(1);
    const choices = document.createElement('div');
    choices.className = 'choices';
    images[name].forEach((image, index) => {
      const button = document.createElement('button');
      button.textContent = `0${index + 1}`;
      button.setAttribute('aria-pressed', index === selected[name]);
      button.addEventListener('click', () => {
        choices.children[selected[name]].setAttribute('aria-pressed', 'false');
        selected[name] = index;
        button.setAttribute('aria-pressed', 'true');
        redraw();
      });
      choices.append(button);
    });
    group.append(legend, choices);
    selectors.append(group);
  }
}

function init() {
  const draw = createRenderer(canvas, videoFilters.ripley);
  function redraw() {
    draw(frame, pose, images, selected, fit, ripley.checked);
  }
  function align() {
    for (const input of form.querySelectorAll('input')) {
      fit[input.name] = input.valueAsNumber;
      input.nextElementSibling.textContent = input.value + '%';
    }
    redraw();
  }
  function standby(message) {
    frame = null;
    pose = preview;
    state.textContent = 'Camera off';
    status.textContent = message || 'Choose features and save a token, or start the camera for live tracking.';
    redraw();
  }
  function update(raw, tracked) {
    frame = raw;
    pose = tracked;
    const label = pose ? 'Tracking' : 'Looking for face';
    if (state.textContent !== label) state.textContent = label;
    redraw();
  }

  createSelectors(redraw);
  form.addEventListener('input', align);
  form.addEventListener('reset', () => requestAnimationFrame(align));
  ripley.addEventListener('change', redraw);
  align();
  standby();
  save.disabled = false;
  setupCamera(canvas.width, update, standby);
}

save.addEventListener('click', async () => {
  save.disabled = true;
  try {
    await saveToken(selected.eyes + 1, selected.nose + 1, selected.mouth + 1);
  } catch {
    status.textContent = 'Could not save the token. Check experiments/interactive-token/token.js and reload.';
  } finally {
    save.disabled = false;
  }
});

loadImages().then(init).catch(() => {
  status.textContent = 'Cannot open preview. Check assets/hud/ and filters.js, then reload.';
});
