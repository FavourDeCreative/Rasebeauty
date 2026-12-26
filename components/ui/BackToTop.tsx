"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { FaArrowUp } from "react-icons/fa6";

export default function BackToTop() {
  const [show, setShow] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 400);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    gsap.to(buttonRef.current, {
      autoAlpha: show ? 1 : 0,
      y: show ? 0 : 20,
      duration: 0.4,
      ease: "power2.out",
      overwrite: "auto",
    });
  }, [show]);

  const scrollToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className="invisible fixed bottom-6 right-6 z-30 flex h-12 w-12 items-center justify-center rounded-full border opacity-0 backdrop-blur-md"
    >
      <FaArrowUp size={18} />
    </button>
  );
}