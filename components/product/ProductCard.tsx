"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Product } from "@/data";
import CartButton from "@/components/ui/CartButton";

gsap.registerPlugin(ScrollTrigger);

export default function ProductCard({ product }: { product: Product }) {
  const cardRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  const price = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(product.price);

  const message = encodeURIComponent(
    `Hello, I want to order ${product.name} (${product.size})`
  );

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const mm = gsap.matchMedia(cardRef);

    // Writeup reveals on scroll
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-reveal]", {
        y: 24,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: { trigger: card, start: "top 80%", once: true },
      });
    });

    // Hover lift and zoom, only on devices with a mouse
    mm.add("(hover: hover) and (prefers-reduced-motion: no-preference)", () => {
      const animate = (y: number, scale: number) => {
        gsap.to(card, { y, duration: 0.5, ease: "power2.out", overwrite: "auto" });
        gsap.to(imageRef.current, {
          scale,
          duration: 0.8,
          ease: "power2.out",
          overwrite: "auto",
        });
      };
      const enter = () => animate(-8, 1.08);
      const leave = () => animate(0, 1);

      card.addEventListener("pointerenter", enter);
      card.addEventListener("pointerleave", leave);

      return () => {
        card.removeEventListener("pointerenter", enter);
        card.removeEventListener("pointerleave", leave);
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <article ref={cardRef} className="flex flex-col overflow-hidden rounded-2xl border">
      {/* Image: flush with the card edges */}
      <div className="relative aspect-[5/7] w-full overflow-hidden">
        <div ref={imageRef} className="absolute inset-0">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover bord"
          />
        </div>
      </div>

      {/* Writeup */}
      <div className="flex flex-1 flex-col gap-2 p-3">
        <div data-reveal className="flex items-start justify-between gap-2">
          <h3 className="text-lg leading-tight">{product.name}</h3>
          <p className="font-semibold">{price}</p>
        </div>
        <p data-reveal className="text-sm">
          {product.notes} · {product.size}
        </p>
        <div data-reveal className="mt-auto flex flex-col">
          <CartButton
            href={`https://wa.me/2340000000000?text=${message}`}
            label="Order now"
            className="rounded-full border text-sm"
          />
        </div>
      </div>
    </article>
  );
}