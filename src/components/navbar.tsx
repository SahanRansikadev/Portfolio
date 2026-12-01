"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const links = [
  ["Home", "#hero"], ["About", "#about"], ["Skills", "#skills"],
  ["Projects", "#projects"], ["Contact", "#contact"]
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-space-950/75 backdrop-blur-xl">
      <nav className="section-container flex h-16 items-center justify-between">
        <a href="#hero" className="flex items-center gap-2 font-bold tracking-wide text-white">
          <span className="relative block h-10 w-10 overflow-hidden rounded-lg">
            <Image
              src="https://res.cloudinary.com/uf1peiew/image/upload/v1796102791/Glossy_SRK_Red_and_White_Emblem.png"
              alt="SRK logo"
              fill
              sizes="40px"
              priority
              className="object-contain"
            />
          </span>
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="text-sm text-slate-300 transition hover:text-white">{label}</a>
          ))}
        </div>
        <a href="#contact" className="hidden rounded-full border border-blue-400/60 px-5 py-2 text-sm font-semibold text-blue-300 transition hover:bg-blue-500 hover:text-white md:inline-flex">
          Let&apos;s talk
        </a>
        <button aria-label="Toggle navigation" onClick={() => setOpen(!open)} className="text-white md:hidden">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-white/10 bg-space-900 px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setOpen(false)} className="text-slate-200">{label}</a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
