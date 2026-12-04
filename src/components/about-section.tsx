import Image from "next/image";
import { BriefcaseBusiness, Code2, GraduationCap, UserRound } from "lucide-react";

const highlights = [
  { icon: Code2, title: "Web Development", text: "Building responsive websites and web applications with modern technologies." },
  { icon: UserRound, title: "UI / UX Thinking", text: "Creating clean, accessible interfaces with a focus on useful user experiences." },
  { icon: BriefcaseBusiness, title: "Real-world Projects", text: "Turning requirements into maintainable solutions through practical project work." },
];

export function AboutSection() {
  return (
    <section id="about" className="section-padding relative">
      <div className="section-container">
        <div className="section-heading">
          <p className="eyebrow">A little about me</p>
          <h2>About <span className="text-gradient">Me</span></h2>
          <p>Curious mind. Creative problem solver. Developer in progress.</p>
        </div>
        <div className="grid items-center gap-12 lg:grid-cols-[.85fr_1.15fr]">
          <div className="mx-auto w-full max-w-sm">
            <div className="profile-orbit">
              <div className="profile-image">
                <Image
                  src="https://res.cloudinary.com/uf1peiew/image/upload/v1796101559/Screenshot_2026-11-10_130402.png"
                  alt="Sahan Ransika profile"
                  fill
                  sizes="(max-width: 768px) 80vw, 380px"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="mt-7 text-center">
              <h3 className="text-2xl font-bold text-white">Full-Stack Developer</h3>
              <p className="mt-2 text-sm text-slate-400">Software Engineering Undergraduate · IJSE</p>
            </div>
          </div>
          <div>
            <p className="mb-8 text-base leading-8 text-slate-300">
              I am a Software Engineering undergraduate at IJSE with a strong interest in designing and developing software solutions. I enjoy learning new technologies, solving problems and working on projects that connect technical ideas with real-world needs. I am looking for opportunities to grow as a developer and contribute to a collaborative engineering team.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="info-tile sm:col-span-2">
                <GraduationCap className="text-red-300" size={23} />
                <div><h4>Education</h4><p>Software Engineering · IJSE</p></div>
              </div>
              {highlights.map(({ icon: Icon, title, text }) => (
                <div key={title} className="info-tile">
                  <Icon className="shrink-0 text-red-300" size={23} />
                  <div><h4>{title}</h4><p>{text}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
