import { MathUtils, Object3D, Vector2 } from "three";

export function hangPaper(root: HTMLDivElement) {
  const paper = root.querySelector("a")!;
  const svg = root.querySelector("svg")!;
  const peg = svg.nextElementSibling as HTMLElement;
  const strokes = svg.querySelectorAll("path");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const joint = new Object3D();
  const sheet = new Object3D();
  joint.add(sheet);
  const offset = new Vector2();
  const velocity = new Vector2();
  const target = new Vector2();
  const start = new Vector2();
  let width = 0, height = 0, anchor = 0;
  let pointer = -1, dragging = false, blockClick = false;
  let frame = 0, previous = 0, angle = 0, spin = 0;
  const waves: { x: number; age: number }[] = [];

  function draw() {
    joint.position.set(offset.x, offset.y, 0);
    joint.rotation.z = angle * 0.45;
    sheet.rotation.z = MathUtils.degToRad(1) + angle * 0.55;
    joint.updateMatrixWorld();
    paper.style.transform = "matrix3d(" + sheet.matrixWorld.elements.join(",") + ")";
    peg.style.transform = "matrix3d(" + joint.matrixWorld.elements.join(",") + ")";

    const x = anchor + offset.x;
    const y = height * 0.16 + offset.y;
    const edge = height * 0.015;
    const samples = Math.ceil(width / 5);
    let path = "";
    // Two loaded spans meet exactly at the moving peg. A pluck sends
    // counter-propagating wave packets out to the fixed endpoints.
    for (let i = 0; i <= samples; i++) {
      const px = width * i / samples;
      const t = px < x ? px / x : (width - px) / (width - x);
      let py = edge + (y - edge) * t + height * 0.046 * t * (1 - t);
      for (const wave of waves) {
        const d = (Math.abs(px - wave.x) - wave.age * width * 0.92) / width;
        py += Math.min(4.8, height * 0.015) * Math.cos(d * 67)
          * Math.exp(-d * d * 190 - wave.age * 2.7)
          * Math.min(1, t * 12, (1 - t) * 12);
      }
      path += (i ? "L" : "M") + px.toFixed(1) + " " + py.toFixed(2);
    }
    strokes.forEach(stroke => stroke.setAttribute("d", path));
  }

  function tick(now: number) {
    frame = 0;
    const dt = Math.min(0.042, (now - previous) / 1000);
    previous = now;
    const steps = Math.ceil(dt * 120) || 1;
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      const k = dragging ? 680 : 155;
      const damping = dragging ? 38 : 7.6;
      velocity.addScaledVector(target, k * h).addScaledVector(offset, -k * h);
      velocity.multiplyScalar(Math.exp(-damping * h));
      offset.addScaledVector(velocity, h);
      spin += (-95 * angle - 6 * spin + (offset.x * 8 - velocity.x * 0.95) / height) * h;
      angle += spin * h;
    }
    waves.forEach(wave => { wave.age += dt; });
    while (waves.length && waves[0].age > 1.15) waves.shift();
    if (waves.length || offset.distanceTo(target) > 0.1 || velocity.length() > 0.6 ||
        Math.abs(angle) + Math.abs(spin) > 0.001) {
      frame = requestAnimationFrame(tick);
    } else {
      offset.copy(target);
      velocity.set(0, 0);
      angle = spin = 0;
    }
    draw();
  }

  function wake() {
    if (frame) return;
    previous = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function resize() {
    const box = root.getBoundingClientRect();
    width = document.documentElement.clientWidth;
    height = box.height;
    anchor = box.left + box.width / 2;
    svg.style.left = -box.left + "px";
    svg.style.width = width + "px";
    draw();
  }

  function down(event: PointerEvent) {
    if (event.button !== 0 || !event.isPrimary || pointer !== -1) return;
    blockClick = false;
    if (reduced.matches) return;
    if (svg.contains(event.target as Node)) {
      waves.push({ x: event.clientX, age: 0 });
      if (waves.length > 6) waves.shift();
      wake();
      return;
    }
    pointer = event.pointerId;
    start.set(event.clientX, event.clientY);
    // Capture on the link itself so a tap retains native link behaviour.
    (paper.contains(event.target as Node) ? paper : peg).setPointerCapture(pointer);
  }

  function move(event: PointerEvent) {
    if (event.pointerId !== pointer) return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    if (!dragging && Math.hypot(dx, dy) < 6) return;
    dragging = blockClick = true;
    root.dataset.pulling = "";
    target.set(height * 0.2 * Math.tanh(dx / (height * 0.2)),
      height * 0.24 * Math.tanh(dy / (height * 0.24)));
    wake();
  }

  function release(event: PointerEvent) {
    if (pointer !== event.pointerId) return;
    pointer = -1;
    delete root.dataset.pulling;
    if (!dragging) return;
    dragging = false;
    target.set(0, 0);
    wake();
  }

  function click(event: MouseEvent) {
    if (blockClick && event.detail) event.preventDefault();
    blockClick = false;
  }

  const observer = new ResizeObserver(resize);
  observer.observe(root);
  resize();
  const controller = new AbortController();
  const options = { signal: controller.signal };
  window.addEventListener("resize", resize, options);
  root.addEventListener("pointerdown", down, options);
  root.addEventListener("pointermove", move, options);
  root.addEventListener("pointerup", release, options);
  root.addEventListener("pointercancel", release, options);
  root.addEventListener("lostpointercapture", release, options);
  root.addEventListener("dragstart", event => event.preventDefault(), options);
  root.addEventListener("click", click, options);
  return () => {
    observer.disconnect();
    controller.abort();
    cancelAnimationFrame(frame);
  };
}
