"use strict";

(() => {
  const blocks = ".side, #configuration, .surface, .meter, .map-panel, #keyboard, #account-panel, #report";
  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const tau = Math.PI * 2;
  const perimeterDuration = 1020;
  const afterglow = 420;
  const active = new Map();
  let ignition, observer, canvas, ctx, frame;

  const clamp = n => Math.max(0, Math.min(1, n));
  const ease = n => { n = clamp(n); return n * n * (3 - 2 * n); };
  const mix = (a, b, t) => a + (b - a) * t;

  // Clockwise distance along the actual rounded border, starting on its top edge.
  function border(w, h, radius) {
    const r = Math.min(radius, w / 2, h / 2);
    const side = Math.max(0, w - 2 * r), end = Math.max(0, h - 2 * r), bend = r * Math.PI / 2;
    const segments = [
      [side, t => [mix(r, w - r, t), 0]],
      [bend, t => [w - r + r * Math.sin(t), r - r * Math.cos(t)]],
      [end, t => [w, mix(r, h - r, t)]],
      [bend, t => [w - r + r * Math.cos(t), h - r + r * Math.sin(t)]],
      [side, t => [mix(w - r, r, t), h]],
      [bend, t => [r - r * Math.sin(t), h - r + r * Math.cos(t)]],
      [end, t => [0, mix(h - r, r, t)]],
      [bend, t => [r - r * Math.cos(t), r - r * Math.sin(t)]]
    ];
    const length = side * 2 + end * 2 + bend * 4;
    function at(offset) {
      let d = (offset % length + length) % length;
      for (let i = 0; i < segments.length; i++) {
        const [len, position] = segments[i];
        if (len && d <= len) return position(d / len * (i % 2 ? Math.PI / 2 : 1));
        d -= len;
      }
      return [r, 0];
    }
    return {w, h, r, length, at};
  }

  function lightPath(path, energy = 1) {
    const opacity = ctx.globalAlpha;
    for (const [width, color, intensity] of [
      [11, "#42beba", .09], [4.6, "#69e6df", .36], [1.45, "#e1fff9", .94]
    ]) {
      ctx.globalAlpha = opacity * energy * intensity;
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke(path);
    }
    ctx.globalAlpha = opacity;
  }

  function bloom(x, y, radius, alpha) {
    const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
    glow.addColorStop(0, "rgba(184,255,239," + alpha + ")");
    glow.addColorStop(.24, "rgba(76,207,206," + alpha * .42 + ")");
    glow.addColorStop(1, "rgba(57,183,184,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }

  function core(t, source) {
    const power = (1 - ease((t - 580) / 600));
    if (!power) return;
    ctx.save();
    ctx.translate(source.x, source.y);
    const size = Math.min(1, innerWidth / 630) * (.55 + .45 * ease(t / 235));
    ctx.scale(size, size);
    ctx.globalAlpha = power;
    bloom(0, 0, 99, .48);
    ctx.fillStyle = "#0d2427";
    ctx.beginPath(); ctx.arc(0, 0, 31, 0, tau); ctx.fill();
    // Copper windings, a segmented ceramic collar and a white-hot central aperture.
    for (let i = 0; i < 12; i++) {
      const angle = i * tau / 12 + .2 + t * .00045;
      ctx.beginPath(); ctx.arc(0, 0, 36, angle, angle + .38);
      ctx.strokeStyle = i % 3 === 0 ? "#edbd85" : "#78d4cf"; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.save(); ctx.rotate(angle);
      ctx.beginPath(); ctx.moveTo(21, -3); ctx.lineTo(28, -5); ctx.lineTo(27, 1); ctx.lineTo(20, 4); ctx.closePath();
      ctx.fillStyle = i % 3 === 0 ? "#d7ac7e" : "#77bab7"; ctx.fill(); ctx.restore();
    }
    for (let i = 0; i < 3; i++) {
      const angle = i * tau / 3 - t * .0011;
      ctx.beginPath(); ctx.arc(0, 0, 47, angle, angle + 1.26);
      ctx.strokeStyle = "#5c9fa4"; ctx.lineWidth = 1; ctx.stroke();
    }
    bloom(0, 0, 23, .84);
    ctx.beginPath(); ctx.arc(0, 0, 11 + ease(t / 300) * 2, 0, tau);
    ctx.fillStyle = "#d9fff4"; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, 16, 0, tau); ctx.lineWidth = 1.5; ctx.strokeStyle = "#95f3e3"; ctx.stroke();
    const pulse = clamp((t - 240) / 590);
    if (pulse > 0 && pulse < 1) {
      ctx.globalAlpha = .66 * (1 - pulse);
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.arc(0, 0, 42 + pulse * 156, 0, tau); ctx.stroke();
    }
    ctx.restore();
  }

  function geometry(shot, rect) {
    if (shot.track?.w === rect.width && shot.track.h === rect.height) return;
    const radius = parseFloat(getComputedStyle(shot.element).borderTopLeftRadius) || 0;
    const track = shot.track = border(rect.width, rect.height, radius);
    const origin = shot.origin;
    let closest = Infinity;
    // Snap the feed line to its shortest connection on the physical perimeter.
    for (let d = 0; d < track.length; d += 7) {
      const [x, y] = track.at(d);
      const distance = Math.hypot(rect.x + x - origin.x, rect.y + y - origin.y);
      if (distance < closest) { closest = distance; shot.socket = d; }
    }
  }

  function feeder(shot, rect, t) {
    if (!shot.feed || t < -285 || t > 240) return;
    const travel = ease((t + 285) / 285);
    const energy = (1 - ease(t / 240)) * Math.min(1, travel * 5);
    const [sx, sy] = shot.track.at(shot.socket);
    const ax = shot.origin.x, ay = shot.origin.y, dx = rect.x + sx - ax, dy = rect.y + sy - ay;
    const dist = Math.hypot(dx, dy) || 1;
    const steps = Math.max(6, Math.ceil(dist / 12));
    const wire = new Path2D(); wire.moveTo(ax, ay);
    for (let i = 1; i <= Math.ceil(steps * travel); i++) {
      const u = Math.min(travel, i / steps);
      const jag = Math.sin(i * 31.7 + shot.seed) * Math.cos(i * 9.1 - t * .004) * 10 * Math.sin(Math.PI * u);
      const x = ax + u * dx - dy / dist * jag, y = ay + u * dy + dx / dist * jag;
      wire.lineTo(x, y);
      if (i % 9 === 5 && i < steps - 1) {
        const sign = Math.sin(i * 8 + shot.seed) < 0 ? -1 : 1;
        wire.lineTo(x + dx / dist * 9 - dy / dist * sign * 10, y + dy / dist * 9 + dx / dist * sign * 10);
        wire.lineTo(x + dx / dist * 19 - dy / dist * sign * 13, y + dy / dist * 19 + dx / dist * sign * 13);
        wire.moveTo(x, y);
      }
    }
    lightPath(wire, energy * .84);
  }

  function trace(shot, rect, t) {
    if (t < 0) return;
    const track = shot.track;
    const advance = 1 - (1 - clamp(t / perimeterDuration)) ** 1.45;
    const energy = 1 - ease((t - perimeterDuration + 50) / afterglow);
    ctx.save(); ctx.translate(rect.x, rect.y);
    const traveled = track.length * .5 * advance;
    const outline = new Path2D(); outline.roundRect(0, 0, rect.width, rect.height, track.r);
    ctx.setLineDash([Math.max(.01, traveled * 2), track.length + 10]);
    ctx.lineDashOffset = traveled - shot.socket;
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(109,232,218," + (.15 + energy * .49) + ")";
    ctx.stroke(outline);
    ctx.setLineDash([]);
    for (const direction of [-1, 1]) {
      const head = shot.socket + traveled * direction, trail = Math.min(traveled, 119);
      const spark = new Path2D();
      for (let i = 0; i <= 15; i++) {
        const d = head - direction * trail * (1 - i / 15);
        const [x, y] = track.at(d);
        const [aheadX, aheadY] = track.at(d + 1);
        const jag = Math.sin(i * 14.3 + t * .018 + shot.seed) * Math.sin(i / 15 * Math.PI) * 3.8;
        const sparkX = x - (aheadY - y) * jag, sparkY = y + (aheadX - x) * jag;
        if (i === 0) spark.moveTo(sparkX, sparkY); else spark.lineTo(sparkX, sparkY);
      }
      lightPath(spark, energy);
      const [x, y] = track.at(head);
      bloom(x, y, 19, .42 * energy);
    }
    ctx.restore();
  }

  function render(now) {
    const width = document.documentElement.clientWidth, height = innerHeight;
    const scale = Math.min(devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(width * scale) || canvas.height !== Math.round(height * scale)) {
      canvas.width = Math.round(width * scale); canvas.height = Math.round(height * scale);
    }
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.lineJoin = ctx.lineCap = "round";
    const age = ignition ? now - ignition.start : Infinity;
    if (age < 1700) {
      ctx.fillStyle = "rgba(2,6,8," + (.99 * (1 - ease((age - 690) / 960))) + ")";
      ctx.fillRect(0, 0, width, height);
    }
    const visible = [];
    for (const [element, shot] of active) {
      const t = now - shot.arrival;
      if (t > perimeterDuration + afterglow) { active.delete(element); continue; }
      const rect = element.getBoundingClientRect();
      if (!rect.width || !rect.height || rect.bottom < 0 || rect.top > height) continue;
      geometry(shot, rect);
      visible.push({shot, rect, t});
      if (age < 1700 && t > 0) {
        // As the circuit closes, a front of light opens the panel through the dark matte.
        const front = ease(t / 640) * (1 + .24);
        const reveal = ctx.createLinearGradient(rect.left, 0, rect.right, 0);
        reveal.addColorStop(clamp(front - .24), "#000"); reveal.addColorStop(clamp(front), "transparent");
        ctx.save(); ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = reveal;
        ctx.beginPath(); ctx.roundRect(rect.x, rect.y, rect.width, rect.height, shot.track.r); ctx.fill(); ctx.restore();
      }
    }
    for (const {shot, rect, t} of visible) feeder(shot, rect, t);
    for (const {shot, rect, t} of visible) trace(shot, rect, t);
    if (ignition) core(age, ignition.origin);
    if (!ignition || age > 1850) {
      ignition = null;
      root.classList.remove("reactor-running"); root.classList.add("reactor-online");
    }
    if (active.size || ignition) frame = requestAnimationFrame(render);
    else { frame = 0; canvas.remove(); canvas = ctx = null; }
  }

  function animate(now) {
    if (canvas) return;
    canvas = document.createElement("canvas");
    canvas.className = "reactor-discharge"; canvas.setAttribute("aria-hidden", "true");
    document.body.append(canvas);
    ctx = canvas.getContext("2d");
    if (!ctx) { settle(); return; }
    render(now);
  }

  function settle() {
    observer?.disconnect(); observer = null;
    cancelAnimationFrame(frame); frame = 0;
    active.clear(); ignition = null;
    canvas?.remove(); canvas = ctx = null;
    root.classList.remove("reactor-running"); root.classList.add("reactor-online");
  }

  function ignite(origin) {
    settle();
    if (reducedMotion.matches || document.hidden) return;
    const now = performance.now();
    const elements = [...document.querySelectorAll(blocks)];
    const waiting = new Set();
    root.classList.remove("reactor-online"); root.classList.add("reactor-running");
    ignition = {origin, start: now};
    for (const [i, element] of elements.entries()) {
      const rect = element.getBoundingClientRect();
      if (rect.height && rect.width && rect.bottom > 0 && rect.top < innerHeight) {
        const distance = Math.hypot(rect.x + rect.width / 2 - origin.x, rect.y + rect.height / 2 - origin.y);
        const arrival = now + 435 + Math.min(430, distance * .53) + i * 18;
        active.set(element, {element, origin, arrival, seed: i * 37, feed: true});
      } else waiting.add(element);
    }
    // A lower panel gets its first electrical sweep when it actually becomes visible.
    if (waiting.size && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(entries => {
        const time = performance.now();
        for (const entry of entries) {
          if (!entry.isIntersecting || !waiting.delete(entry.target)) continue;
          const r = entry.boundingClientRect;
          active.set(entry.target, {element:entry.target, origin:{x:r.left, y:r.top}, arrival:time, seed:waiting.size * 37, feed:false});
          observer.unobserve(entry.target);
        }
        if (!waiting.size) { observer.disconnect(); observer = null; }
        if (active.size) animate(time);
      });
      for (const element of waiting) observer.observe(element);
    }
    animate(now);
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!root.matches(".lab-loading,.lab-entering")) root.classList.add("reactor-online");
  }, {once: true});
  reducedMotion.addEventListener("change", event => { if (event.matches) settle(); });
  window.addEventListener("pagehide", settle);
  document.addEventListener("visibilitychange", () => { if (document.hidden && canvas) settle(); });
  window.TypeLabzReactor = {ignite};
})();
