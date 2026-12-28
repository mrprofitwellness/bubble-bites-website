/** How far down the pack the scissors cut, as a share of its height */
export const CUT = 0.095;

const SNIPS = 6;
const AUTO_MS = 1000;
/** The canvas reaches this far past the pack, in pack sizes: left and right, above, below */
export const ROOM = { x: 0.6, top: 0.6, bottom: 0.3 };

type Bit = { x: number; y: number; vx: number; vy: number; turn: number; spin: number; size: number; colour: string };
type Options = { root: HTMLElement; canvas: HTMLCanvasElement; pack: HTMLImageElement; colours: string[]; onSnip: () => void; onDone: () => void };

/** Draws the top of the pack being cut off: it curls up behind the scissors, then drops away. */
export function createCutter({ root, canvas, pack, colours, onSnip, onDone }: Options) {
  const w = canvas.parentElement!.offsetWidth;
  const h = canvas.parentElement!.offsetHeight;
  const ratio = Math.min(2.5, devicePixelRatio * 1.3);
  canvas.width = w * (1 + 2 * ROOM.x) * ratio;
  canvas.height = h * (1 + ROOM.top + ROOM.bottom) * ratio;
  const ctx = canvas.getContext("2d")!;
  const cutY = h * CUT;
  let at = 0;
  let snips = 0;
  let frame = 0;
  let bits: Bit[] = [];

  const scatter = (count: number, x: number, y: number, up: number, palette: string[], size: number) => {
    for (let i = 0; i < count; i++) {
      bits.push({
        x: x + (Math.random() - 0.5) * w * 0.1, y, vx: (Math.random() - 0.5) * w * 1.1, vy: -up * h * (0.4 + Math.random() * 0.6),
        turn: Math.random() * 6, spin: (Math.random() - 0.5) * 14, size: w * size * (0.6 + Math.random() * 0.8), colour: palette[i % palette.length],
      });
    }
  };

  /** `fall` is the time in seconds since the strip came off, or null while it is still attached */
  const draw = (fall: number | null, dt: number) => {
    ctx.setTransform(ratio, 0, 0, ratio, ROOM.x * w * ratio, ROOM.top * h * ratio);
    ctx.clearRect(-ROOM.x * w, -ROOM.top * h, canvas.width, canvas.height);
    const sx = pack.naturalWidth / w;
    const sy = pack.naturalHeight / h;
    const slice = (from: number, width: number) => {
      ctx.drawImage(pack, from * sx, 0, Math.max(1, width * sx), cutY * sy, 0, -cutY, width + 0.7, cutY);
      // A shaded edge along the cut
      ctx.fillStyle = "rgb(0 0 0 / .28)";
      ctx.fillRect(0, -1.4, width + 0.7, 1.4);
    };

    if (fall === null || fall < 0.95) {
      ctx.save();
      if (fall !== null) {
        ctx.globalAlpha = Math.min(1, (0.95 - fall) / 0.25);
        ctx.translate(w * (0.5 + 0.55 * fall), cutY + h * (-1.0 * fall + 2.1 * fall * fall));
        ctx.rotate(fall * 2.4);
        ctx.translate(-w * 0.5, -cutY);
      }
      // The part the scissors have not reached yet
      if (at < 1) {
        ctx.save();
        ctx.translate(at * w, cutY);
        ctx.drawImage(pack, at * w * sx, 0, Math.max(1, (1 - at) * w * sx), cutY * sy, 0, -cutY, (1 - at) * w, cutY);
        ctx.restore();
      }
      // The part already cut, bending up more the further it is from the scissors
      const count = Math.ceil(at * 32);
      const step = (at * w) / Math.max(1, count);
      const bend = 1.15 * (fall === null ? 1 : Math.max(0.35, 1 - fall));
      let x = at * w;
      let y = cutY;
      for (let i = 1; i <= count; i++) {
        const angle = Math.min(1.5, (bend * i * step) / w);
        x -= Math.cos(angle) * step;
        y -= Math.sin(angle) * step;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        slice(at * w - i * step, step);
        ctx.restore();
      }
      ctx.restore();
    }

    bits = bits.filter((b) => b.y < h * (1 + ROOM.bottom));
    for (const b of bits) {
      b.vy += h * 3.4 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.turn += b.spin * dt;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.turn);
      ctx.fillStyle = b.colour;
      ctx.beginPath();
      ctx.moveTo(-b.size / 2, -b.size / 3);
      ctx.lineTo(b.size / 2, -b.size / 4);
      ctx.lineTo(b.size / 5, b.size / 2);
      ctx.fill();
      ctx.restore();
    }
  };

  const place = (next: number) => {
    at = Math.min(1, Math.max(0, next));
    root.dataset.cutting = "";
    root.style.setProperty("--cut", String(at));
    root.style.setProperty("--blade", `${3 + 17 * Math.abs(Math.cos(at * SNIPS * Math.PI))}deg`);
    // The blades meet halfway through each step
    const done = Math.floor(at * SNIPS + 0.5);
    if (done > snips) {
      onSnip();
      scatter(2, at * w, cutY, 0.5, ["#ffcf24", ...colours], 0.026);
    }
    snips = Math.max(snips, done);
  };

  /** Runs until `tick` returns false. `tick` gets the seconds since the start. */
  const run = (tick: (seconds: number, dt: number) => boolean) => {
    cancelAnimationFrame(frame);
    const start = performance.now();
    let last = start;
    const loop = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, now - last) / 1000);
      last = now;
      if (tick(Math.max(0, now - start) / 1000, dt)) frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
  };

  const reset = () => {
    cancelAnimationFrame(frame);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    delete root.dataset.cutting;
    root.style.removeProperty("--cut");
    root.style.removeProperty("--blade");
  };

  return {
    reset,
    /** Follows a finger */
    pull(to: number) {
      place(to);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => draw(null, 0.016));
    },
    /** Cuts the rest of the way, then lets the strip drop */
    finish() {
      const from = at;
      const length = Math.max(0.15, ((1 - from) * AUTO_MS) / 1000);
      let cutAt: number | null = null;
      let crumbled = false;
      run((s, dt) => {
        if (cutAt === null) {
          place(from + (1 - from) * Math.min(1, s / length));
          draw(null, dt);
          if (at === 1) {
            cutAt = s;
            onDone();
          }
          return true;
        }
        const since = s - cutAt;
        if (!crumbled && since > 1.5) {
          crumbled = true;
          scatter(16, w * 0.5, cutY, 1.5, ["#4a2316", "#6d3a25", "#2c130b"], 0.028);
        }
        draw(since, dt);
        return !crumbled || bits.length > 0;
      });
    },
    /** Not cut far enough: the strip settles back */
    giveUp() {
      const from = at;
      run((s, dt) => {
        if (s > 0.2) {
          reset();
          return false;
        }
        place(from * (1 - s / 0.2));
        draw(null, dt);
        return true;
      });
    },
  };
}
