import { pop, wakeSound } from "@/lib/sounds";

/** Plays a pop and sends a copy of the nearest pack picture up to the box button in the header. */
export function flyToBox(from: HTMLElement) {
  wakeSound();
  pop();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const pack = from.closest("[data-pack-area]")?.querySelector<HTMLImageElement>("[data-pack]");
  const box = document.querySelector("[data-box]");
  if (!pack || !box) return;
  const a = pack.getBoundingClientRect();
  const b = box.getBoundingClientRect();
  // Start from the button when the pack itself has scrolled out of sight
  const c = from.getBoundingClientRect();
  const seen = a.bottom > 80 && a.top < innerHeight;
  const width = Math.min(a.width, 160);
  const height = (width * a.height) / a.width;
  const x = (seen ? a.left + a.width / 2 : c.left + c.width / 2) - width / 2;
  const y = (seen ? a.top + a.height / 2 : c.top) - height / 2;
  const dx = b.left + b.width / 2 - x - width / 2;
  const dy = b.top + b.height / 2 - y - height / 2;

  const copy = new Image();
  copy.src = pack.currentSrc || pack.src;
  copy.alt = "";
  copy.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:${width}px;height:${height}px;z-index:60;pointer-events:none`;
  document.body.append(copy);
  copy
    .animate(
      [
        { transform: "none", easing: "ease-out" },
        { transform: "translateY(-24px) rotate(-8deg) scale(1.08)", offset: 0.25, easing: "cubic-bezier(.5,0,.8,.5)" },
        { transform: `translate(${dx}px,${dy}px) rotate(14deg) scale(.16)`, opacity: 1, offset: 0.96 },
        { transform: `translate(${dx}px,${dy}px) rotate(14deg) scale(.1)`, opacity: 0 },
      ],
      { duration: 650 },
    )
    .finished.finally(() => copy.remove());
  box.animate([{ scale: 1 }, { scale: 1.12 }, { scale: 0.97 }, { scale: 1 }], { duration: 320, delay: 600, easing: "ease-out" });
}
