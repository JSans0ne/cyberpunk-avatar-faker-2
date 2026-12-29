// Export the selected original paths as a single 600 x 600 PNG.
function downloadAvatar(selectedParts) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 600;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, 600, 600);
  ctx.strokeStyle = '#00ffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(300, 300, 200, 220, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Original paths share facial coordinates; align them to the ellipse.
  ctx.save();
  ctx.translate(60, 32);
  ctx.scale(4, 4);
  ctx.lineWidth = 1.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const part of selectedParts) {
    if (part.fill) {
      ctx.fillStyle = '#00ffff';
      ctx.globalAlpha = 0.4;
      ctx.fill(new Path2D(part.fill));
      ctx.globalAlpha = 1;
    }
    ctx.stroke(new Path2D(part.svg));
  }
  ctx.restore();

  canvas.toBlob(blob => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cyberpunk-avatar.png';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, 'image/png');
}
