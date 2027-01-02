import { Bone, MathUtils } from "three";

// Connector centres relative to (440, 600) in the 1110 × 1417 transparent WebP.
// Each pair of consecutive rings bounds one rigid piece of jewellery.
type Ring = [number, number];
type Strand = { left: number; right: number; rings: Ring[] };

const strands: Strand[] = [
  { left: 40, right: 101, rings: [[65, 78], [64, 122], [64, 186], [65, 303], [65, 372], [65, 420], [65, 458], [65, 537]] },
  { left: 101, right: 170, rings: [[137, 86], [138, 130], [139, 179], [140, 250], [137, 369], [137, 440], [137, 491], [137, 530], [137, 615]] },
  { left: 170, right: 255, rings: [[219, 96], [219, 158], [217, 210], [217, 287], [214, 414], [214, 485], [214, 537], [214, 578], [214, 644], [212, 817]] },
  { left: 255, right: 339, rings: [[302, 92], [300, 152], [299, 202], [298, 282], [297, 408], [297, 481], [300, 535], [300, 573], [300, 658]] },
  { left: 339, right: 420, rings: [[384, 78], [383, 114], [382, 167], [381, 250], [375, 379], [374, 456], [370, 510], [369, 555], [366, 649]] },
  { left: 420, right: 520, rings: [[468, 77], [468, 137], [468, 221], [463, 358], [460, 439], [460, 493], [459, 535], [456, 611], [454, 812]] },
];

const originX = 440;
const originY = 600;
const step = 1 / 120;

function makeChain({ left, right, rings }: Strand) {
  const root = new Bone();
  root.position.set(rings[0][0], rings[0][1], 0);
  let parent = root;
  const links = rings.slice(0, -1).map(([x, y], i) => {
    const bone = new Bone();
    if (i) bone.position.set(x - rings[i - 1][0], y - rings[i - 1][1], 0);
    parent.add(bone);
    parent = bone;
    const height = rings[i + 1][1] - y;
    // The lower pendants flare beyond the columns of their upper chains.
    const cropLeft = y >= 611 && height > 150 ? x - 52 : y >= 122 && left === 40 ? 8 : left;
    const cropRight = y >= 611 && height > 150 ? x + 52 : right;
    return { bone, x, y, height, cropLeft, cropRight, angle: 0, velocity: 0 };
  });
  return { root, links };
}

export function animateFringe(image: HTMLImageElement, canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const chains = strands.map(makeChain);
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;

  // Keep the paper and its brass trim in the original image. The canvas draws
  // only the moving pieces, using Three.js world transforms for each pivot.
  const edge = strands.flatMap(({ left, right, rings }) =>
    [left, right].map(x => `${100 * (originX + x) / canvas.width}% ${100 * (originY + rings[0][1]) / canvas.height}%`)
  );
  // Follow the paper until the first brass ring, then include the full bead.
  edge.unshift(...[8, 40].map(x => `${100 * (originX + x) / canvas.width}% ${100 * (originY + 122) / canvas.height}%`));
  image.style.clipPath = `polygon(0 0, 100% 0, 100% 100%, ${100 * 960 / canvas.width}% 100%, ${edge.reverse().join(", ")}, ${100 * (originX + 8) / canvas.width}% 100%, 0 100%)`;

  let elapsed = 0;
  let previous = performance.now();
  let remainder = 0;
  let frame = 0;

  function simulate() {
    elapsed += step;
    chains.forEach(({ links }, index) => {
      // Neighbouring pendulums share a light breeze. Longer drops respond
      // more slowly, with gravity restoring the resting angle at every ring.
      let parentAngle = 0;
      const breeze = 0.018 * Math.sin(2.2 * elapsed + index * 0.38)
        + 0.006 * Math.sin(3.4 * elapsed + index);
      for (const link of links) {
        const frequency = Math.sqrt(5600 / link.height);
        const target = 0.64 * parentAngle + breeze * 0.36;
        link.velocity += step * (frequency ** 2 * Math.sin(target - link.angle)
          - 0.8 * frequency * link.velocity);
        link.angle = MathUtils.clamp(link.angle + link.velocity * step, -0.14, 0.14);
        link.bone.rotation.z = link.angle - parentAngle;
        parentAngle = link.angle;
      }
    });
  }

  function draw(now: number) {
    if (!ctx) return;
    remainder += Math.min(0.05, (now - previous) / 1000);
    previous = now;
    while (remainder >= step) {
      simulate();
      remainder -= step;
    }
    ctx.resetTransform();
    ctx.clearRect(0, 660, canvas.width, canvas.height - 660);
    for (const { root, links } of chains) {
      root.updateMatrixWorld();
      for (const { bone, x, y, height, cropLeft, cropRight } of links) {
        const m = bone.matrixWorld.elements;
        ctx.setTransform(m[0], m[1], m[4], m[5], originX + m[12], originY + m[13]);
        const width = cropRight - cropLeft;
        ctx.drawImage(image, originX + cropLeft, originY + y, width, height + 1,
          cropLeft - x, 0, width, height + 1);
      }
    }
    frame = requestAnimationFrame(draw);
  }

  function brush(event: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    const scale = canvas.width / rect.width;
    const x = (event.clientX - rect.left) * scale - originX;
    const y = (event.clientY - rect.top) * scale - originY;
    if (x < -60 || x > 610 || y < 30 || y > 850) return;
    const push = MathUtils.clamp(event.movementX * scale * 0.032, -1.4, 1.4);
    for (const { links } of chains) {
      for (const link of links) {
        const { bone, height } = link;
        const m = bone.matrixWorld.elements;
        const distance = Math.hypot(x - m[12], y - m[13] - height / 2);
        if (distance >= 125) continue;
        link.velocity = MathUtils.clamp(link.velocity - push * (1 - distance / 125), -2, 2);
      }
    }
  }

  draw(previous);
  window.addEventListener("pointermove", brush, { passive: true });
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", brush);
    image.style.removeProperty("clip-path");
    ctx.resetTransform();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
}
