import { useRef, useState } from "react";
import { ArrowDownRight, Globe } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Navbar from "../components/Navbar";
import "./Home.css";

gsap.registerPlugin(useGSAP);

export default function Home() {
  const heroRef = useRef(null);
  const portraitRef = useRef(null);

  const [photoError, setPhotoError] = useState(false);

  useGSAP(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const hero = heroRef.current;
    const portrait = portraitRef.current;

    const timeline = gsap.timeline({
      delay: 2.8,
    });

    timeline
      .from(".hero-image", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      })
      .from(".hero-role", {
        y: 40,
        opacity: 0,
        duration: 0.8,
      }, "-=0.7")
      .from(".location-badge", {
        x: -100,
        opacity: 0,
        duration: 0.8,
      }, "-=0.6")
      .from(".name-marquee", {
        y: 100,
        opacity: 0,
        duration: 1,
      }, "-=0.6");

    gsap.to(".marquee-track", {
      xPercent: -50,
      duration: 20,
      repeat: -1,
      ease: "none",
    });

    if (!window.matchMedia("(pointer: fine)").matches) return;

    const movePortrait = (e) => {
      const rect = hero.getBoundingClientRect();

      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to(portrait, {
        rotationY: x * 25,
        rotationX: -y * 15,
        x: x * 30,
        y: y * 15,
        duration: 0.8,
        ease: "power3.out",
        transformPerspective: 1200,
        overwrite: "auto",
      });
    };

    const resetPortrait = () => {
      gsap.to(portrait, {
        rotationY: 0,
        rotationX: 0,
        x: 0,
        y: 0,
        duration: 1,
        overwrite: "auto",
      });
    };

    hero.addEventListener("mousemove", movePortrait);
    hero.addEventListener("mouseleave", resetPortrait);

    return () => {
      hero.removeEventListener("mousemove", movePortrait);
      hero.removeEventListener("mouseleave", resetPortrait);

      gsap.killTweensOf(portrait);
    };
  }, { scope: heroRef });

  return (
    <section id="home" className="hero" ref={heroRef}>
      <Navbar />

      <div className="hero-image">
        <div className="portrait-motion" ref={portraitRef}>
          {!photoError ? (
            <img
              src="/images/profile.png"
              alt="Sayeed Momin"
              onError={() => setPhotoError(true)}
            />
          ) : (
            <div className="image-placeholder">
              <h2>SM</h2>
              <p>Profile photograph</p>
            </div>
          )}
        </div>
      </div>

      <div className="location-badge">
        <div className="location-text">
          Located
          <br />
          in
          <br />
          Goa, India
        </div>

        <div className="globe-container">
          <Globe size={42} strokeWidth={1.2} />
        </div>
      </div>

      <div className="hero-role">
        <ArrowDownRight size={32} strokeWidth={1.5} />

        <h2>
          Full Stack Developer
          <br />
          & Vibe Coder
        </h2>

        <div className="availability">
          <span className="status-dot"></span>
          Available for work
        </div>
      </div>

      <div className="name-marquee">
        <h1 className="sr-only">Sayeed Momin</h1>

        <div className="marquee-track" aria-hidden="true">
          <span>Sayeed Momin —&nbsp;</span>
          <span>Sayeed Momin —&nbsp;</span>
        </div>
      </div>

      <div className="hero-caption">
        DESIGN. DEVELOP. DELIVER.
      </div>
    </section>
  );
}