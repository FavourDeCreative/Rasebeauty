"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { navLinks, socials } from "@/data/links";

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {}, footer);

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      ctx.add(() => {
        gsap.from("[data-footer]", {
          y: 24,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power2.out",
        });
      });
    });
    observer.observe(footer);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  return (
        <footer ref={footerRef} className="border-t px-6 pb-24 pt-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 text-center">
        <Link data-footer href="/" aria-label="RaseBeauty home">
          <Image
            src="/images/rase.png"
            alt="RaseBeauty"
            width={240}
            height={128}
            className="h-20 w-auto object-contain"
          />
        </Link>

        <nav
          data-footer
          className="flex flex-wrap justify-center gap-6 text-sm uppercase tracking-widest"
        >
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div data-footer className="flex gap-6">
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
            >
              <Icon size={22} />
            </a>
          ))}
        </div>

        <div
          data-footer
          className="flex w-full flex-col items-center gap-3 border-t pt-6 text-sm md:flex-row md:justify-between"
        >
          <p>© {year} RaseBeauty. All rights reserved.</p>
          <Link href="/privacy-policy">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}