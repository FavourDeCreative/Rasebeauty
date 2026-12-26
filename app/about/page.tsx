import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { categories } from "@/data";

export const metadata = { title: "About | RaseBeauty" };

const values = [
  { title: "Scents with character", text: "Fragrances chosen to suit different moods, moments and personalities." },
  { title: "Something for everyone", text: "From rich perfumes to light mists, there is a way to wear your scent every day." },
  { title: "Personal service", text: "Chat with us on WhatsApp and we will help you find the right one." },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-20 px-6 py-16">
      <Reveal className="space-y-4 text-center">
        <p className="text-sm uppercase tracking-[0.3em] color2">About us</p>
        <h1 className="text-4xl font-light color1 md:text-6xl">The story of RaseBeauty</h1>
      </Reveal>

      <Reveal className="mx-auto max-w-2xl space-y-4 text-center text-lg">
        <p>
          RaseBeauty is a scents brand for people who love to smell good and be remembered for it.
        </p>
        <p>
          We believe a fragrance is part of how you show up. It can lift your mood, finish your
          outfit and stay in someone’s memory after you have left the room.
        </p>
      </Reveal>

      <Reveal className="space-y-6 text-center">
        <h2 className="text-3xl font-light color1">What we offer</h2>
        <ul className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <li key={category} className="rounded-full border px-6 py-2">
              {category}
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-3">
        {values.map((value) => (
          <Reveal key={value.title} className="space-y-3 rounded-2xl border p-6">
            <h3 className="text-xl color1">{value.title}</h3>
            <p>{value.text}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="flex flex-wrap justify-center gap-3">
        <Link href="/shop" className="rounded-full border px-8 py-3 bgg">
          Shop the collection
        </Link>
        <Link href="/contact" className="rounded-full border px-8 py-3 bgc">
          Contact us
        </Link>
      </Reveal>
    </main>
  );
}