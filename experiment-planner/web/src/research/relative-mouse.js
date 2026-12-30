// Full travel is independent of the size and position of the feedback overlay.
export function relativeMousePoint(point, dx, dy, screenHeight, percent) {
  const scale = 2 / Math.max(1, Math.round(screenHeight * percent / 100));
  const axis = (value, delta) => Math.max(-1, Math.min(1, value + Math.max(-150, Math.min(150, delta)) * scale));
  return { x: axis(point.x, dx), y: axis(point.y, -dy) };
}
