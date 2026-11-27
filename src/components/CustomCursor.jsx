import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./CustomCursor.css";

export default function CustomCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const cursor = cursorRef.current;

    const moveX = gsap.quickTo(cursor, "x", {
      duration: 0.35,
      ease: "power3.out",
    });

    const moveY = gsap.quickTo(cursor, "y", {
      duration: 0.35,
      ease: "power3.out",
    });

    const moveCursor = (e) => {
      moveX(e.clientX);
      moveY(e.clientY);

      cursor.style.opacity = "1";

      const interactive = e.target.closest?.(
        "a, button, [data-cursor]"
      );

      cursor.classList.toggle(
        "cursor-active",
        Boolean(interactive)
      );
    };

    const hideCursor = () => {
      cursor.style.opacity = "0";
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", hideCursor);
    window.addEventListener("blur", hideCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", hideCursor);
      window.removeEventListener("blur", hideCursor);

      gsap.killTweensOf(cursor);
    };
  }, []);

  return (
    <div
      className="custom-cursor"
      ref={cursorRef}
      aria-hidden="true"
    >
      <div className="cursor-ring"></div>
    </div>
  );
}