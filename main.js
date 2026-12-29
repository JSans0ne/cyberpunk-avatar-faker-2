const selection = { eyes: 0, nose: 0, mouth: 0 };
const sections = document.getElementById('sections');
const template = document.getElementById('part-template');

for (const name of Object.keys(faceParts)) {
  const section = template.content.firstElementChild.cloneNode(true);
  section.id = `section-${name}`;
  section.querySelector('.part-name').textContent = name.toUpperCase();
  section.querySelector('.artwork svg').setAttribute('aria-label', `Selected ${name}`);

  // Each selector needs a unique SVG filter reference.
  const glowId = `glow-${name}`;
  section.querySelector('filter').id = glowId;
  for (const path of section.querySelectorAll('.part-fill, .part-outline')) {
    path.setAttribute('filter', `url(#${glowId})`);
  }

  const prev = section.querySelector('.prev');
  const next = section.querySelector('.next');
  prev.setAttribute('aria-label', `Previous ${name}`);
  next.setAttribute('aria-label', `Next ${name}`);
  prev.addEventListener('click', () => changePart(name, -1));
  next.addEventListener('click', () => changePart(name, 1));

  sections.appendChild(section);
  renderPart(name);
}

function selectedPart(name) {
  return faceParts[name][selection[name]];
}

function renderPart(name) {
  const part = selectedPart(name);
  const section = document.getElementById(`section-${name}`);

  const fill = section.querySelector('.part-fill');
  const outline = section.querySelector('.part-outline');

  fill.setAttribute('d', part.fill || '');
  outline.setAttribute('d', part.svg);

  // Calculate the center of the selected facial feature.
  const bounds = outline.getBBox();

  const offsetX = 60 - (bounds.x + bounds.width / 2);
  const offsetY = 50 - (bounds.y + bounds.height / 2);

  // Center the feature within its presentation circle.
  const transform = `translate(${offsetX}, ${offsetY})`;

  fill.setAttribute('transform', transform);
  outline.setAttribute('transform', transform);
}

function changePart(name, direction) {
  const count = faceParts[name].length;
  selection[name] = (selection[name] + direction + count) % count;
  renderPart(name);
  const id = selection.eyes * 100 + selection.nose * 10 + selection.mouth;
  document.getElementById('avatar-id').textContent = `ID: ${String(id).padStart(4, '0')} ◂◂◂`;
}

document.getElementById('download').addEventListener('click', () => {
  downloadAvatar(Object.keys(faceParts).map(selectedPart));
});

const cameraVideo = document.getElementById('camera-preview');
const cameraStatus = document.getElementById('camera-status');
const ripleyToggle = document.getElementById('ripley-toggle');
const preview = createFilterPreview(cameraVideo, document.getElementById('filtered-preview'), () => {
  ripleyToggle.checked = false;
  cameraStatus.textContent = cameraStatus.dataset.filterError;
});

function updatePreview(active) {
  ripleyToggle.closest('label').hidden = !active;
  preview.setFilter(active && ripleyToggle.checked ? videoFilters.ripley : null);
}

ripleyToggle.addEventListener('change', () => {
  cameraStatus.textContent = '';
  updatePreview(!cameraVideo.hidden);
});
setupWebcam(cameraVideo, document.getElementById('camera-toggle'), cameraStatus, updatePreview);
