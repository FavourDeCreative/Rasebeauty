import ContactForm from "@/components/contact/ContactForm";
import Reveal from "@/components/ui/Reveal";
import { socials } from "@/data/links";

export const metadata = { title: "Contact | RaseBeauty" };

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <Reveal className="mb-12 space-y-4 text-center">
        <p className="text-sm uppercase tracking-[0.3em] color2">Contact us</p>
        <h1 className="text-4xl font-light color1 md:text-6xl">Let’s talk scents</h1>
        <p>Ask about a product, place an order or get help picking a fragrance.</p>
      </Reveal>

      <div className="grid gap-10 md:grid-cols-2">
        <Reveal className="space-y-4">
          <h2 className="text-2xl font-light color1">Reach us directly</h2>
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border p-4"
            >
              <Icon size={24} />
              <span>{label}</span>
            </a>
          ))}
        </Reveal>

        <Reveal>
          <ContactForm />
        </Reveal>
      </div>
    </main>
  );
}