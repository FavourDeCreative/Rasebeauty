import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

const highlights = [
  { title: "Wide choice", text: "Perfumes, body sprays, mists and oils." },
  { title: "For every mood", text: "Soft for the day, bold for the night." },
  { title: "Easy ordering", text: "Pick a scent and order on WhatsApp." },
];

export default function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl space-y-12 px-6 py-20">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border">
            <Image
              src="/images/about.jpeg"
              alt="RaseBeauty scents"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal className="space-y-5 text-center md:text-left">
          <p className="text-sm uppercase tracking-[0.3em] color2">About RaseBeauty</p>
          <h2 className="text-3xl font-light color1 md:text-5xl">
            Your scent speaks before you do
          </h2>
          <p>
            RaseBeauty is a scents brand for people who love to smell good and be remembered
            for it. Find a fragrance that fits your mood, your outfit and your moment.
          </p>
          <Link href="/about" className="inline-block rounded-full border px-8 py-3 bgg">
            Our story
          </Link>
        </Reveal>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {highlights.map((item) => (
          <Reveal key={item.title} className="space-y-2 rounded-2xl border p-6 text-center">
            <h3 className="text-xl color1">{item.title}</h3>
            <p>{item.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}