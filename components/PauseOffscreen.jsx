"use client";

import { useEffect, useRef } from "react";

// Drop inside an animated section: while that section is off screen it gets
// the class "is-offscreen", which pauses all of its CSS animations (see
// globals.css), so the browser only animates what you can actually see.
export default function PauseOffscreen() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current && ref.current.parentElement;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(
      ([e]) => el.classList.toggle("is-offscreen", !e.isIntersecting),
      { rootMargin: "120px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <span ref={ref} hidden aria-hidden="true" />;
}
