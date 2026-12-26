"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa6";
import { HiBars3, HiXMark } from "react-icons/hi2";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/rasebeauty_scents/", Icon: FaInstagram },
  { label: "TikTok", href: "https://tiktok.com/", Icon: FaTiktok },
  { label: "WhatsApp", href: "https://api.whatsapp.com/send/?phone=2347035094342&text&type=phone_number&app_absent=0&wame_ctl=1&s=t", Icon: FaWhatsapp },
];

function SocialLinks() {
  return (
    <>
      {socials.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          data-nav
        >
          <Icon size={20} />
        </a>
      ))}
    </>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
    const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const handleScroll = () => setHidden(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headerRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const asideRef = useRef<HTMLElement>(null);
  const menuTl = useRef<gsap.core.Timeline | null>(null);

  // Page load animation and sidebar timeline
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const header = gsap.utils.selector(headerRef);
      const aside = gsap.utils.selector(asideRef);

      if (!reduce) {
        gsap.from(header("[data-nav]"), {
          y: -20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
        });
      }

      gsap.set(asideRef.current, { xPercent: 100, autoAlpha: 0 });

      menuTl.current = gsap
        .timeline({ paused: true })
        .to(overlayRef.current, { autoAlpha: 1, duration: 0.3 }, 0)
        .to(
          asideRef.current,
          { xPercent: 0, autoAlpha: 1, duration: 0.45, ease: "power3.out" },
          0
        )
        .from(
          aside("[data-item]"),
          { x: 30, opacity: 0, duration: 0.3, stagger: 0.07 },
          0.15
        );

      if (reduce) menuTl.current.timeScale(100);
    });

    // Close the sidebar if the screen grows to desktop size
    const desktop = window.matchMedia("(min-width: 1024px)");
    const handleDesktop = () => desktop.matches && setOpen(false);
    desktop.addEventListener("change", handleDesktop);

    return () => {
      desktop.removeEventListener("change", handleDesktop);
      ctx.revert();
    };
  }, []);

  // Open and close
  useEffect(() => {
    if (!open) {
      menuTl.current?.reverse();
      return;
    }

    menuTl.current?.play();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <>
      <header
        ref={headerRef}
        className={`sticky top-0 z-40 backdrop-blur-md transition-transform duration-300 focus-within:translate-y-0 ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="relative mx-auto flex h-24 max-w-7xl items-center justify-between px-4 lg:h-28 lg:px-6">
          {/* Left: nav links (desktop) */}
          <nav className="hidden gap-6 text-sm uppercase tracking-widest lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                data-nav
                className={`border-b pb-1 color1 ${
                  pathname === link.href ? "border-current" : "border-transparent"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Logo: left on mobile, center on desktop */}
          <div className="absolute left-4 top-1/2 -translate-y-1/2 transition-all duration-700 ease-in-out motion-reduce:transition-none lg:left-1/2 lg:-translate-x-1/2">
            <Link href="/" aria-label="RaseBeauty home" data-nav className="block">
              <Image
                src="/images/rase.png"
                alt="RaseBeauty"
                width={240}
                height={128}
                priority
                className="h-20 w-auto object-contain lg:h-24"
              />
            </Link>
          </div>

          {/* Right: social icons (desktop) */}
          <div className="hidden gap-5 color1 lg:flex">
            <SocialLinks />
          </div>

          {/* Right: menu button (mobile) */}
          <button
            type="button"
            className="ml-auto lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <HiBars3 size={26} />
          </button>
        </div>
      </header>

      {/* Overlay */}
      <div
        ref={overlayRef}
        onClick={() => setOpen(false)}
        className="invisible fixed inset-0 z-40 opacity-0 backdrop-blur-sm lg:hidden"
      />

      {/* Mobile sidebar */}
      <aside
        ref={asideRef}
        inert={!open}
        className="invisible fixed inset-y-0 right-0 z-50 flex w-72 max-w-[80%] flex-col border-l p-6 backdrop-blur-xl lg:hidden"
      >
        <button
          type="button"
          className="self-end"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
        >
          <HiXMark size={26} />
        </button>

        <nav className="mt-8 flex flex-col gap-6 uppercase tracking-widest">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-item
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div data-item className="mt-auto flex gap-6 border-t pt-6">
          <SocialLinks />
        </div>
      </aside>
    </>
  );
}