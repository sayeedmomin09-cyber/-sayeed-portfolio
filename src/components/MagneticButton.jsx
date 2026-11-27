import { useRef, useEffect } from "react";
import gsap from "gsap";
import "./MagneticButton.css";

export default function MagneticButton({
  children,
  href = "#contact",
  className = "",
}) {
  const buttonRef = useRef(null);

  useEffect(() => {
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const button = buttonRef.current;

    const moveButton = (e) => {
      const rect = button.getBoundingClientRect();

      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(button, {
        x: x * 0.35,
        y: y * 0.35,
        duration: 0.4,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    const resetButton = () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: "elastic.out(1, 0.4)",
        overwrite: "auto",
      });
    };

    button.addEventListener("mousemove", moveButton);
    button.addEventListener("mouseleave", resetButton);

    return () => {
      button.removeEventListener("mousemove", moveButton);
      button.removeEventListener("mouseleave", resetButton);
      gsap.killTweensOf(button);
    };
  }, []);

  return (
    <a
      ref={buttonRef}
      href={href}
      className={`magnetic-button ${className}`}
    >
      {children}
    </a>
  );
}