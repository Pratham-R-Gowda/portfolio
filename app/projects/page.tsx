import PageLayout from "@/components/PageLayout";

const projects = [
  {
    name: "Brain Health Anlysis using EEG",
    description: "A full-stack web application built with Next.js and PostgreSQL. Features real-time updates and user authentication.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind"],
    status: "completed",
    github: "https://github.com/Pratham-R-Gowda/Brain_Ankalan.git",
    live: null,
  },
  {
    name: "The Strategy Bot",
    description: "Machine learning model for image classification using Python and TensorFlow. Achieved 94% accuracy on test dataset.",
    tech: ["Python", "TensorFlow", "NumPy", "Matplotlib"],
    status: "completed",
    github: "https://github.com/Pratham-R-Gowda/Strategy-Bot.git",
    live: null,
  },
  {
    name: "The F1 Pit Wall",
    description: "A collection of command-line utilities to automate repetitive development tasks. Published on npm.",
    tech: ["Node.js", "Commander.js", "Shell"],
    status: "completed",
    github: "https://github.com/Pratham-R-Gowda/Live-Race-Strategy-Analytics-Engine.git",
    live: null,
  },
  {
    name: "Concrete Quality Prediction",
    description: "A collection of command-line utilities to automate repetitive development tasks. Published on npm.",
    tech: ["Node.js", "Commander.js", "Shell"],
    status: "completed",
    github: "https://github.com/Pratham-R-Gowda/ConcreteQualityPredicton.git",
    live: null,
  },
  {
    name: "Movie-WatchList",
    description: "A collection of command-line utilities to automate repetitive development tasks. Published on npm.",
    tech: ["Python", "Flask", "MongoDB", "Html", "CSS"],
    status: "completed",
    github: "https://github.com/Pratham-R-Gowda/Movie-WatchList.git",
    live: null,
  },
  {
    name: "portfolio-terminal",
    description: "This very portfolio — a terminal-style interactive portfolio built with Next.js.",
    tech: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    status: "active",
    github: "https://github.com/Pratham-R-Gowda/portfolio.git",
    live: "#",
  },
];

const statusColor: Record<string, string> = {
  completed: "#00ff41",
  active: "#febc2e",
  wip: "#ff5f57",
};

export default function Projects() {
  return (
    <PageLayout title="Projects" prompt="projects">
      <div className="space-y-4 text-sm">
        <div className="text-xs opacity-40 mb-4"># ls -la ./projects/</div>

        {projects.map((p, i) => (
          <div
            key={p.name}
            className="border border-green-900 rounded p-4 slide-in hover:border-green-600 transition-colors duration-200"
            style={{
              background: "rgba(0,255,65,0.02)",
              animationDelay: `${i * 0.1}s`,
            }}
          >
            <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
              <span className="glow-soft font-bold text-base">📁 {p.name}</span>
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{
                  color: statusColor[p.status],
                  border: `1px solid ${statusColor[p.status]}`,
                  background: `${statusColor[p.status]}15`,
                }}
              >
                ● {p.status}
              </span>
            </div>

            <p className="text-gray-400 mb-3 leading-relaxed">{p.description}</p>

            <div className="flex flex-wrap gap-2 mb-3">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs px-2 py-0.5 rounded"
                  style={{
                    background: "rgba(0,255,65,0.08)",
                    border: "1px solid rgba(0,255,65,0.15)",
                    color: "#80ff80",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex gap-4 text-xs">
              <a href={p.github} className="glow-soft hover:glow transition-all">
                [github]
              </a>
              {p.live && (
                <a href={p.live} className="glow-soft hover:glow transition-all">
                  [live demo]
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </PageLayout>
  );
}
