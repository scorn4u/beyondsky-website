"use client";

import { useEffect, useRef } from "react";
import {
import PauseOffscreen from "@/components/PauseOffscreen";
  Cloud, Cone, Globe, Plane, PlaneWindow, Sparkle, Suitcase, Taxi,
} from "@/components/hero/AviationObjects";

/*
 * Animated mock of the Beyond Sky channel page (dark video-site theme). The page
 * scrolls by itself, the cursor taps Subscribe, and the video grid uses
 * toy-like 3D thumbnails made from the same objects as the home page hero.
 * Titles are the channel's real videos.
 */
const VIDEOS = [
  {
    title: "Why Airlines Are REJECTING Boeing’s Brand-New 777X",
    bg: ["#3d7bff", "#1b3fa8"], label: "REJECTED?", tone: "red",
    objs: [
      { C: Plane, x: 54, y: 56, s: 50, r: -24, p: { tail: "#2f6bed", stripe: "#ffc61a" } },
      { C: Cone, x: 14, y: 76, s: 11, r: -8 },
      { C: Cone, x: 24, y: 82, s: 9, r: 10 },
    ],
  },
  {
    title: "Why Supersonic Travel Might Finally Return After 20 Years",
    bg: ["#24307a", "#0d1440"], label: "IT’S BACK?", tone: "yellow",
    objs: [
      { C: Cloud, x: 20, y: 78, s: 30 },
      { C: Plane, x: 56, y: 46, s: 54, r: -58, p: { tail: "#ef5a2f", stripe: "#ffffff" } },
      { C: Sparkle, x: 18, y: 26, s: 8 },
      { C: Sparkle, x: 86, y: 74, s: 6, p: { color: "#ffffff" } },
    ],
  },
  {
    title: "How One-Day Shipping Actually Works",
    bg: ["#ff9a4a", "#e2522f"], label: "IN 24 HOURS", tone: "dark",
    objs: [
      { C: Suitcase, x: 30, y: 60, s: 30, r: -10, p: { color: "#d9a066", dark: "#9c6431" } },
      { C: Suitcase, x: 18, y: 74, s: 18, r: 12, p: { color: "#e8b77f", dark: "#a8713c" } },
      { C: Plane, x: 70, y: 40, s: 36, r: -34, p: { tail: "#1d2b53", stripe: "#ffc61a" } },
    ],
  },
  {
    title: "Why London’s Broken Airport Is IMPOSSIBLE to Fix",
    bg: ["#8a62f0", "#3e2399"], label: "IMPOSSIBLE?", tone: "red",
    objs: [
      { C: Taxi, x: 24, y: 64, s: 17, r: -16 },
      { C: Cone, x: 44, y: 74, s: 10, r: -6 },
      { C: Cone, x: 55, y: 70, s: 9, r: 8 },
      { C: PlaneWindow, x: 76, y: 48, s: 24, r: -6 },
    ],
  },
  {
    title: "The Rise, Fall and Possible Return of the Antonov An-225",
    bg: ["#22d1bd", "#0b7f74"], label: "THE GIANT", tone: "yellow",
    objs: [
      { C: Cloud, x: 82, y: 80, s: 24 },
      { C: Plane, x: 50, y: 54, s: 66, r: -90, p: { tail: "#ffc61a", stripe: "#2f6bed" } },
    ],
  },
  {
    title: "Why Flying in America Is Getting More DANGEROUS",
    bg: ["#ff5a5a", "#9f1d2a"], label: "DANGEROUS?", tone: "dark",
    objs: [
      { C: Plane, x: 44, y: 48, s: 44, r: 38, p: { tail: "#1d2b53", stripe: "#ff6b4a" } },
      { C: Cone, x: 76, y: 72, s: 14, r: 6 },
      { C: Sparkle, x: 82, y: 26, s: 7 },
    ],
  },
  {
    title: "Why Cargo Airlines Are Obsessed With Alaska",
    bg: ["#7fd6ff", "#2a7fd6"], label: "WHY ALASKA?", tone: "red",
    objs: [
      { C: Globe, x: 34, y: 58, s: 38 },
      { C: Plane, x: 72, y: 36, s: 32, r: -36, p: { tail: "#ef5a2f", stripe: "#ffc61a" } },
      { C: Cloud, x: 82, y: 76, s: 22 },
    ],
  },
  {
    title: "Why Etihad Is a FAILURE, While Emirates Is a Success",
    bg: ["#3a2f52", "#120e1c"], label: "FAILURE vs SUCCESS", tone: "yellow",
    objs: [
      { C: Plane, x: 30, y: 56, s: 36, r: -40, p: { tail: "#c9a14a", stripe: "#8a6d2e" } },
      { C: Plane, x: 70, y: 56, s: 36, r: 40, p: { tail: "#d71a21", stripe: "#1f8f4e" } },
      { C: Sparkle, x: 50, y: 30, s: 7 },
    ],
  },
];

