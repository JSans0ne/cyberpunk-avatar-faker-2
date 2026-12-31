// All positions refer to the mirrored square passed to Face Landmarker.
export function createTracker(size) {
  let previous;
  let lastTime;

  return function track(points, now) {
    if (!points?.length) {
      previous = null;
      return null;
    }

    // Eye corners are steadier than moving pupils. Follow the lip opening
    // independently of the nose, even when the participant opens their mouth.
    function center(a, b = a) {
      return {
        x: (points[a].x + points[b].x) * size / 2,
        y: (points[a].y + points[b].y) * size / 2
      };
    }
    const next = {
      left: center(33, 133),
      right: center(362, 263),
      nose: center(1),
      mouth: center(13, 14),
      lipLeft: center(61),
      lipRight: center(291)
    };
    const elapsed = now - lastTime;
    lastTime = now;
    // Time-based smoothing with a faster response during deliberate movement.
    // Reacquire immediately after a gap instead of sweeping from the old pose.
    if (previous && elapsed < 250) {
      for (const [key, point] of Object.entries(next)) {
        const old = previous[key];
        const distance = Math.hypot(point.x - old.x, point.y - old.y);
        const alpha = 1 - Math.exp(-elapsed / (distance > 10 ? 28 : 85));
        point.x = old.x + (point.x - old.x) * alpha;
        point.y = old.y + (point.y - old.y) * alpha;
      }
    }
    previous = next;
    const { left, right, nose, mouth, lipLeft, lipRight } = next;
    const dx = right.x - left.x;
    const dy = right.y - left.y;
    const span = Math.hypot(dx, dy);
    const lipWidth = Math.hypot(lipRight.x - lipLeft.x, lipRight.y - lipLeft.y);
    return {
      eyes: { x: (left.x + right.x) / 2, y: (left.y + right.y) / 2 },
      nose, mouth, span,
      angle: Math.atan2(dy, dx),
      mouthWidth: Math.max(span * 0.72, Math.min(span * 1.15, lipWidth))
    };
  };
}
