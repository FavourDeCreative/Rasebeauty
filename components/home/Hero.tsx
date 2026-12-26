"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import PerfumeScene from "./PerfumeScene";
import { perfumes } from "@/data/perfumes";

export default function Hero() {
  const signature = perfumes[0];
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia(sectionRef);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-word]", {
          yPercent: 110,
          duration: 0.9,
          stagger: 0.12,
        })
        .from("[data-notes]", { y: 20, autoAlpha: 0, duration: 0.6 }, "-=0.4")
        .from(
          "[data-button]",
          {
            y: 20,
            autoAlpha: 0,
            duration: 0.5,
            stagger: 0.12,
            clearProps: "all",
          },
          "-=0.3"
        )
        .from("[data-scene]", { scale: 0.85, autoAlpha: 0, duration: 1.2 }, 0.2);
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className="px-6 py-8">
      <div className="mx-auto grid max-w-6xl items-center gap-6 md:grid-cols-2">
        <div className="space-y-4 text-center md:text-left">
          {/* <p className="text-sm uppercase tracking-[0.3em]">Signature Scent</p> */}
          <h1 className="text-4xl font-light color1 md:text-6xl">
            {signature.name.split(" ").map((word, i) => (
              <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-1 align-bottom">
                <span data-word className="inline-block">
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p data-notes className="color2">
            {signature.notes}
          </p>

          <div className="flex flex-wrap justify-center gap-3 md:justify-start">
            <Link data-button href="/shop" className="rounded-full border px-8 py-3 bgg">
              Collections
            </Link>
            <Link data-button href="/contact" className="rounded-full border px-8 py-3 bgc">
              Contact Us
            </Link>
          </div>
        </div>

        <div data-scene className="min-w-0">
          <PerfumeScene />
        </div>
      </div>
    </section>
  );
}