"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  BoardingPass, Camera, Cloud, Coffee, Cone, Globe, Headphones, LuggageTag,
  MealTray, NeckPillow, Passport, Plane, PlaneWindow, RouteMap, Suitcase,
  Sparkle, Sunglasses, Taxi,
} from "@/components/hero/AviationObjects";

/*
 * Animated hero background: a top-down "desk" of aviation objects on a bold
 * colour. Every few seconds a new colour wipes across from one corner and the
 * next scene's objects pop in. Three scenes: departure, in flight, arrival.
 *
 * Item fields: x/y = desktop position (%), s = desktop width (vw), r = rotation,
 * mx/my/ms = the same for phones (ms: 0 hides it on phones), fly = crosses the
 * screen like a plane in flight.
 */
const SCENES = [
  {
    name: "departure",
    bg: "#2f6bed",
    origin: ["88%", "82%"],
    items: [
      { C: Suitcase, x: 71, y: 32, s: 12, r: -12, mx: 74, my: 74, ms: 27 },
      { C: Passport, x: 89, y: 63, s: 8.5, r: 14, mx: 92, my: 90, ms: 18 },
      { C: BoardingPass, x: 62, y: 74, s: 14, r: -8, mx: 30, my: 92, ms: 36 },
      { C: Coffee, x: 91, y: 25, s: 6.5, r: 0, mx: 90, my: 60, ms: 15 },
      { C: Headphones, x: 79, y: 88, s: 9, r: 20, mx: 18, my: 72, ms: 21 },
      { C: Sunglasses, x: 55, y: 18, s: 8.5, r: -10, mx: 52, my: 98, ms: 0 },
      { C: Plane, p: { tail: "#ff6b4a" }, x: 33, y: 90, s: 8, r: 38, mx: 47, my: 66, ms: 15 },
      { C: LuggageTag, x: 9, y: 16, s: 4.5, r: -20, mx: 0, my: 0, ms: 0 },
    ],
  },
  {
    name: "in-flight",
    bg: "#ef5a2f",
    origin: ["84%", "16%"],
    items: [
      { C: Cloud, x: 63, y: 22, s: 14, r: 0, mx: 24, my: 66, ms: 30 },
      { C: Cloud, x: 89, y: 47, s: 10, r: 0, mx: 86, my: 95, ms: 26 },
      { C: Cloud, x: 14, y: 88, s: 11, r: 0, mx: 0, my: 0, ms: 0 },
      { C: Globe, x: 80, y: 79, s: 11, r: 0, mx: 76, my: 74, ms: 26 },
      { C: NeckPillow, x: 92, y: 22, s: 8, r: 20, mx: 14, my: 90, ms: 20 },
      { C: MealTray, x: 57, y: 86, s: 12, r: 8, mx: 48, my: 92, ms: 28 },
      { C: PlaneWindow, x: 72, y: 50, s: 6.5, r: -6, mx: 93, my: 62, ms: 13 },
      { C: Plane, p: { tail: "#2f6bed" }, fly: true, x: 50, y: 50, s: 19, r: -52, mx: 50, my: 50, ms: 40 },
    ],
  },
  {
    name: "arrival",
    bg: "#6d44dd",
    origin: ["14%", "88%"],
    items: [
      { C: Taxi, x: 67, y: 29, s: 6, r: -20, mx: 82, my: 70, ms: 13 },
      { C: Cone, x: 86, y: 31, s: 4.8, r: 10, mx: 60, my: 66, ms: 10 },
      { C: Cone, x: 57, y: 57, s: 4.2, r: -6, mx: 0, my: 0, ms: 0 },
      { C: RouteMap, x: 82, y: 71, s: 14, r: -6, mx: 30, my: 80, ms: 34 },
      { C: Camera, x: 61, y: 87, s: 9, r: 12, mx: 78, my: 92, ms: 22 },
      { C: Plane, p: { tail: "#ffc61a", stripe: "#ff6b4a" }, x: 47, y: 91, s: 8.5, r: -140, mx: 12, my: 66, ms: 16 },
      { C: BoardingPass, p: { accent: "#ffc61a" }, x: 90, y: 21, s: 10, r: 10, mx: 0, my: 0, ms: 0 },
      { C: Sparkle, x: 77, y: 19, s: 2.4, r: 0, mx: 92, my: 60, ms: 6 },
      { C: Sparkle, p: { color: "#ffffff" }, x: 95, y: 50, s: 1.8, r: 0, mx: 50, my: 96, ms: 5 },
      { C: Sparkle, x: 52, y: 38, s: 1.6, r: 0, mx: 0, my: 0, ms: 0 },
    ],
  },
];

const SCENE_MS = 5200; // how long each scene stays
const WIPE_MS = 1000; // colour wipe duration

function Layer({ scene, mode }) {
  const uid = useId().replace(/:/g, "");
  return (
    <div
      className={`hero-scene__layer is-${mode}`}
      style={{ "--bg": scene.bg, "--ox": scene.origin[0], "--oy": scene.origin[1] }}
    >
      {scene.items.map((it, i) => {
        const Obj = it.C;
        return (
          <div
            key={i}
            className={`hero-obj${it.fly ? " hero-obj--fly" : ""}`}
            data-hide-mobile={it.ms === 0 ? "" : undefined}
            style={{
              "--x": `${it.x}%`, "--y": `${it.y}%`, "--s": it.s, "--r": `${it.r}deg`,
              "--mx": `${it.mx}%`, "--my": `${it.my}%`, "--ms": it.ms,
              "--d": `${(mode === "wipe" ? 0.35 : 0.1) + i * 0.07}s`,
              "--fd": `${3.6 + (i % 4) * 0.7}s`,
            }}
          >
            <div className="hero-obj__pop">
              <div className="hero-obj__float">
                <Obj u={`${uid}o${i}`} {...(it.p || {})} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function HeroScene() {
  const rootRef = useRef(null);
  const [state, setState] = useState({ cur: 0, prev: null, n: 0 });

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;

    let visible = true;
    let timer = 0;
    let clearPrev = 0;

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.05 });
    if (rootRef.current) io.observe(rootRef.current);

    const tick = () => {
      // pause while the hero is off screen or the tab is hidden
      if (visible && document.visibilityState === "visible") {
        setState((s) => ({ cur: (s.cur + 1) % SCENES.length, prev: s.cur, n: s.n + 1 }));
        clearTimeout(clearPrev);
        clearPrev = setTimeout(() => setState((s) => ({ ...s, prev: null })), WIPE_MS + 150);
      }
      timer = setTimeout(tick, SCENE_MS);
    };
    timer = setTimeout(tick, SCENE_MS);

    return () => {
      clearTimeout(timer);
      clearTimeout(clearPrev);
      io.disconnect();
    };
  }, []);

  return (
    <div className="hero-scene" ref={rootRef} aria-hidden="true">
      {state.prev !== null && <Layer key={`p${state.n}`} scene={SCENES[state.prev]} mode="still" />}
      <Layer key={`c${state.n}`} scene={SCENES[state.cur]} mode={state.n === 0 ? "first" : "wipe"} />
    </div>
  );
}
