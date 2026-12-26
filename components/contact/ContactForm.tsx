"use client";

import { type FormEvent } from "react";
import { FaWhatsapp } from "react-icons/fa6";

const WHATSAPP_NUMBER = "2347035094342";

export default function ContactForm() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = `Hello RaseBeauty, my name is ${data.get("name")}.\nSubject: ${data.get("subject")}\n\n${data.get("message")}`;
    window.location.assign(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="block space-y-1">
        <span className="text-sm">Your name</span>
        <input name="name" required autoComplete="name" className="w-full rounded-xl border p-3" />
      </label>

      <label className="block space-y-1">
        <span className="text-sm">Subject</span>
        <select name="subject" className="w-full rounded-xl border p-3">
          <option>Product enquiry</option>
          <option>Place an order</option>
          <option>Delivery</option>
          <option>Something else</option>
        </select>
      </label>

      <label className="block space-y-1">
        <span className="text-sm">Message</span>
        <textarea name="message" required rows={5} className="w-full rounded-xl border p-3" />
      </label>

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-full border py-3 bgg"
      >
        <FaWhatsapp size={20} />
        Send on WhatsApp
      </button>
    </form>
  );
}