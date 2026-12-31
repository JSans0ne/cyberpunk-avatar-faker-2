import { setupCamera } from '../tracked-hud/camera.js';
import { createRenderer } from '../tracked-hud/render.js';
import { saveToken } from '../tracked-hud/export.js';

const canvas = document.querySelector('#preview');
const sections = document.querySelector('#sections');
const descriptions = document.querySelector('#descriptions');
const template = document.querySelector('#part-template');
const status = document.querySelector('#status');
const avatarId = document.querySelector('#avatar-id');
const download = document.querySelector('#download');
const ripley = document.querySelector('#ripley');
const form = document.querySelector('#fit');

const folders = { eyes: 'eyes', nose: 'noses', mouth: 'mouths' };
const selection = { eyes: 0, nose: 0, mouth: 0 };
const images = {};
const fit = {};
// With the camera off, center each schematic in its original selector row.
const standbyPose = {
  eyes: { x: 300, y: 100 }, nose: { x: 300, y: 340 }, mouth: { x: 300, y: 510 },
  span: 184, angle: 0, mouthWidth: 190
};
let frame = null;
let pose = standbyPose;

// Read the approved title and draw the original SVG from the same local file.
async function loadAsset(name, index) {
  const url = `../../assets/hud/${folders[name]}/${name}_0${index + 1}.svg`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(url);
  const svg = await response.blob();
  const doc = new DOMParser().parseFromString(await svg.text(), 'image/svg+xml');
  const image = new Image();
  image.title = doc.querySelector('title').textContent;
  image.src = URL.createObjectURL(svg);
  try {
    await image.decode();
    return image;
  } finally {
    URL.revokeObjectURL(image.src);
  }
}

function addSelector(name, redraw) {
  const row = template.content.firstElementChild.cloneNode(true);
  row.id = `section-${name}`;
  row.setAttribute('aria-label', name);
  row.querySelector('.part-name').textContent = name.toUpperCase();

  const label = document.createElement('div');
  label.className = 'description';
  label.id = `description-${name}`;
  const descriptor = document.createElement('span');
  descriptor.className = 'descriptor';
  const separator = document.createElement('span');
  separator.className = 'separator';
  separator.textContent = ' — ';

  function describe() {
    const [type, title] = images[name][selection[name]].title.split(' — ');
    descriptor.textContent = title;
    label.replaceChildren(type, separator, descriptor);
  }

  for (const [direction, step] of [['Previous', -1], ['Next', 1]]) {
    const button = row.querySelector(step < 0 ? '.prev' : '.next');
    button.setAttribute('aria-label', `${direction} ${name}`);
    button.setAttribute('aria-describedby', label.id);
    button.addEventListener('click', () => {
      const count = images[name].length;
      selection[name] = (selection[name] + step + count) % count;
      describe();
      const { eyes, nose, mouth } = selection;
      avatarId.textContent = `ID: 0${eyes}${nose}${mouth} ◂◂◂`;
      redraw();
    });
  }

  describe();
  sections.append(row);
  descriptions.append(label);
}

async function init() {
  const names = Object.keys(selection);
  await Promise.all(names.map(async name => {
    images[name] = await Promise.all(Array.from({ length: 5 }, (_, i) => loadAsset(name, i)));
  }));

  const draw = createRenderer(canvas, videoFilters.ripley);
  function redraw() {
    draw(frame, pose, images, selection, fit, ripley.checked);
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
    pose = standbyPose;
    sections.classList.remove('live');
    status.textContent = message || 'Camera off';
    redraw();
  }
  function update(raw, tracked) {
    if (!frame) sections.classList.add('live');
    frame = raw;
    pose = tracked;
    const label = pose ? 'Tracking' : 'Looking for face';
    if (status.textContent !== label) status.textContent = label;
    redraw();
  }

  names.forEach(name => addSelector(name, redraw));
  form.addEventListener('input', align);
  form.addEventListener('reset', () => requestAnimationFrame(align));
  ripley.addEventListener('change', redraw);
  align();
  standby();
  download.disabled = false;
  setupCamera(canvas.width, update, standby);
}

// Keep the production zero-based ID separate from the token's 01–05 codes.
download.addEventListener('click', async () => {
  download.disabled = true;
  try {
    await saveToken(selection.eyes + 1, selection.nose + 1, selection.mouth + 1);
  } catch {
    document.querySelector('#privacy').textContent = 'Cannot save the synthetic token. Check experiments/interactive-token/token.js and reload.';
  } finally {
    download.disabled = false;
  }
});

init().catch(() => {
  status.textContent = 'Cannot load the HUD. Check assets/hud/ and filters.js, then reload.';
});
