import { geometry, paintToken, readToken } from './token.js';
import { setupCamera } from './camera.js';

const el = id => document.getElementById(id);
const token = el('token');
const controls = el('controls');
const features = ['eyes', 'nose', 'mouth'];
const number = id => Number(el(id).value);
const bounded = value => Math.max(-1, Math.min(1, value));
let frozen = false;
let tracking = false;
let spreadOffset = 0;
let tiltOffset = 0;

for (const [name, initial] of [['eyes', 2], ['nose', 2], ['mouth', 5]]) {
  for (let i = 1; i <= 5; i++) {
    el(name).add(new Option(String(i).padStart(2, '0'), i));
  }
  el(name).value = initial;
}

function render() {
  if (frozen) return;
  const selection = features.map(number);
  const seed = Math.max(0, Math.min(0xffffffff, Math.trunc(number('seed'))));
  const settings = {
    spread: bounded(number('spread') + spreadOffset),
    tilt: bounded(number('tilt') + tiltOffset),
    light: number('light')
  };
  paintToken(token, geometry, selection, seed, settings, el('palette').value);

  // Read the pixels actually on screen, without sending any camera input to the packet.
  const decoded = readToken(token);
  const json = JSON.stringify(decoded, null, 2);
  if (el('status').textContent !== json) {
    el('status').textContent = json;
    el('validity').textContent = decoded.valid ? 'Valid' : 'Invalid';
  }
}

function manualInput() {
  for (const output of controls.querySelectorAll('output')) {
    output.value = number(output.htmlFor[0]).toFixed(2);
  }
  render();
}

controls.addEventListener('input', manualInput);
el('newSeed').addEventListener('click', () => {
  el('seed').value = crypto.getRandomValues(new Uint32Array(1))[0];
  render();
});

function updateState() {
  el('tokenState').textContent = frozen ? 'Frozen' : tracking ? 'Interactive' : 'Manual';
}

el('freeze').addEventListener('click', () => {
  frozen = !frozen;
  controls.disabled = frozen;
  el('freeze').textContent = frozen ? 'Resume' : 'Freeze token';
  el('saveHint').textContent = frozen
    ? 'Token locked. You can stop the camera and save this pattern.'
    : 'Save the current token at 600 × 600 pixels, or freeze it first to hold the pattern.';
  updateState();
  if (!frozen) render();
});

el('save').addEventListener('click', () => {
  const link = document.createElement('a');
  link.download = 'identity-token.png';
  link.href = token.toDataURL('image/png');
  link.click();
});

manualInput();
setupCamera((spread, tilt, hasFace) => {
  if (tracking !== hasFace) {
    tracking = hasFace;
    updateState();
  }
  if (spreadOffset === spread && tiltOffset === tilt) return;
  spreadOffset = spread;
  tiltOffset = tilt;
  render();
});
