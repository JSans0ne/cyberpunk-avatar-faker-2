// Only manual feature IDs cross into the Identity Token renderer. Load it
// on demand so a missing renderer leaves the live HUD usable.
export async function saveToken(eyes, nose, mouth) {
  const { geometry, paintToken } = await import('../interactive-token/token.js');
  const token = document.createElement('canvas');
  const seed = 27; // Identity Token Lab default, independent of the participant.
  paintToken(token, geometry, [eyes, nose, mouth], seed);

  const link = document.createElement('a');
  link.download = 'identity-token.png';
  link.href = token.toDataURL('image/png');
  link.click();
}
