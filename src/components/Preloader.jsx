import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import "./Preloader.css";

const greetings = [
  "Hello",
  "Salam",
  "Namaste",
  "Bonjour",
  "Hola",
  "Ciao",
  "Welcome",
];

export default function Preloader() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const loaderRef = useRef(null);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(false);
      return;
    }

    const interval = setInterval(() => {
      setIndex((previous) =>
        Math.min(previous + 1, greetings.length - 1)
      );
    }, 280);

    let tween;

    const timeout = setTimeout(() => {
      clearInterval(interval);

      tween = gsap.to(loaderRef.current, {
        yPercent: -110,
        borderRadius: "0 0 50% 50%",
        duration: 1.1,
        ease: "power4.inOut",
        onComplete: () => setVisible(false),
      });
    }, 2200);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
      tween?.kill();
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="preloader" ref={loaderRef} aria-hidden="true">
      <div className="preloader-greeting">
        <span className="preloader-dot"></span>
        <h1>{greetings[index]}</h1>
      </div>

      <div className="preloader-bottom">
        SAYEED MOMIN — PORTFOLIO
      </div>
    </div>
  );
}