/* 3D tunnel of floating audio and photo panels. Ported 1:1 from the previous koodhmediagroup.com. */
/* eslint-disable */
const BEAK = '<svg viewBox="66 26 42 51" width="9"><polygon fill="#fff" points="91.95,30.476 98.589,30.476 77.733,47.939 102.696,72.502 96.441,72.502 71.467,47.939"/></svg>';
const T = [
    () =>`<div class="row" style="justify-content:space-between"><span class="recd" style="background:#F96F4F;padding:2px 6px;border-radius:4px">ON AIR</span><span class="recd">Station ID · 0:06</span></div><div class="wave" style="margin-top:8px">${[30,70,45,90,60,80,35,65,95,50,75,40,85,55].map(h=>`<span style="height:${h}%"></span>`).join("")}</div>`,
    () =>`<div class="t"><i></i>Jingle · summer</div><div class="tl"><span style="flex:3;background:#B78CFF"></span><span style="flex:2"></span><span style="flex:4;background:#F96F4F"></span></div><div class="tl"><span style="flex:5"></span><span style="flex:3;background:#B78CFF"></span></div><div class="tl"><span style="flex:2;background:#F96F4F"></span><span style="flex:6"></span></div>`,
    () =>`<div class="row" style="justify-content:space-between"><span class="recd"><i></i>Nikon Z8</span><span class="recd">1/500 · f/2.8</span></div><div class="img" style="margin-top:8px"></div>`,
    () =>`<div class="t"><i></i>Sweeper</div><code>VO   <b>"You're listening to…"</b>
FX   <em>whoosh_03</em>  +  <em>hit</em>
LEN  <b>0:04</b></code>`,
    () =>`<div class="t"><i></i>Festival · selects</div><div class="img"></div><div class="row" style="margin-top:6px;gap:10px;font-family:var(--f-mono);font-size:9px;opacity:.8"><span>ISO 3200</span><span>★ 48 picks</span></div>`,
    () =>`<div class="t"><i></i>Audio</div><div class="wave">${[30,70,45,90,60,80,35,65,95,50,75,40,85,55].map(h=>`<span style="height:${h}%"></span>`).join("")}</div>`,
    () =>`<div class="row" style="margin-bottom:8px">${BEAK}<b style="font-size:12px;letter-spacing:.02em">koodh <span style="background:linear-gradient(90deg,#B78CFF,#F96F4F);-webkit-background-clip:text;background-clip:text;color:transparent">media group</span></b></div><div class="ln" style="width:70%"></div><div class="ln" style="width:45%"></div>`,
    () =>`<div class="t"><i></i>Drone · telemetry</div><code>ALT  <b>85 m</b>
BAT  <b>76%</b>  <em>● GPS</em></code>`
  ];

export default function mountTunnel(el, o) {
  o = Object.assign({ n: 30, depth: 2600, speed: 120 }, o || {});
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scene = document.createElement("div");
  scene.className = "tn-scene";
  el.appendChild(scene);
  let seed = o.seed || 7;
  const R = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  let W = el.clientWidth, H = el.clientHeight;
  const ps = [];
  function place(p, z) {
    const a = R() * Math.PI * 2, r = 0.55 + R() * 0.6;
    p.x = Math.cos(a) * r * Math.max(W, 600) * 0.62;
    p.y = Math.sin(a) * r * Math.max(H, 500) * 0.62;
    p.ry = -Math.cos(a) * 28;
    p.rx = Math.sin(a) * 18;
    p.z = z;
  }
  for (let i = 0; i < o.n; i++) {
    const d = document.createElement("div"), k = i % T.length, w = 150 + Math.round(R() * 170);
    d.className = "tn-p" + (R() < 0.14 ? " solid" : R() < 0.25 ? " warm" : "");
    d.style.width = w + "px";
    d.innerHTML = T[k](w);
    scene.appendChild(d);
    const p = { el: d };
    place(p, -o.depth * (i / o.n));
    ps.push(p);
  }
  let boost = 0, mx = 0, my = 0, cx = 0, cy = 0, last = performance.now(), vis = true, raf = 0, dead = false;
  const host = el.parentElement;
  const onMove = (e) => {
    const r = el.getBoundingClientRect();
    mx = (e.clientX - r.left) / r.width - 0.5;
    my = (e.clientY - r.top) / r.height - 0.5;
  };
  host.addEventListener("pointermove", onMove, { passive: true });
  function frame(now) {
    if (dead) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    cx += (mx - cx) * 0.05;
    cy += (my - cy) * 0.05;
    el.style.perspectiveOrigin = 50 + cx * 18 + "% " + (50 + cy * 18) + "%";
    const v = (o.speed + boost) * (still ? 0 : 1);
    for (const p of ps) {
      p.z += v * dt;
      if (p.z > 260) place(p, p.z - o.depth - 260);
      const f = Math.pow(Math.min(1, Math.max(0, (p.z + o.depth) / (o.depth * 0.7))), 2.2) * Math.max(0, Math.min(1, (260 - p.z) / 320));
      p.el.style.opacity = f.toFixed(3);
      p.el.style.transform = `translate3d(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px,${p.z.toFixed(1)}px) translate(-50%,-50%) rotateY(${p.ry.toFixed(1)}deg) rotateX(${p.rx.toFixed(1)}deg)`;
    }
    if (vis) raf = requestAnimationFrame(frame);
  }
  const io = new IntersectionObserver((es) => {
    const v = es[0].isIntersecting;
    if (v && !vis) { vis = true; last = performance.now(); raf = requestAnimationFrame(frame); } else vis = v;
  });
  io.observe(el);
  const onResize = () => { W = el.clientWidth; H = el.clientHeight; };
  addEventListener("resize", onResize);
  raf = requestAnimationFrame(frame);
  return {
    set boost(b) { boost = b; },
    destroy() {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("resize", onResize);
      host.removeEventListener("pointermove", onMove);
      scene.remove();
    },
  };
}
