"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ProductCard from "./ProductCard";
import { categories, products, type Category } from "@/data";

const tabs = ["All", ...categories] as const;

export default function ProductGrid() {
  const [active, setActive] = useState<"All" | Category>("All");
  const gridRef = useRef<HTMLDivElement>(null);

  const items =
    active === "All" ? products : products.filter((p) => p.category === active);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("article", {
        y: 30,
        autoAlpha: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "all",
      });
    }, gridRef);

    return () => ctx.revert();
  }, [active]);

  return (
    <section id="collections" className="mx-auto max-w-7xl px-6 py-16">
      <h2 className="mb-8 text-center text-3xl font-light">Our Scents</h2>

      <div className="mb-10 flex flex-wrap justify-center gap-3">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActive(tab)}
            aria-pressed={active === tab}
            className={`rounded-full border px-5 py-2 text-sm ${
              active === tab ? "font-semibold underline  btn1 underline-offset-4" : ""
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div ref={gridRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {items.length === 0 && (
        <p className="text-center">Nothing here yet. Check back soon.</p>
      )}
    </section>
  );
}