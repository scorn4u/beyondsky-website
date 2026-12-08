"use client";

import { useEffect, useRef } from "react";

/*
 * Cinematic night-airport background for the About hero, drawn on a canvas in
 * real perspective: starry sky, moon, city glow, a lit runway running to the
 * horizon, taxiway, tower and terminal, and a jet that rolls, lifts off and
 * climbs away, then a boarding scene at the jet bridge and a jet taxiing past,
 * all on a loop. Pauses when off screen; a still frame under
 * prefers-reduced-motion.
 */

const CYCLE = 18; // seconds per take-off

function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// soft round glow, pre-rendered once per colour
function makeGlow(color) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.12, color);
  grd.addColorStop(0.4, color.replace(/[\d.]+\)$/, "0.25)"));
  grd.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  return c;
}

export default function NightAirportScene() {
  const bgRef = useRef(null);
  const glRef = useRef(null);
  const fgRef = useRef(null);

  useEffect(() => {
    const canvas = bgRef.current, glCanvas = glRef.current, fgCanvas = fgRef.current;
    if (!canvas || !glCanvas || !fgCanvas) return undefined;
    const bg = canvas.getContext("2d");
    const fg = fgCanvas.getContext("2d");
    // everything draws through ctx: the background layer first, then (after the
    // aircraft) the foreground layer that sits on top of the 3D plane
    let ctx = bg;
    let plane3d = null; // three.js renderer, once the model has loaded
    let alive = true;
    let allow2D = false; // the simple drawn jet is only a fallback if 3D can't load
    const glRatio = () => (window.innerWidth < 700 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const glow = {
      white: makeGlow("rgba(255,244,220,1)"),
      amber: makeGlow("rgba(255,196,110,1)"),
      blue: makeGlow("rgba(90,150,255,1)"),
      green: makeGlow("rgba(80,255,150,1)"),
      red: makeGlow("rgba(255,60,60,1)"),
      warm: makeGlow("rgba(255,170,90,1)"),
    };

    const R = rng(7);
    const stars = Array.from({ length: 220 }, () => ({
      x: R(), y: Math.pow(R(), 1.6), r: R() * 1.1 + 0.25, p: R() * 6.28, s: 0.6 + R() * 1.8,
    }));
    const skyline = [];
    for (let x = 0; x < 1; ) {
      const w = 0.006 + R() * 0.022;
      skyline.push({ x, w, h: 0.004 + Math.pow(R(), 2.2) * 0.05, lit: R() });
      x += w + R() * 0.004;
    }
    const clouds = Array.from({ length: 6 }, (_, i) => ({
      x: R(), y: 0.12 + R() * 0.32, w: 0.25 + R() * 0.35, h: 0.025 + R() * 0.035, v: 0.004 + R() * 0.006, a: 0.18 + R() * 0.2, i,
    }));
    const termWin = Array.from({ length: 120 }, () => R());

    let W = 0, H = 0, dpr = 1, vx = 0, y0 = 0, f = 0;
    const ch = 12; // camera height (m)

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      // sharp enough for this soft, glowing scene, without drawing 3-4x the pixels on phones
      dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.25 : 1.5);
      W = r.width; H = r.height;
      canvas.width = fgCanvas.width = Math.round(W * dpr);
      canvas.height = fgCanvas.height = Math.round(H * dpr);
      if (plane3d) plane3d.setSize(W, H, glRatio());
      camTakeoff();
    };

    const isPhone = () => W < 700;
    function camTakeoff() {
      vx = W * (isPhone() ? 0.5 : 0.7);
      y0 = H * (isPhone() ? 0.72 : 0.66);
      f = Math.max(H * 0.9, W * 0.45);
    }

    // world (x, altitude, z) -> screen
    const P = (x, a, z) => [vx + (x * f) / z, y0 + ((ch - a) * f) / z, f / z];

    const light = (img, x, y, size, alpha = 1) => {
      if (alpha <= 0) return;
      ctx.globalAlpha = Math.min(alpha, 1);
      ctx.drawImage(img, x - size / 2, y - size / 2, size, size);
      ctx.globalAlpha = 1;
    };

    function drawSky(t) {
      const g = ctx.createLinearGradient(0, 0, 0, y0);
      g.addColorStop(0, "#03050f");
      g.addColorStop(0.45, "#081430");
      g.addColorStop(0.8, "#172a55");
      g.addColorStop(0.93, "#3a3f63");
      g.addColorStop(1, "#7a5a52");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, y0 + 1);

      // stars
      for (const s of stars) {
        const y = s.y * y0 * 0.92;
        const tw = 0.55 + 0.45 * Math.sin(t * s.s + s.p);
        ctx.globalAlpha = tw * (1 - s.y * 0.7);
        ctx.fillStyle = "#e9efff";
        ctx.fillRect(s.x * W, y, s.r, s.r);
      }
      ctx.globalAlpha = 1;

      // moon
      const mx = W * (W < 700 ? 0.82 : 0.86), my = y0 * 0.2, mr = Math.max(14, H * 0.03);
      const mg = ctx.createRadialGradient(mx, my, mr * 0.8, mx, my, mr * 7);
      mg.addColorStop(0, "rgba(200,215,255,0.28)");
      mg.addColorStop(1, "rgba(200,215,255,0)");
      ctx.fillStyle = mg;
      ctx.fillRect(mx - mr * 7, my - mr * 7, mr * 14, mr * 14);
      const md = ctx.createRadialGradient(mx - mr * 0.3, my - mr * 0.3, mr * 0.1, mx, my, mr);
      md.addColorStop(0, "#fbfcff");
      md.addColorStop(1, "#c7d0e6");
      ctx.fillStyle = md;
      ctx.beginPath(); ctx.arc(mx, my, mr, 0, 6.283); ctx.fill();
      ctx.fillStyle = "rgba(150,160,190,0.35)";
      ctx.beginPath(); ctx.arc(mx + mr * 0.3, my + mr * 0.15, mr * 0.22, 0, 6.283); ctx.fill();
      ctx.beginPath(); ctx.arc(mx - mr * 0.25, my - mr * 0.3, mr * 0.14, 0, 6.283); ctx.fill();

      // thin clouds lit from below by the city
      for (const c of clouds) {
        const x = (((c.x + t * c.v) % 1.4) - 0.2) * W;
        const y = c.y * y0, w = c.w * W, h = c.h * H;
        const cg = ctx.createRadialGradient(x, y, 0, x, y, w / 2);
        cg.addColorStop(0, `rgba(70,80,120,${c.a})`);
        cg.addColorStop(1, "rgba(70,80,120,0)");
        ctx.save();
        ctx.translate(x, y); ctx.scale(1, h / (w / 2)); ctx.translate(-x, -y);
        ctx.fillStyle = cg;
        ctx.beginPath(); ctx.arc(x, y, w / 2, 0, 6.283); ctx.fill();
        ctx.restore();
      }

      // sodium city glow on the horizon
      const hg = ctx.createLinearGradient(0, y0 - H * 0.18, 0, y0);
      hg.addColorStop(0, "rgba(255,140,70,0)");
      hg.addColorStop(1, "rgba(255,150,80,0.32)");
      ctx.fillStyle = hg;
      ctx.fillRect(0, y0 - H * 0.18, W, H * 0.18);
    }

    function drawSkyline(t) {
      ctx.fillStyle = "#0a0d1a";
      for (const b of skyline) {
        ctx.fillRect(b.x * W, y0 - b.h * H, b.w * W + 1, b.h * H + 1);
      }
      // a few lit windows
      ctx.fillStyle = "rgba(255,200,120,0.75)";
      for (const b of skyline) {
        if (b.h < 0.012) continue;
        const n = Math.floor(b.lit * 6);
        for (let i = 0; i < n; i++) {
          const wx = b.x * W + ((i * 37) % Math.max(2, b.w * W - 2));
          const wy = y0 - b.h * H + 2 + ((i * 53) % Math.max(2, b.h * H - 3));
          ctx.fillRect(wx, wy, 1.2, 1.2);
        }
      }
      // red obstruction lights on the tallest towers
      ctx.globalCompositeOperation = "lighter";
      skyline.forEach((b, i) => {
        if (b.h > 0.035) light(glow.red, b.x * W + (b.w * W) / 2, y0 - b.h * H - 1, 9, 0.5 + 0.5 * Math.sin(t * 2 + i));
      });
      ctx.globalCompositeOperation = "source-over";
    }

    function drawGround() {
      const g = ctx.createLinearGradient(0, y0, 0, H);
      g.addColorStop(0, "#141626");
      g.addColorStop(0.08, "#0a0d18");
      g.addColorStop(1, "#05070d");
      ctx.fillStyle = g;
      ctx.fillRect(0, y0, W, H - y0);

      // runway surface
      const z0 = 14, z1 = 3600, hw = 23;
      const a = P(-hw, 0, z0), b = P(hw, 0, z0), c = P(hw, 0, z1), d = P(-hw, 0, z1);
      const rg = ctx.createLinearGradient(0, y0, 0, H);
      rg.addColorStop(0, "#1b1d28");
      rg.addColorStop(1, "#11131b");
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.closePath(); ctx.fill();

      // painted centreline dashes
      ctx.fillStyle = "rgba(220,225,235,0.18)";
      for (let z = 30; z < 1600; z += 60) {
        const p1 = P(-0.45, 0, z), p2 = P(0.45, 0, z), p3 = P(0.45, 0, z + 30), p4 = P(-0.45, 0, z + 30);
        ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.lineTo(p3[0], p3[1]); ctx.lineTo(p4[0], p4[1]); ctx.fill();
      }

      // taxiway strip
      const ta = P(120, 0, z0), tb = P(150, 0, z0), tc = P(150, 0, z1), td = P(120, 0, z1);
      ctx.fillStyle = "#12141d";
      ctx.beginPath(); ctx.moveTo(ta[0], ta[1]); ctx.lineTo(tb[0], tb[1]); ctx.lineTo(tc[0], tc[1]); ctx.lineTo(td[0], td[1]); ctx.fill();
    }

    function drawBuildings(t) {
      // terminal (front face at z = 760)
      const zf = 760, zb = 1150, x0 = 230, x1 = 760, h = 26;
      const f0 = P(x0, 0, zf), f1 = P(x1, 0, zf), f2 = P(x1, h, zf), f3 = P(x0, h, zf);
      const s2 = P(x0, h, zb), s1 = P(x0, 0, zb);
      ctx.fillStyle = "#0d1120";
      ctx.beginPath(); ctx.moveTo(f3[0], f3[1]); ctx.lineTo(s2[0], s2[1]); ctx.lineTo(s1[0], s1[1]); ctx.lineTo(f0[0], f0[1]); ctx.fill();
      ctx.fillStyle = "#111628";
      ctx.beginPath(); ctx.moveTo(f0[0], f0[1]); ctx.lineTo(f1[0], f1[1]); ctx.lineTo(f2[0], f2[1]); ctx.lineTo(f3[0], f3[1]); ctx.fill();
      // window band
      const wy0 = P(0, h * 0.62, zf)[1], wy1 = P(0, h * 0.25, zf)[1];
      const wb = ctx.createLinearGradient(0, wy0, 0, wy1);
      wb.addColorStop(0, "rgba(255,196,120,0.55)");
      wb.addColorStop(1, "rgba(255,170,90,0.25)");
      ctx.fillStyle = wb;
      const cols = 60;
      for (let i = 0; i < cols; i++) {
        if (termWin[i] < 0.18) continue;
        const xa = P(x0 + ((x1 - x0) * i) / cols + 1, 0, zf)[0];
        const xb = P(x0 + ((x1 - x0) * (i + 1)) / cols - 1, 0, zf)[0];
        ctx.fillRect(xa, wy0, Math.max(0.6, xb - xa), wy1 - wy0);
      }
      // jet bridges with a parked plane tail
      ctx.fillStyle = "#0b0f1c";
      for (let k = 0; k < 4; k++) {
        const bx = x0 + 70 + k * 130;
        const p = P(bx, 0, zf - 40), q = P(bx, 16, zf - 40);
        const fw = (6 * f) / (zf - 40);
        ctx.beginPath(); ctx.moveTo(p[0] - fw, p[1]); ctx.lineTo(p[0], q[1]); ctx.lineTo(p[0] + fw * 0.4, q[1]); ctx.lineTo(p[0] + fw * 0.4, p[1]); ctx.fill();
        ctx.globalCompositeOperation = "lighter";
        light(glow.red, p[0], q[1], 7, 0.5 + 0.5 * Math.sin(t * 3 + k * 2));
        ctx.globalCompositeOperation = "source-over";
      }
      // apron floodlights
      ctx.globalCompositeOperation = "lighter";
      for (let k = 0; k < 6; k++) {
        const p = P(x0 + 40 + k * 95, 30, zf - 120);
        light(glow.warm, p[0], p[1], 26, 0.55);
      }
      ctx.globalCompositeOperation = "source-over";

      // control tower
      const tz = 1300, tx = -260;
      const base = P(tx, 0, tz), top = P(tx, 62, tz), cab = P(tx, 70, tz), cap = P(tx, 74, tz);
      const sw = (3.5 * f) / tz, cw = (8 * f) / tz;
      ctx.fillStyle = "#0c1020";
      ctx.fillRect(base[0] - sw, top[1], sw * 2, base[1] - top[1]);
      ctx.fillStyle = "rgba(120,220,200,0.45)";
      ctx.beginPath();
      ctx.moveTo(base[0] - cw * 0.8, top[1]); ctx.lineTo(base[0] + cw * 0.8, top[1]);
      ctx.lineTo(base[0] + cw, cab[1]); ctx.lineTo(base[0] - cw, cab[1]); ctx.fill();
      ctx.fillStyle = "#0c1020";
      ctx.fillRect(base[0] - cw * 1.05, cap[1], cw * 2.1, cab[1] - cap[1]);
      ctx.globalCompositeOperation = "lighter";
      const beacon = Math.floor(t * 1.2) % 2 === 0 ? glow.green : glow.white;
      light(beacon, base[0], cap[1] - 2, 22, 0.6 + 0.4 * Math.abs(Math.sin(t * 3.77)));
      ctx.globalCompositeOperation = "source-over";
    }

    function drawRunwayLights(t) {
      ctx.globalCompositeOperation = "lighter";
      const sz = (s, k, min, max) => Math.max(min, Math.min(max, s * k));
      // edge lights
      for (let z = 20; z < 3600; z += 55) {
        for (const side of [-24, 24]) {
          const p = P(side, 0.5, z);
          light(z > 3300 ? glow.red : glow.amber, p[0], p[1], sz(p[2], 3.2, 3, 18), 1);
        }
      }
      // centreline
      for (let z = 22; z < 3300; z += 28) {
        const p = P(0, 0.1, z);
        light(glow.white, p[0], p[1], sz(p[2], 1.9, 2, 11), 0.75);
      }
      // threshold row
      for (let x = -22; x <= 22; x += 3.5) {
        const p = P(x, 0.4, 70);
        light(glow.green, p[0], p[1], sz(p[2], 2.2, 2, 12), 0.85);
      }
      // taxiway: blue edges, green centre
      for (let z = 30; z < 3000; z += 48) {
        for (const x of [118, 152]) {
          const p = P(x, 0.4, z);
          light(glow.blue, p[0], p[1], sz(p[2], 2.6, 1.8, 13), 0.85);
        }
        const c = P(135, 0.1, z + 24);
        light(glow.green, c[0], c[1], sz(c[2], 1.4, 1.2, 8), 0.6);
      }
      // "rabbit" strobes racing toward the runway end
      const k = (t * 2.2) % 1;
      for (let i = 0; i < 3; i++) {
        const z = 3400 + (i * 60 + k * 600);
        const p = P(-30 - i * 3, 1, z);
        light(glow.white, p[0], p[1], 10, 0.6);
      }
      ctx.globalCompositeOperation = "source-over";
    }

    // jet seen from behind
    function drawPlane(ct, t) {
      let z, alt, alpha = 1;
      const zStart = 62, zLift = 520, roll = 8, hold = 2.4;
      if (ct < hold) { z = zStart; alt = 0; alpha = ct / hold; }
      else if (ct < hold + roll) {
        const u = (ct - hold) / roll;
        z = zStart + (zLift - zStart) * u * u; alt = 0;
      } else {
        const u = ct - hold - roll;
        const v = (2 * (zLift - zStart)) / roll;
        z = zLift + v * u * 0.8 + 14 * u * u;
        alt = (z - zLift) * 0.3 + 5 * u * u;
        alpha = Math.max(0, 1 - Math.max(0, ct - (CYCLE - 1.4)) / 1.4);
      }
      const onGround = alt < 0.5;
      const [sx, sy, s] = P(0, alt + 4.2, z);
      const bank = onGround ? 0 : Math.sin(t * 0.6) * 0.03;

      // landing lights pooling on the runway ahead
      if (onGround || alt < 40) {
        ctx.globalCompositeOperation = "lighter";
        const fade = onGround ? 1 : Math.max(0, 1 - alt / 40);
        const a = P(-14, 0, z + 40), b = P(14, 0, z + 40), c = P(5, 0, z + 420), d = P(-5, 0, z + 420);
        const lg = ctx.createLinearGradient(0, a[1], 0, c[1]);
        lg.addColorStop(0, `rgba(255,240,210,${0.22 * fade * alpha})`);
        lg.addColorStop(1, "rgba(255,240,210,0)");
        ctx.fillStyle = lg;
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.fill();
        ctx.globalCompositeOperation = "source-over";
      }

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(sx, sy);
      ctx.rotate(bank);
      ctx.scale(s, s);
      // wings, stabilisers, fin, fuselage, engines (metres, y up -> negate)
      const wingG = ctx.createLinearGradient(0, -2, 0, 2);
      wingG.addColorStop(0, "#5d6680");
      wingG.addColorStop(1, "#2a3045");
      ctx.fillStyle = wingG;
      ctx.strokeStyle = "rgba(255,210,160,0.45)";
      ctx.lineWidth = 0.16;
      ctx.beginPath();
      ctx.moveTo(-2.5, 0.6); ctx.lineTo(-32, -1.6); ctx.lineTo(-32, -1.0); ctx.lineTo(-2.5, 1.6);
      ctx.lineTo(2.5, 1.6); ctx.lineTo(32, -1.0); ctx.lineTo(32, -1.6); ctx.lineTo(2.5, 0.6);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-1, -1.2); ctx.lineTo(-10, -1.9); ctx.lineTo(-10, -1.5); ctx.lineTo(-1, -0.6);
      ctx.lineTo(1, -0.6); ctx.lineTo(10, -1.5); ctx.lineTo(10, -1.9); ctx.lineTo(1, -1.2);
      ctx.closePath(); ctx.fill();
      const finG = ctx.createLinearGradient(0, -14.5, 0, -2.6);
      finG.addColorStop(0, "#d8dfec");
      finG.addColorStop(1, "#7d879e");
      ctx.fillStyle = finG;
      ctx.beginPath(); ctx.moveTo(-0.75, -2.6); ctx.lineTo(-0.15, -14.5); ctx.lineTo(0.15, -14.5); ctx.lineTo(0.75, -2.6); ctx.closePath(); ctx.fill(); ctx.stroke();
      // yellow tail band (Beyond Sky colours)
      ctx.fillStyle = "#ffc61a";
      ctx.beginPath(); ctx.moveTo(-0.45, -9.5); ctx.lineTo(-0.3, -12.5); ctx.lineTo(0.3, -12.5); ctx.lineTo(0.45, -9.5); ctx.fill();
      const bodyG = ctx.createRadialGradient(-0.9, -1.2, 0.3, 0, 0, 3.4);
      bodyG.addColorStop(0, "#eef2f8");
      bodyG.addColorStop(0.6, "#a7b1c6");
      bodyG.addColorStop(1, "#4a5268");
      ctx.fillStyle = bodyG;
      ctx.beginPath(); ctx.ellipse(0, 0, 3, 3.2, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      for (const ex of [-10, 10]) {
        const eg = ctx.createRadialGradient(ex - 0.4, 1.9, 0.2, ex, 2.4, 1.7);
        eg.addColorStop(0, "#c3cbdb");
        eg.addColorStop(1, "#465068");
        ctx.fillStyle = eg;
        ctx.beginPath(); ctx.arc(ex, 2.4, 1.6, 0, 6.283); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#151926";
        ctx.beginPath(); ctx.arc(ex, 2.4, 0.95, 0, 6.283); ctx.fill();
      }
      ctx.restore();

      // aircraft lights
      ctx.globalCompositeOperation = "lighter";
      const L = (x, y, img, size, a) => {
        const c = Math.cos(bank), sn = Math.sin(bank);
        light(img, sx + (x * c - -y * sn) * s, sy + (x * sn + -y * c) * s, Math.max(6, size * s), a * alpha);
      };
      // engine exhaust warmth
      L(-10, -2.4, glow.warm, 4.5, onGround ? 0.45 : 0.3);
      L(10, -2.4, glow.warm, 4.5, onGround ? 0.45 : 0.3);
      // tail logo floodlight on the fin
      L(0, 8, glow.white, 6, 0.18);
      // nav lights
      L(-32, 1.3, glow.red, 3.2, 0.95);
      L(32, 1.3, glow.green, 3.2, 0.95);
      L(0, 0, glow.white, 2.2, 0.8);
      // beacons
      const bc = (t * 1.1) % 1 < 0.12 ? 1 : 0.1;
      L(0, 3.4, glow.red, 3.4, bc);
      L(0, -3.4, glow.red, 3.4, bc);
      // double-flash wingtip strobes
      const sp = (t * 1.0) % 1;
      const strobe = sp < 0.05 || (sp > 0.12 && sp < 0.17) ? 1 : 0;
      if (strobe) { L(-32.5, 1.3, glow.white, 9, 1); L(32.5, 1.3, glow.white, 9, 1); }
      // landing lights seen as a halo once airborne
      if (!onGround) L(0, -2, glow.white, 10, Math.min(0.5, alt / 60));
      ctx.globalCompositeOperation = "source-over";
    }

    // a second aircraft far away on approach
    function drawDistantTraffic(t) {
      const u = (t % 28) / 28;
      const x = W * (0.05 + u * 0.4), y = y0 * (0.38 + u * 0.38);
      ctx.globalCompositeOperation = "lighter";
      light(glow.white, x, y, 14, 0.55 * Math.min(1, u * 6, (1 - u) * 6));
      if ((t * 1.1) % 1 < 0.12) light(glow.red, x + 3, y - 1, 7, 0.8);
      ctx.globalCompositeOperation = "source-over";
    }

    function drawFog() {
      const g = ctx.createLinearGradient(0, y0 - H * 0.03, 0, y0 + H * 0.08);
      g.addColorStop(0, "rgba(120,110,140,0)");
      g.addColorStop(0.45, "rgba(120,110,140,0.16)");
      g.addColorStop(1, "rgba(120,110,140,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, y0 - H * 0.03, W, H * 0.11);
      // vignette
      const v = ctx.createRadialGradient(W * 0.6, H * 0.55, Math.min(W, H) * 0.3, W * 0.6, H * 0.55, Math.max(W, H) * 0.85);
      v.addColorStop(0, "rgba(0,0,0,0)");
      v.addColorStop(1, "rgba(0,0,0,0.55)");
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, W, H);
    }


    /* ---------- shared: airliner seen side-on, nose pointing left ---------- */
    // (x, y) = nose tip on the fuselage centre line, s = pixels per metre
    function drawSidePlane(x, y, s, t, o = {}) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s, s);
      ctx.lineWidth = 0.12;
      ctx.strokeStyle = "rgba(10,14,26,0.6)";

      // gear (behind the body)
      ctx.fillStyle = "#2a2f3d";
      ctx.fillRect(6.7, 2.6, 0.5, 4.6);
      ctx.fillRect(28.2, 2.6, 0.7, 4.4);
      ctx.fillStyle = "#11141c";
      for (const [wx, r] of [[7, 0.9], [27.8, 1.15], [30.2, 1.15]]) {
        ctx.beginPath(); ctx.arc(wx, 8.5 - r, r, 0, 6.283); ctx.fill();
      }

      // horizontal stabiliser (far side, darker)
      ctx.fillStyle = "#7e879c";
      ctx.beginPath(); ctx.moveTo(49, -1.4); ctx.lineTo(57.5, -3.6); ctx.lineTo(59.6, -3.4); ctx.lineTo(56, -1); ctx.closePath(); ctx.fill();

      // fin
      const finG = ctx.createLinearGradient(0, -15, 0, -3);
      finG.addColorStop(0, "#e9edf5");
      finG.addColorStop(1, "#aab3c6");
      ctx.fillStyle = finG;
      ctx.beginPath(); ctx.moveTo(43.5, -3); ctx.lineTo(53.5, -14.5); ctx.lineTo(58.2, -14.5); ctx.lineTo(60, -2.2); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffc61a";
      ctx.beginPath(); ctx.moveTo(49.6, -10); ctx.lineTo(52.6, -13.4); ctx.lineTo(58.4, -13.4); ctx.lineTo(58.9, -10); ctx.closePath(); ctx.fill();

      // fuselage
      const body = new Path2D();
      body.moveTo(6, -3);
      body.lineTo(44, -3);
      body.bezierCurveTo(50, -3, 56, -2.6, 60, -2.2);
      body.lineTo(60, -1.2);
      body.bezierCurveTo(54, -0.4, 46, 3, 40, 3);
      body.lineTo(6, 3);
      body.bezierCurveTo(2.2, 3, 0, 2.2, 0, 0.6);
      body.bezierCurveTo(0, -1.4, 2.4, -3, 6, -3);
      const bodyG = ctx.createLinearGradient(0, -3, 0, 3);
      bodyG.addColorStop(0, "#f4f6fa");
      bodyG.addColorStop(0.55, "#c9d0dd");
      bodyG.addColorStop(1, "#7d869b");
      ctx.fillStyle = bodyG;
      ctx.fill(body);
      ctx.stroke(body);
      // cheat line
      ctx.fillStyle = "rgba(47,107,237,0.85)";
      ctx.fillRect(4, 0.9, 40, 0.35);

      // cabin windows, warm light
      ctx.fillStyle = "rgba(255,214,150,0.95)";
      for (let wx = 11; wx < 44; wx += 1.35) {
        if (wx > 22.5 && wx < 24.5) continue; // over-wing exit gap
        ctx.beginPath(); ctx.ellipse(wx, -1.05, 0.28, 0.42, 0, 0, 6.283); ctx.fill();
      }
      // cockpit
      ctx.fillStyle = "#1a2236";
      ctx.beginPath(); ctx.moveTo(2.1, -1.6); ctx.lineTo(3.2, -2.45); ctx.lineTo(5.4, -2.55); ctx.lineTo(5.2, -1.55); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "rgba(120,170,255,0.25)";
      ctx.fillRect(3.4, -2.35, 1.6, 0.6);

      // front door
      if (o.doorOpen) {
        ctx.fillStyle = "rgba(255,220,160,1)";
        ctx.fillRect(7.9, -2.3, 1.2, 3.6);
      } else {
        ctx.strokeStyle = "rgba(60,70,90,0.6)";
        ctx.strokeRect(7.9, -2.3, 1.2, 3.6);
      }

      // wing (near side) and engine
      ctx.fillStyle = "#9aa3b6";
      ctx.beginPath(); ctx.moveTo(21, 1.6); ctx.lineTo(37.5, 2.9); ctx.lineTo(38.6, 2.5); ctx.lineTo(25.5, 0.9); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#5c6579";
      ctx.fillRect(23.4, 2.2, 1.4, 1.6); // pylon
      const engG = ctx.createLinearGradient(0, 3.2, 0, 6.6);
      engG.addColorStop(0, "#e2e7f0");
      engG.addColorStop(1, "#6f788d");
      ctx.fillStyle = engG;
      ctx.beginPath(); ctx.roundRect(19.2, 3.3, 8.2, 3.3, 1.5); ctx.fill();
      ctx.fillStyle = "#1a1e2a";
      ctx.beginPath(); ctx.ellipse(19.4, 4.95, 0.45, 1.5, 0, 0, 6.283); ctx.fill();
      ctx.restore();

      // aircraft lights (screen space)
      ctx.globalCompositeOperation = "lighter";
      const Lp = (mx, my, img, size, a) => light(img, x + mx * s, y + my * s, Math.max(6, size * s), a);
      const bc = (t * 1.1) % 1 < 0.12 ? 1 : 0.08;
      Lp(30, -3.3, glow.red, 3, bc);
      Lp(30, 3.2, glow.red, 3, bc);
      Lp(38.3, 2.7, glow.red, 2.4, 0.95); // left wingtip
      Lp(60.2, -1.7, glow.white, 1.8, 0.8); // tail light
      Lp(55, -9, glow.white, 7, 0.14); // logo light on the fin
      if (o.taxiLight) {
        Lp(6.4, 5.6, glow.white, 4, 1);
        // light thrown on the ground ahead
        const gy = y + 8.5 * s;
        const g = ctx.createRadialGradient(x - 10 * s, gy, 0, x - 10 * s, gy, 22 * s);
        g.addColorStop(0, "rgba(255,240,215,0.28)");
        g.addColorStop(1, "rgba(255,240,215,0)");
        ctx.save();
        ctx.translate(x - 10 * s, gy); ctx.scale(1, 0.16); ctx.translate(-(x - 10 * s), -gy);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x - 10 * s, gy, 22 * s, 0, 6.283); ctx.fill();
        ctx.restore();
      }
      ctx.globalCompositeOperation = "source-over";
    }

    function drawPerson(x, feet, h, phase, bag, color) {
      const sw = Math.sin(phase) * 0.32;
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineCap = "round";
      ctx.lineWidth = h * 0.085;
      const hip = feet - h * 0.47;
      // legs
      ctx.beginPath();
      ctx.moveTo(x, hip); ctx.lineTo(x + Math.sin(sw) * h * 0.47, feet);
      ctx.moveTo(x, hip); ctx.lineTo(x - Math.sin(sw) * h * 0.47, feet);
      ctx.stroke();
      // body and head (slight bob)
      const bob = Math.abs(Math.cos(phase)) * h * 0.015;
      ctx.beginPath(); ctx.roundRect(x - h * 0.11, feet - h * 0.83 - bob, h * 0.22, h * 0.4, h * 0.08); ctx.fill();
      ctx.beginPath(); ctx.arc(x + h * 0.01, feet - h * 0.92 - bob, h * 0.085, 0, 6.283); ctx.fill();
      // arm
      ctx.lineWidth = h * 0.06;
      ctx.beginPath(); ctx.moveTo(x, feet - h * 0.76 - bob); ctx.lineTo(x - Math.sin(sw) * h * 0.3, feet - h * 0.47); ctx.stroke();
      if (bag) {
        // rolling suitcase trailing behind
        ctx.lineWidth = h * 0.025;
        ctx.beginPath(); ctx.moveTo(x - h * 0.08, feet - h * 0.5); ctx.lineTo(x - h * 0.3, feet - h * 0.3); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(x - h * 0.44, feet - h * 0.32, h * 0.2, h * 0.3, h * 0.03); ctx.fill();
      }
    }

    function sceneGround(top) {
      const g = ctx.createLinearGradient(0, top, 0, H);
      g.addColorStop(0, "#161827");
      g.addColorStop(0.12, "#0d1019");
      g.addColorStop(1, "#06080e");
      ctx.fillStyle = g;
      ctx.fillRect(0, top, W, H - top);
    }

    /* ---------- scene 2: boarding through the jet bridge ---------- */
    function sceneBoarding(lt, t) {
      const phone = isPhone();
      y0 = H * (phone ? 0.6 : 0.56);
      drawSky(t);
      drawSkyline(t);
      sceneGround(y0);

      const s = phone ? W * 0.019 : Math.min(W * 0.0142, H * 0.025);
      const groundY = H * (phone ? 0.9 : 0.88);
      const cy = groundY - 3.79 * s; // fuselage centre line
      const noseX = phone ? W * 0.4 : W * 0.57;
      const doorX = noseX + 5.9 * s;

      // floodlight masts behind
      ctx.globalCompositeOperation = "lighter";
      for (const fx of [0.38, 0.9]) light(glow.warm, W * fx, y0 - H * 0.2, 60, 0.6);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#0b0e18";
      for (const fx of [0.38, 0.9]) ctx.fillRect(W * fx - 1.5, y0 - H * 0.2, 3, H * 0.2 + 2);

      // terminal: glass wall with warm interior
      const tX1 = phone ? W * 0.06 : W * 0.41;
      const tTop = cy - 8.5 * s;
      ctx.fillStyle = "#0c1020";
      ctx.fillRect(-2, tTop - 1.2 * s, tX1 + 2, groundY - tTop + 1.2 * s);
      const tg = ctx.createLinearGradient(0, tTop, 0, groundY);
      tg.addColorStop(0, "rgba(255,190,120,0.22)");
      tg.addColorStop(1, "rgba(255,160,90,0.08)");
      ctx.fillStyle = tg;
      ctx.fillRect(0, tTop, tX1 - 4, groundY - tTop - 2);
      ctx.fillStyle = "#0c1020";
      for (let mx = 0; mx < tX1; mx += 3.2 * s) ctx.fillRect(mx, tTop, 0.25 * s, groundY - tTop);
      ctx.fillRect(0, cy - 1.2 * s, tX1, 0.4 * s); // floor slab
      // people inside the gate lounge
      for (let i = 0; i < 6; i++) {
        const px = ((i * 0.37 + lt * (i % 2 ? 0.03 : -0.02)) % 1 + 1) % 1 * (tX1 - 3 * s) + s;
        drawPerson(px, cy - 1.2 * s, 1.75 * s, lt * 4 + i, false, "rgba(30,20,28,0.75)");
      }

      // apron details: lead-in line, cones, tug with beacon
      ctx.strokeStyle = "rgba(255,198,26,0.5)";
      ctx.lineWidth = Math.max(1.5, 0.25 * s);
      ctx.beginPath(); ctx.moveTo(noseX - 30 * s, H); ctx.quadraticCurveTo(noseX - 4 * s, groundY + 1.5 * s, noseX + 70 * s, groundY + 0.6 * s); ctx.stroke();
      ctx.fillStyle = "#ff7a2f";
      for (const cx of [noseX - 1.5 * s, noseX + 12 * s]) {
        ctx.beginPath(); ctx.moveTo(cx - 0.3 * s, groundY); ctx.lineTo(cx, groundY - 0.8 * s); ctx.lineTo(cx + 0.3 * s, groundY); ctx.fill();
      }
      const tugX = noseX + 22 * s;
      ctx.fillStyle = "#2b3040";
      ctx.beginPath(); ctx.roundRect(tugX, groundY - 2.2 * s, 4.5 * s, 1.6 * s, 0.3 * s); ctx.fill();
      ctx.fillRect(tugX + 2.8 * s, groundY - 3.2 * s, 1.5 * s, 1.1 * s);
      ctx.fillStyle = "#0d0f15";
      for (const wx of [0.9, 3.6]) { ctx.beginPath(); ctx.arc(tugX + wx * s, groundY - 0.5 * s, 0.5 * s, 0, 6.283); ctx.fill(); }
      ctx.globalCompositeOperation = "lighter";
      light(glow.amber, tugX + 3.5 * s, groundY - 3.5 * s, 3 * s, 0.5 + 0.5 * Math.sin(t * 9));
      ctx.globalCompositeOperation = "source-over";

      // jet bridge: glass tube from the terminal to the front door
      const bx0 = tX1 - 1 * s, bx1 = doorX + 0.6 * s;
      const top0 = cy - 4 * s, top1 = cy - 1.25 * s;
      const bot0 = cy - 1.2 * s, bot1 = cy + 1.3 * s;
      const tube = new Path2D();
      tube.moveTo(bx0, top0); tube.lineTo(bx1, top1); tube.lineTo(bx1, bot1); tube.lineTo(bx0, bot0); tube.closePath();
      const ig = ctx.createLinearGradient(0, top0, 0, bot1);
      ig.addColorStop(0, "rgba(255,206,140,0.95)");
      ig.addColorStop(1, "rgba(255,170,100,0.85)");
      ctx.fillStyle = ig;
      ctx.fill(tube);
      // passengers walking to the plane
      ctx.save();
      ctx.clip(tube);
      const len = bx1 - bx0;
      for (let i = 0; i < 9; i++) {
        const u = ((lt * 0.055 + i * 0.137) % 1);
        const px = bx0 + u * (len + 4 * s) - 2 * s;
        const feet = bot0 + (bot1 - bot0) * Math.min(1, Math.max(0, (px - bx0) / len)) - 0.35 * s;
        drawPerson(px, feet, 1.75 * s, lt * 5.5 + i * 1.7, i % 3 !== 1, "rgba(24,16,22,0.9)");
      }
      ctx.restore();
      // frame: roof, floor, mullions
      ctx.fillStyle = "#1a1f2e";
      ctx.beginPath(); ctx.moveTo(bx0, top0 - 0.7 * s); ctx.lineTo(bx1, top1 - 0.7 * s); ctx.lineTo(bx1, top1 + 0.5 * s); ctx.lineTo(bx0, top0 + 0.5 * s); ctx.fill();
      ctx.beginPath(); ctx.moveTo(bx0, bot0 - 0.3 * s); ctx.lineTo(bx1, bot1 - 0.3 * s); ctx.lineTo(bx1, bot1 + 0.9 * s); ctx.lineTo(bx0, bot0 + 0.9 * s); ctx.fill();
      for (let k = 1; k < 12; k++) {
        const u = k / 12, mx = bx0 + len * u;
        ctx.fillRect(mx - 0.15 * s, top0 + (top1 - top0) * u, 0.3 * s, (bot0 + (bot1 - bot0) * u) - (top0 + (top1 - top0) * u));
      }
      // cab at the door
      ctx.fillStyle = "#151925";
      ctx.fillRect(bx1 - 1.6 * s, top1 - 0.5 * s, 2.2 * s, bot1 - top1 + 1 * s);
      // support leg with wheels
      const legX = bx0 + len * 0.66, legTop = bot0 + (bot1 - bot0) * 0.66 + 0.9 * s;
      ctx.fillStyle = "#1a1f2e";
      ctx.fillRect(legX - 0.5 * s, legTop, s, groundY - legTop - 1.2 * s);
      ctx.fillRect(legX - 2.4 * s, groundY - 1.6 * s, 4.8 * s, 0.8 * s);
      ctx.fillStyle = "#0d0f15";
      for (const wx of [-1.6, 1.6]) { ctx.beginPath(); ctx.arc(legX + wx * s, groundY - 0.6 * s, 0.6 * s, 0, 6.283); ctx.fill(); }
      ctx.globalCompositeOperation = "lighter";
      light(glow.amber, legX, legTop - 0.2 * s, 3 * s, 0.35 + 0.35 * Math.sin(t * 2));
      ctx.globalCompositeOperation = "source-over";

      // the aircraft sits in front; the bridge meets its front door from behind
      sideAircraft(noseX, groundY, s, t, { doorOpen: true });
      drawFog();
    }

    /* ---------- scene 3: jet taxiing past ---------- */
    function sceneTaxi(lt, t, dur) {
      const phone = isPhone();
      y0 = H * (phone ? 0.62 : 0.6);
      drawSky(t);
      drawDistantTraffic(t);
      drawSkyline(t);
      sceneGround(y0);

      // far runway: a thin row of lights on the horizon
      ctx.globalCompositeOperation = "lighter";
      for (let x = -20; x < W + 20; x += 14) light(glow.white, x, y0 + H * 0.025, 4, 0.55);
      for (let x = 10; x < W; x += 40) light(glow.amber, x, y0 + H * 0.035, 5, 0.6);
      ctx.globalCompositeOperation = "source-over";

      const s = phone ? W * 0.02 : Math.min(W * 0.0146, H * 0.024);
      const yC = H * (phone ? 0.86 : 0.83);
      const near = yC + H * 0.06, far = yC - H * 0.045;
      // taxiway surface
      const tg = ctx.createLinearGradient(0, far, 0, near);
      tg.addColorStop(0, "#151824");
      tg.addColorStop(1, "#1b1e2b");
      ctx.fillStyle = tg;
      ctx.fillRect(0, far, W, near - far);
      ctx.fillStyle = "rgba(255,198,26,0.35)";
      ctx.fillRect(0, yC - 1, W, 2);

      ctx.globalCompositeOperation = "lighter";
      for (let x = (lt * 0) % 60; x < W + 60; x += 60) light(glow.blue, x, far, 9, 0.85);
      for (let x = 30; x < W + 60; x += 34) light(glow.green, x, yC, 6, 0.6);
      ctx.globalCompositeOperation = "source-over";

      // the jet rolls from right to left
      const u = lt / dur;
      const noseX = phone ? W * 1.02 - u * W * 1.1 : W * 1.02 - u * W * 0.58;
      sideAircraft(noseX, yC, s, t, { taxiLight: true });

      // near-edge blue lights and taxiway signs (in front of the jet)
      ctx.globalCompositeOperation = "lighter";
      for (let x = 15; x < W + 90; x += 90) light(glow.blue, x, near, 16, 0.95);
      ctx.globalCompositeOperation = "source-over";
      const sign = (sx, a, b) => {
        const h = Math.max(14, 2 * s), w1 = h * 1.1, w2 = h * 1.8;
        const sy = near + h * 0.6;
        ctx.fillStyle = "#0a0b10";
        ctx.fillRect(sx - 1, sy - 1, w1 + w2 + 2, h + 2);
        ctx.fillStyle = "#16171d";
        ctx.fillRect(sx, sy, w1, h);
        ctx.fillStyle = "#ffcf33";
        ctx.fillRect(sx + w1, sy, w2, h);
        ctx.font = `800 ${h * 0.72}px system-ui, sans-serif`;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillStyle = "#ffcf33"; ctx.fillText(a, sx + w1 / 2, sy + h / 2 + 1);
        ctx.fillStyle = "#16171d"; ctx.fillText(b, sx + w1 + w2 / 2, sy + h / 2 + 1);
        ctx.fillStyle = "#0a0b10";
        ctx.fillRect(sx + h * 0.3, sy + h, 2, h * 0.5);
        ctx.fillRect(sx + w1 + w2 - h * 0.3, sy + h, 2, h * 0.5);
      };
      sign(W * (phone ? 0.08 : 0.46), "B", "A ←");
      if (!phone) sign(W * 0.82, "B", "C →");
      drawFog();
    }


    /* ---------- the real 3D aircraft ---------- */
    const toFg = () => {
      ctx = fg;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const groundPool = (x, gy, r, a) => {
      ctx.globalCompositeOperation = "lighter";
      const g = ctx.createRadialGradient(x, gy, 0, x, gy, r);
      g.addColorStop(0, `rgba(255,240,215,${a})`);
      g.addColorStop(1, "rgba(255,240,215,0)");
      ctx.save();
      ctx.translate(x, gy); ctx.scale(1, 0.16); ctx.translate(-x, -gy);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, gy, r, 0, 6.283); ctx.fill();
      ctx.restore();
      ctx.globalCompositeOperation = "source-over";
    };
    // glows on the aircraft, placed by projecting points of the 3D model
    function planeLights(k, t, o) {
      const PP = plane3d.PLANE_POINTS;
      const L = (pt, img, size, a) => {
        const [x, y, vis] = plane3d.project(PP[pt]);
        if (vis) light(img, x, y, Math.max(5, size * k), a * (o.alpha ?? 1));
      };
      ctx.globalCompositeOperation = "lighter";
      L("navLeft", glow.red, 2.2, 0.95);
      if (o.rear) L("navRight", glow.green, 2.2, 0.95);
      L("tail", glow.white, 1.6, 0.8);
      L("logo", glow.white, 5, 0.12);
      if (o.beacon) {
        const bc = (t * 1.1) % 1 < 0.12 ? 1 : 0.06;
        L("beaconTop", glow.red, 2.4, bc);
        L("beaconBottom", glow.red, 2.4, bc);
      }
      if (o.strobes) {
        const sp = t % 1;
        if (sp < 0.05 || (sp > 0.12 && sp < 0.17)) { L("strobeLeft", glow.white, 7, 1); L("strobeRight", glow.white, 7, 1); }
      }
      if (o.taxi) L("taxi", glow.white, 3, 1);
      if (o.landing) L("landing", glow.white, 8, o.landing);
      if (o.engines) { L("engineL", glow.warm, 3.2, o.engines); L("engineR", glow.warm, 3.2, o.engines); }
      ctx.globalCompositeOperation = "source-over";
    }

    function takeoffScene(ct, t) {
      camTakeoff();
      drawSky(t); drawDistantTraffic(t); drawSkyline(t); drawGround(); drawBuildings(t); drawRunwayLights(t);
      if (!plane3d) { if (allow2D) drawPlane(ct, t); toFg(); drawFog(); return; }
      // same flight path as before, sized for a real A320
      let z, alt, alpha = 1, pitchDeg = 0;
      const zStart = 34, zLift = 420, roll = 8, hold = 2.4;
      if (ct < hold) { z = zStart; alt = 0; alpha = ct / hold; }
      else if (ct < hold + roll) {
        const u = (ct - hold) / roll;
        z = zStart + (zLift - zStart) * u * u; alt = 0;
        pitchDeg = Math.max(0, (u - 0.88) / 0.12) * 7; // rotation just before lift-off
      } else {
        const u = ct - hold - roll;
        const v = (2 * (zLift - zStart)) / roll;
        z = zLift + v * u * 0.8 + 12 * u * u;
        alt = (z - zLift) * 0.3 + 4 * u * u;
        pitchDeg = 7 + Math.min(4, u * 2);
        alpha = Math.max(0, 1 - Math.max(0, ct - (CYCLE - 1.4)) / 1.4);
      }
      const onGround = alt < 0.5;
      const bank = onGround ? 0 : Math.sin(t * 0.6) * 0.025;
      // landing lights pooling on the runway ahead
      if (alt < 40) {
        ctx.globalCompositeOperation = "lighter";
        const fade = onGround ? 1 : Math.max(0, 1 - alt / 40);
        const a = P(-8, 0, z + 25), b = P(8, 0, z + 25), c = P(4, 0, z + 380), d = P(-4, 0, z + 380);
        const lg = ctx.createLinearGradient(0, a[1], 0, c[1]);
        lg.addColorStop(0, `rgba(255,240,210,${0.24 * fade * alpha})`);
        lg.addColorStop(1, "rgba(255,240,210,0)");
        ctx.fillStyle = lg;
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.fill();
        ctx.globalCompositeOperation = "source-over";
      }
      glCanvas.style.opacity = alpha;
      plane3d.takeoff({ vx, y0, f, ch, z, alt, pitchDeg, bank });
      toFg();
      planeLights(f / z, t, { rear: true, beacon: true, strobes: true, alpha, engines: onGround ? 0.35 : 0.25, landing: onGround ? 0 : Math.min(0.55, alt / 50) });
      drawFog();
    }

    // side-on aircraft for the boarding and taxi scenes
    function sideAircraft(noseX, groundY, s, t, o) {
      if (!plane3d) {
        const s2 = s * 0.63; // the old drawn jet was 60 m long, the A320 is 37.6 m
        if (allow2D) drawSidePlane(noseX, groundY - 8.5 * s2, s2, t, o);
        toFg();
        return;
      }
      if (o.taxiLight) groundPool(noseX - 7 * s, groundY, 16 * s, 0.3);
      glCanvas.style.opacity = 1;
      plane3d.side({ noseX, groundY, s, doorOpen: o.doorOpen });
      toFg();
      planeLights(s, t, { beacon: !o.doorOpen, taxi: o.taxiLight, engines: o.taxiLight ? 0.22 : 0 });
    }

    const SCENES = [
      { d: CYCLE, draw: takeoffScene },
      { d: 13, draw: sceneBoarding },
      { d: 13, draw: sceneTaxi },
    ];
    const TOTAL = SCENES.reduce((a, sc) => a + sc.d, 0);

    // plays the scenes in turn, with a short dip to black between them
    function frame(t) {
      fg.setTransform(1, 0, 0, 1, 0, 0);
      fg.clearRect(0, 0, fgCanvas.width, fgCanvas.height);
      if (plane3d) plane3d.clear();
      ctx = bg;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      let T = t % TOTAL, i = 0;
      while (T >= SCENES[i].d) { T -= SCENES[i].d; i++; }
      const sc = SCENES[i];
      sc.draw(T, t, sc.d);
      if (ctx !== fg) toFg();
      const a = 1 - Math.min(1, T / 0.9, (sc.d - T) / 0.9);
      if (a > 0) {
        ctx.globalAlpha = a;
        ctx.fillStyle = "#03050f";
        ctx.fillRect(0, 0, W, H);
      }
      ctx.globalAlpha = 1;
    }

    resize();
    const ro = new ResizeObserver(() => { resize(); if (reduce) frame(12.2); });
    ro.observe(canvas);

    // load the 3D aircraft once the page has finished loading and the browser is
    // idle, so it never competes with the first paint or with scrolling/tapping
    const load3D = () => {
      import("./planeModel")
        .then(async (mod) => {
          const r = await mod.createPlaneRenderer(glCanvas);
          if (!alive) { r.dispose(); return; }
          plane3d = { ...r, PLANE_POINTS: mod.PLANE_POINTS };
          plane3d.setSize(W, H, glRatio());
          if (reduce) frame(12.2);
        })
        .catch(() => { allow2D = true; }); // no WebGL: show the drawn jet instead
    };
    const whenIdle = () =>
      (window.requestIdleCallback ? window.requestIdleCallback(load3D, { timeout: 2500 }) : setTimeout(load3D, 300));
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
    const fallbackTimer = setTimeout(() => { allow2D = true; }, 8000);

    if (reduce) { frame(12.2); return () => { alive = false; clearTimeout(fallbackTimer); ro.disconnect(); }; }

    let raf = 0, visible = true, last = performance.now(), clock = 0, lastDraw = 0;
    const minGap = window.innerWidth < 700 ? 32 : 0; // ~30 fps on phones is plenty for these slow scenes
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    io.observe(canvas);
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (visible && document.visibilityState === "visible") {
        clock += dt;
        if (now - lastDraw >= minGap) { lastDraw = now; frame(clock); }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      alive = false;
      clearTimeout(fallbackTimer);
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      if (plane3d) plane3d.dispose();
    };
  }, []);

  return (
    <div className="ab-scene" aria-hidden="true">
      <canvas ref={bgRef} />
      <canvas ref={glRef} />
      <canvas ref={fgRef} />
    </div>
  );
}
