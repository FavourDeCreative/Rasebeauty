"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import gsap from "gsap";
import { FaCartShopping, FaWhatsapp } from "react-icons/fa6";

type Props = {
  href: string;
  label: string;
  className?: string;
};

const ROLL_TIME = 2.2; // seconds the cart takes to cross
const MESSAGE_TIME = 1.2; // seconds the WhatsApp message stays
const ROAD = "#000000";
const LINE = "#ffffff";

export default function CartButton({ href, label, className = "" }: Props) {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const cartRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const roadRef = useRef<HTMLSpanElement>(null);
  const laneRef = useRef<HTMLSpanElement>(null);
  const messageRef = useRef<HTMLSpanElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    // Reset when the user comes back with the Back button
    const reset = () => {
      tl.current?.pause(0).kill();
      tl.current = null;
    };
    window.addEventListener("pageshow", reset);

    return () => {
      window.removeEventListener("pageshow", reset);
      tl.current?.kill();
    };
  }, []);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    e.preventDefault();
    if (tl.current) return;

    const button = buttonRef.current!;
    const cart = cartRef.current!;
    const distance = button.clientWidth - cart.offsetWidth - 32;

    tl.current = gsap
      .timeline({ onComplete: () => window.location.assign(href) })
      // label out, road in
      .to(labelRef.current, { autoAlpha: 0, duration: 0.4, ease: "power1.inOut" }, 0)
      .to(roadRef.current, { autoAlpha: 1, duration: 0.4, ease: "power1.inOut" }, 0)
      // cart rolls
      .to(cart, { x: distance, duration: ROLL_TIME, ease: "power2.inOut" }, 0.2)
      .to(
        laneRef.current,
        { backgroundPositionX: "-120px", duration: ROLL_TIME, ease: "power2.inOut" },
        0.2
      )
      .to(
        cart,
        { rotate: -8, duration: ROLL_TIME / 10, repeat: 9, yoyo: true, ease: "sine.inOut" },
        0.2
      )
      // cart and road out
      .to([cart, roadRef.current], { autoAlpha: 0, duration: 0.35, ease: "power2.inOut" })
      // message in
      .fromTo(
        messageRef.current,
        { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }
      )
      .to({}, { duration: MESSAGE_TIME });
  };

  return (
    <a
      ref={buttonRef}
      href={href}
      onClick={handleClick}
      className={`relative flex items-center justify-center btn2 overflow-hidden px-12 py-3 ${className}`}
    >
      {/* Road: hidden until clicked */}
      <span
        ref={roadRef}
        aria-hidden="true"
        className="invisible absolute inset-x-0 bottom-0 flex h-3 items-center opacity-0"
        style={{ backgroundColor: ROAD }}
      >
        <span
          ref={laneRef}
          className="h-0.5 w-full"
          style={{
            backgroundImage: `linear-gradient(90deg, ${LINE} 50%, transparent 50%)`,
            backgroundSize: "20px 2px",
          }}
        />
      </span>

      <span ref={cartRef} className="absolute inset-y-0 left-4 flex items-center cart">
        <FaCartShopping size={18} />
      </span>

      <span ref={labelRef}>{label}</span>

      <span
        ref={messageRef}
        className="invisible absolute inset-0 flex items-center justify-center gap-2 whitespace-nowrap opacity-0 whatsapp"
      >
        <FaWhatsapp size={20} />
        <span className="txt">Ordering on WhatsApp</span>
      </span>
    </a>
  );
}