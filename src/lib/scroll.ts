const HEADER_OFFSET = 80;
const SCROLL_DURATION_MS = 600;

let activeFrame = 0;

function easeInOutCubic(progress: number) {
  return progress < 0.5
    ? 4 * progress * progress * progress
    : 1 - Math.pow(-2 * progress + 2, 3) / 2;
}

export function scrollToHash(hash: string) {
  if (typeof window === "undefined" || !hash.startsWith("#")) return false;

  const target = document.getElementById(hash.slice(1));
  if (!target) return false;

  const startY = window.scrollY;
  const maxY = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  );
  const targetY = Math.min(
    maxY,
    Math.max(0, target.getBoundingClientRect().top + startY - HEADER_OFFSET),
  );
  const distance = targetY - startY;

  if (activeFrame) {
    window.cancelAnimationFrame(activeFrame);
    activeFrame = 0;
  }

  if (Math.abs(distance) < 1) {
    window.scrollTo(0, targetY);
    return true;
  }

  const startTime = performance.now();

  const step = (now: number) => {
    const progress = Math.min((now - startTime) / SCROLL_DURATION_MS, 1);
    window.scrollTo(0, startY + distance * easeInOutCubic(progress));

    if (progress < 1) {
      activeFrame = window.requestAnimationFrame(step);
    } else {
      activeFrame = 0;
    }
  };

  activeFrame = window.requestAnimationFrame(step);
  return true;
}
