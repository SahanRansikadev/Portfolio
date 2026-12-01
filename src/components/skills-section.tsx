import { Braces, Database, Globe2, Layers3, Palette, Wrench } from "lucide-react";

const groups = [
  { icon: Globe2, title: "Frontend", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { icon: Database, title: "Backend & Database", items: ["Node.js", "Express.js", "MongoDB", "MySQL", "REST APIs"] },
  { icon: Wrench, title: "Tools & Workflow", items: ["Git", "GitHub", "VS Code", "Postman", "Figma"] },
  { icon: Palette, title: "Design & Practices", items: ["Responsive Design", "UI/UX Basics", "Clean Code", "Problem Solving"] },
];

export function SkillsSection() {
  return (
    <section id="skills" className="section-padding bg-space-900/55">
      <div className="section-container">
        <div className="section-heading">
          <p className="eyebrow">My technical toolkit</p>
          <h2>Skills & <span className="text-gradient">Technologies</span></h2>
          <p>Tools and technologies I use to bring ideas to life.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {groups.map(({ icon: Icon, title, items }) => (
            <div key={title} className="glass-card p-7">
              <div className="mb-6 flex items-center gap-3">
                <span className="rounded-xl bg-blue-400/10 p-3 text-blue-300"><Icon size={22} /></span>
                <h3 className="text-xl font-bold text-white">{title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map(item => <span key={item} className="skill-pill">{item}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
