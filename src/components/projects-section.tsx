import { ArrowUpRight, Code2, UtensilsCrossed, Plane, Laptop } from "lucide-react";

const projects = [
  {
    icon: UtensilsCrossed, name: "MenuPilot", type: "Food & Event Management Platform",
    description: "A hospitality-focused platform concept for managing guest meal preferences, menus, ingredient quantities and food costing.",
    tags: ["Next.js", "Node.js", "MongoDB", "Tailwind CSS"], link: "#"
  },
  {
    icon: Plane, name: "TravelerDB", type: "Database & Web Application",
    description: "A travel-related application concept focused on user management, role-based access and structured relational data.",
    tags: ["MySQL", "JavaScript", "Backend"], link: "#"
  },
  {
    icon: Laptop, name: "Personal Portfolio", type: "Personal Branding",
    description: "A responsive portfolio website presenting my background, technical interests and selected development work.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"], link: "#"
  }
];

export function ProjectsSection() {
  return (
    <section id="projects" className="section-padding">
      <div className="section-container">
        <div className="section-heading">
          <p className="eyebrow">Selected work</p>
          <h2>Featured <span className="text-gradient">Projects</span></h2>
          <p>A selection of projects and concepts I have been developing.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map(({ icon: Icon, name, type, description, tags, link }) => (
            <article key={name} className="project-card group">
              <div className="mb-7 flex items-start justify-between">
                <span className="rounded-2xl border border-blue-300/20 bg-blue-400/10 p-4 text-blue-200"><Icon size={27} /></span>
                <Code2 className="text-slate-600 transition group-hover:text-blue-300" size={20} />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[.18em] text-blue-300">{type}</p>
              <h3 className="mt-2 text-2xl font-bold text-white">{name}</h3>
              <p className="mt-4 min-h-24 text-sm leading-7 text-slate-400">{description}</p>
              <div className="mt-6 flex flex-wrap gap-2">{tags.map(tag => <span className="skill-pill" key={tag}>{tag}</span>)}</div>
              <a href={link} className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-200 transition hover:text-blue-300">
                Project details <ArrowUpRight size={17} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
