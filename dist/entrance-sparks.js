"use strict";

// An opaque canvas covers the inert dashboard. Each discharge cuts a small
// translucent opening in that canvas, exposing the actual panel beneath it.
function startEntranceSparks(dialog) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) return;
  canvas.className = "entrance-sparks";
  canvas.setAttribute("aria-hidden", "true");
  dialog.prepend(canvas);

  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const stations = [
    [".meter", .72, .12, -.36],
    ["#configuration", .25, .07, .21],
    [".map-panel", .78, .12, -.24],
    [".surface", .09, .72, .44]
  ];
  let width, height, nextStation = 0, timer = 0, frame = 0;

  function chooseStation() {
    const prompt = dialog.querySelector(".entrance-prompt").getBoundingClientRect();
    const sideClearance = Math.min(98, width / 4);
    for (let i = 0; i < stations.length; i++) {
      const [selector, fx, fy, angle] = stations[nextStation++ % stations.length];
      const panel = document.querySelector(selector)?.getBoundingClientRect();
      if (!panel) continue;
      const x = Math.max(sideClearance, Math.min(width - sideClearance, panel.left + panel.width * fx));
      const y = panel.top + panel.height * fy;
      if (x < 25 || x > width - 25 || y < 35 || y > height - 25) continue;
      if (x > prompt.left - sideClearance && x < prompt.right + sideClearance &&
          y > prompt.top - 66 && y < prompt.bottom + 85) continue;
      return {x, y, angle};
    }
    return {x: width * .72, y: height * .26, angle: -.3};
  }

  function jaggedLine(start, end, steps, roughness) {
    const points = [start];
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      points.push([
        start[0] + (end[0] - start[0]) * t + (Math.random() - .5) * roughness * .45,
        start[1] + (end[1] - start[1]) * t + (Math.random() - .5) * roughness
      ]);
    }
    points.push(end);
    return points;
  }

  function trace(points, color, weight) {
    context.beginPath();
    context.moveTo(...points[0]);
    for (let i = 1; i < points.length; i++) context.lineTo(...points[i]);
    context.strokeStyle = color;
    context.lineWidth = weight;
    context.stroke();
  }

  function wireEnd(pin, direction) {
    context.save();
    context.translate(...pin);
    context.scale(direction, 1);
    const cable = [[4, 0], [10, 1], [15, 5], [18, 10], [24, 12]];
    trace(cable, "#526469", 4.3);
    trace(cable, "#213638", 2.8);
    trace([[0, 0], [5, 0]], "#c08556", 3.4);
    trace([[.3, -.6], [4.5, -.6]], "#ffe1a6", 1.35);
    context.beginPath();
    context.arc(0, 0, 1.65, 0, Math.PI * 2);
    context.fillStyle = "#fff0be";
    context.fill();
    context.restore();
  }

  function strike() {
    const {x, y, angle} = chooseStation();
    const scale = Math.min(1, Math.max(.9, width / 640));
    const gap = 89 + 34 * Math.random();
    const left = [-gap / 2, 3];
    const right = [gap / 2, -5];
    const bend = (Math.random() < .5 ? -1 : 1) * (.77 + Math.random() * .46);
    // The arc doubles back on itself at two sharp elbows between the contacts.
    const elbows = [[-.37,-2],[-.31,-8],[-.25,-5],[-.07,-18],[-.14,0],
      [.035,-5],[.005,5],[.14,1],[.24,-9],[.205,-2],[.36,-8]];
    const conductor = [left, ...elbows.map(([along, across]) =>
      [along * gap, (across * 1.21 + Math.random() * 2 - 1) * bend]), right];
    const forks = [
      jaggedLine(conductor[4], [-gap * .29, -42 * bend], 5, 9),
      jaggedLine(conductor[7], [gap * .32, 35 * bend], 5, 9),
      jaggedLine(conductor[10], [gap * .46, -28 * bend], 4, 5)
    ];
    const cinders = Array.from({length: 6}, (_, i) => {
      const heading = Math.random() * Math.PI * 2;
      const speed = 55 + Math.random() * 85;
      return {origin: i % 2 ? left : right, vx: Math.cos(heading) * speed,
        vy: Math.sin(heading) * speed - 34, life: 145 + Math.random() * 170};
    });
    const start = performance.now();
    const radius = 226 * scale;

    function draw(now) {
      const age = now - start;
      context.fillStyle = "#000";
      context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      if (age >= 710) {
        timer = window.setTimeout(strike, 2900 + Math.random() * 3300);
        return;
      }
      const energy = Math.min(1, age / 18) * Math.exp(-Math.max(0, age - 80) / 150);
      context.save();
      context.translate(x, y);
      context.rotate(angle);
      context.scale(scale, scale);

      // The surrounding metal catches the light more slowly than the filament.
      context.save();
      context.scale(1, .69);
      const spill = context.createRadialGradient(0, 0, 0, 0, 0, 222);
      spill.addColorStop(0, "rgba(0,0,0,.85)");
      spill.addColorStop(.33, "rgba(0,0,0,.61)");
      spill.addColorStop(.72, "rgba(0,0,0,.16)");
      spill.addColorStop(1, "transparent");
      context.globalCompositeOperation = "destination-out";
      context.globalAlpha = Math.min(1, age / 45) * Math.exp(-age / 250);
      context.fillStyle = spill;
      context.fillRect(-222, -222, 444, 444);
      context.restore();

      context.lineCap = "round";
      context.lineJoin = "round";
      context.globalAlpha = energy;
      wireEnd(left, -1);
      wireEnd(right, 1);
      for (const fork of forks) {
        trace(fork, "#8acecc", .86);
        trace(fork.slice(0, 3), "#bbefea", 1.4);
      }
      context.globalAlpha = energy * .17;
      trace(conductor, "#4eaaab", 10);
      context.globalAlpha = energy * .48;
      trace(conductor, "#8df1e4", 4.6);
      context.globalAlpha = energy;
      trace(conductor, "#edfffc", 2.05);
      for (const particle of cinders) {
        if (age >= particle.life) continue;
        const seconds = age / 1000;
        const px = particle.origin[0] + particle.vx * seconds;
        const py = particle.origin[1] + particle.vy * seconds + 82 * seconds * seconds;
        context.globalAlpha = energy * (1 - age / particle.life);
        trace([[px - particle.vx * .017, py - particle.vy * .017], [px, py]], "#edbd85", 1.2);
      }
      context.restore();
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
  }

  function reset() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    const enabled = !motion.matches && !document.hidden;
    dialog.classList.toggle("has-sparks", enabled);
    canvas.hidden = !enabled;
    if (!enabled) return;
    width = dialog.clientWidth;
    height = dialog.clientHeight;
    const density = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.ceil(width * density);
    canvas.height = Math.ceil(height * density);
    context.setTransform(density, 0, 0, density, 0, 0);
    context.fillStyle = "#000";
    context.fillRect(0, 0, width, height);
    timer = window.setTimeout(strike, 1450);
  }

  const observer = new ResizeObserver(reset);
  observer.observe(dialog);
  motion.addEventListener("change", reset);
  document.addEventListener("visibilitychange", reset);
  reset();

  return () => {
    observer.disconnect();
    motion.removeEventListener("change", reset);
    document.removeEventListener("visibilitychange", reset);
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    dialog.classList.remove("has-sparks");
    canvas.remove();
  };
}
