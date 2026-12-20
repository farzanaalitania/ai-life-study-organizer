import React, { useEffect, useRef } from "react";

export default function CursorFollower() {
  const dotRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let glowX = x;
    let glowY = y;
    let visible = false;

    const onMove = (event) => {
      x = event.clientX;
      y = event.clientY;
      if (!visible) {
        visible = true;
        dotRef.current?.classList.add("is-visible");
        glowRef.current?.classList.add("is-visible");
      }
      if (!frame) frame = window.requestAnimationFrame(animate);
    };

    const animate = () => {
      frame = 0;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
      glowX += (x - glowX) * 0.16;
      glowY += (y - glowY) * 0.16;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;
      }
      if (Math.abs(x - glowX) > 0.2 || Math.abs(y - glowY) > 0.2) {
        frame = window.requestAnimationFrame(animate);
      }
    };

    const onPointerOver = (event) => {
      const target = event.target?.closest?.("a, button, [role='button'], input, select, textarea, label");
      dotRef.current?.classList.toggle("is-hovering", Boolean(target));
      glowRef.current?.classList.toggle("is-hovering", Boolean(target));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onPointerOver, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onPointerOver);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div ref={glowRef} className="lifesync-cursor-glow" aria-hidden="true" />
      <div ref={dotRef} className="lifesync-cursor-dot" aria-hidden="true" />
    </>
  );
}
