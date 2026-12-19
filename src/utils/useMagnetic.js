import { useEffect } from "react";
import gsap from "gsap";

/**
 * Applies pointer-follow magnetism to a button/link and optional inner label.
 * Skips on coarse pointers ((hover: none)) and prefers-reduced-motion: reduce.
 */
export function useMagnetic(buttonRef, labelRef, maxOffset = 8) {
  useEffect(() => {
    const el = buttonRef.current;
    if (!el) return undefined;

    const coarse = window.matchMedia("(hover: none)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (coarse || reduced) return undefined;

    const label = labelRef?.current || null;
    const pos = { x: 0, y: 0 };

    const apply = () => {
      el.style.translate = `${pos.x.toFixed(2)}px ${pos.y.toFixed(2)}px`;
      if (label) {
        label.style.translate = `${(pos.x * 0.45).toFixed(2)}px ${(pos.y * 0.45).toFixed(2)}px`;
      }
    };

    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      const targetX = Math.max(-maxOffset, Math.min(maxOffset, relX * maxOffset));
      const targetY = Math.max(-maxOffset, Math.min(maxOffset, relY * maxOffset));

      gsap.to(pos, {
        x: targetX,
        y: targetY,
        duration: 0.2,
        ease: "power2.out",
        overwrite: "auto",
        onUpdate: apply,
      });
    };

    const onLeave = () => {
      gsap.to(pos, {
        x: 0,
        y: 0,
        duration: 0.26,
        ease: "power2.out",
        overwrite: "auto",
        onUpdate: apply,
        onComplete: () => {
          el.style.translate = "";
          if (label) label.style.translate = "";
        },
      });
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);

    return () => {
      gsap.killTweensOf(pos);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.style.translate = "";
      if (label) label.style.translate = "";
    };
  }, [buttonRef, labelRef, maxOffset]);
}
