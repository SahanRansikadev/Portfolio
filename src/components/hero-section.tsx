import { ArrowDown, ArrowRight, Download, Github, Linkedin } from "lucide-react";
import { SpaceBackground } from "@/components/space-background";

export function HeroSection() {
  return (
    <section id="hero" className="hero-section relative flex min-h-screen items-center overflow-hidden px-4 pt-24">
      <SpaceBackground />
      <div className="section-container relative z-10 py-20">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[.22em] text-blue-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" /> Available for opportunities
          </p>
          <p className="mb-3 text-lg font-medium text-slate-300">Hi, I&apos;m</p>
          <h1 className="text-5xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl xl:text-7xl">
            Sahan Ransika <span className="text-gradient">Kumara</span>
          </h1>
          <h2 className="mt-6 text-xl font-semibold text-blue-200 sm:text-2xl">Software Engineering Undergraduate</h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            I build modern, responsive and scalable software applications, turning ideas into practical digital experiences.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#projects" className="primary-button">Explore my work <ArrowRight size={17} /></a>
            <a href="/cv/Sahan_Ransika_Kumara_CV.pdf" download className="secondary-button"><Download size={17} /> Download CV</a>
          </div>
          <div className="mt-9 flex items-center gap-4 text-slate-400">
            <span className="text-xs uppercase tracking-[.2em]">Find me</span>
            <a aria-label="GitHub" href="https://github.com/" target="_blank" rel="noreferrer" className="social-link"><Github size={18} /></a>
            <a aria-label="LinkedIn" href="https://www.linkedin.com/in/sahan-ransika-66bbab310/" target="_blank" rel="noreferrer" className="social-link"><Linkedin size={18} /></a>
          </div>
        </div>
      </div>
      <a href="#about" className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[.25em] text-slate-400">
        Scroll to explore <ArrowDown className="animate-bounce" size={17} />
      </a>
    </section>
  );
}
