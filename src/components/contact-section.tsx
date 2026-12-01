"use client";

import { FormEvent, useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, MapPin, Phone, Send, Linkedin } from "lucide-react";

export function ContactSection() {
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!service || !template || !publicKey) {
      setNotice("Contact form is not configured yet. Please email me directly.");
      return;
    }

    const form = event.currentTarget;
    setSending(true);
    setNotice("");
    try {
      await emailjs.sendForm(service, template, form, publicKey);
      form.reset();
      setNotice("Your message has been sent. Thank you!");
    } catch {
      setNotice("Sorry, the message could not be sent. Please email me directly.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="section-padding bg-space-900/55">
      <div className="section-container">
        <div className="section-heading">
          <p className="eyebrow">Have an idea?</p>
          <h2>Get In <span className="text-gradient">Touch</span></h2>
          <p>Have a project in mind or want to collaborate? Send me a message.</p>
        </div>
        <div className="grid gap-7 lg:grid-cols-[.8fr_1.2fr]">
          <div className="glass-card p-7 sm:p-9">
            <h3 className="text-2xl font-bold text-white">Contact Information</h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">I am open to internship opportunities, collaborations and conversations about software development.</p>
            <div className="mt-9 space-y-6">
              <a className="contact-line" href="mailto:sahanransika07@gmail.com"><Mail /><span><small>Email</small>sahanransika07@gmail.com</span></a>
              <a className="contact-line" href="tel:+94773377494"><Phone /><span><small>Phone</small>+94 77 337 7494</span></a>
              <div className="contact-line"><MapPin /><span><small>Location</small>Aluthgama, Kalutara, Sri Lanka</span></div>
              <a className="contact-line" href="https://www.linkedin.com/in/sahan-ransika-66bbab310/" target="_blank" rel="noreferrer"><Linkedin /><span><small>LinkedIn</small>Connect with me</span></a>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="glass-card space-y-5 p-7 sm:p-9">
            <h3 className="text-2xl font-bold text-white">Send a Message</h3>
            <div><label className="form-label" htmlFor="name">Your Name</label><input className="form-input" id="name" name="name" required placeholder="Enter your name" /></div>
            <div><label className="form-label" htmlFor="email">Your Email</label><input className="form-input" id="email" name="email" type="email" required placeholder="you@example.com" /></div>
            <div><label className="form-label" htmlFor="message">Your Message</label><textarea className="form-input min-h-36 resize-y" id="message" name="message" required placeholder="Tell me about your idea..." /></div>
            {notice && <p role="status" className="text-sm text-blue-200">{notice}</p>}
            <button disabled={sending} className="primary-button w-full justify-center disabled:cursor-not-allowed disabled:opacity-60" type="submit">
              {sending ? "Sending..." : "Send Message"} <Send size={17} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
