import ContactForm from "@/components/contact/ContactForm";
import Reveal from "@/components/ui/Reveal";
import { socials } from "@/data/links";

export default function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-10 md:grid-cols-2">
        <Reveal className="space-y-5 text-center md:text-left">
          <p className="text-sm uppercase tracking-[0.3em] color2">Get in touch</p>
          <h2 className="text-3xl font-light color1 md:text-5xl">Need help choosing?</h2>
          <p>Tell us what you like and we will help you find your scent.</p>
          <div className="flex justify-center gap-4 md:justify-start">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="rounded-full border p-3"
              >
                <Icon size={22} />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}