function Thumb({ v, i }) {
  return (
    <div className="ytm-thumb" style={{ "--a": v.bg[0], "--b": v.bg[1] }}>
      {v.objs.map((o, k) => {
        const Obj = o.C;
        return (
          <div
            key={k}
            className="ytm-thumb__obj"
            style={{ left: `${o.x}%`, top: `${o.y}%`, width: `${o.s}%`, "--r": `${o.r || 0}deg` }}
          >
            <Obj u={`ytm${i}o${k}`} {...(o.p || {})} />
          </div>
        );
      })}
      <span className={`ytm-thumb__label ytm-thumb__label--${v.tone}`}>{v.label}</span>
    </div>
  );
}

export default function ChannelMock() {
  const rootRef = useRef(null);
  const viewRef = useRef(null);
  const contentRef = useRef(null);

  // how far the page scrolls: to the bottom of the video grid
  useEffect(() => {
    const root = rootRef.current, view = viewRef.current, content = contentRef.current;
    if (!root || !view || !content) return undefined;
    let last = -1;
    const set = () => {
      const d = Math.max(0, Math.round(content.scrollHeight - view.clientHeight));
      if (d === last) return;
      last = d;
      content.style.setProperty("--scroll", `${d}px`);
      // (re)start the animations once the distance is known, all in sync
      root.classList.remove("is-ready");
      void root.offsetWidth;
      root.classList.add("is-ready");
    };
    set();
    const ro = new ResizeObserver(set);
    ro.observe(view);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="ytm" ref={rootRef} role="img" aria-label="The Beyond Sky channel page scrolling through recent videos">
      <PauseOffscreen />
      <div className="ytm__bar" aria-hidden="true">
        <span className="ytm__burger"><i /><i /><i /></span>
        <span className="ytm__search">Search</span>
        <span className="ytm__me" />
      </div>

      <div className="ytm__view" ref={viewRef} aria-hidden="true">
        <div className="ytm__content" ref={contentRef}>
          <div className="ytm__banner">
            <span className="ytm__stars" />
            <svg className="ytm__banner-plane" viewBox="0 0 100 40">
              <path d="M4 20 Q4 14 12 14 H80 Q96 14 98 20 Q96 26 80 26 H12 Q4 26 4 20Z" fill="#ffffff" />
              <path d="M44 14 L58 2 H64 L56 14Z M44 26 L58 38 H64 L56 26Z" fill="#e7ebf3" />
              <path d="M8 14 L4 4 H10 L18 14Z" fill="#ffc61a" />
            </svg>
            <span className="ytm__banner-text">Stories from the skies.</span>
          </div>

          <div className="ytm__channel">
            <span className="ytm__avatar">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/company_logo-white.webp" alt="" width="145" height="96" loading="lazy" decoding="async" />
            </span>
            <div className="ytm__meta">
              <strong>Beyond Sky</strong>
              <span>@BeyondSky-m5e</span>
              <span className="ytm__desc">Aviation stories with animation that make complex topics easy to enjoy.</span>
            </div>
            <span className="ytm__sub">
              <span className="ytm__sub-a">Subscribe</span>
              <span className="ytm__sub-b">🔔 Subscribed</span>
            </span>
          </div>

          <div className="ytm__tabs">
            <span>Home</span>
            <span className="is-active">Videos</span>
            <span>Shorts</span>
            <span>Playlists</span>
          </div>

          <div className="ytm__grid">
            {VIDEOS.map((v, i) => (
              <div key={v.title} className="ytm-card">
                <Thumb v={v} i={i} />
                <div className="ytm-card__text">
                  <span className="ytm-card__avatar" />
                  <div>
                    <p className="ytm-card__title">{v.title}</p>
                    <p className="ytm-card__by">Beyond Sky</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <svg className="ytm__cursor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 3 L19 12 L12 13.5 L9 20 Z" fill="#ffffff" stroke="#0b0b0f" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
