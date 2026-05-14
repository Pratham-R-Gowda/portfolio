import PageLayout from "@/components/PageLayout";

const skills = [
  { category: "Languages", items: ["Python","Basics of Java","SQL"] },
  { category: "Frameworks and Libraries", items: ["Scikit-Learn", "Flask", "Matplotlib", "Numpy", "Seaborn", "Pandas"] },
  { category: "Tools", items: ["Git", "Docker", "VS Code", "Claude Code CLI", "Microsoft Power BI"] },
  { category: "Databases", items: ["MySQL","OracleSQL", "MongoDB"] },
];

export default function About() {
  return (
    <PageLayout title="About Me" prompt="about">
      <div className="space-y-6 text-sm leading-relaxed">

        {/* Bio */}
        <section className="slide-in">
          <div className="text-xs opacity-40 mb-2"># whoami</div>
          <p className="text-gray-300">
            Hey there! I&apos;m <span className="glow-soft font-bold">Pratham R Gowda</span>, a passionate
            developer who loves building things that live on the internet. I enjoy turning complex
            problems into simple, beautiful, and intuitive data driven solutions.
          </p>
          <p className="text-gray-300 mt-2">
            When I&apos;m not coding, you&apos;ll find me exploring new technologies,
            leveling up my problem-solving skills.
          </p>
        </section>

        {/* Skills */}
        <section className="slide-in" style={{ animationDelay: "0.1s" }}>
          <div className="text-xs opacity-40 mb-3"># skills --list</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {skills.map((group) => (
              <div key={group.category} className="border border-green-900 rounded p-3">
                <div className="glow-soft text-xs font-bold mb-2 uppercase tracking-wider">
                  {group.category}
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-2 py-1 rounded"
                      style={{
                        background: "rgba(0,255,65,0.08)",
                        border: "1px solid rgba(0,255,65,0.2)",
                        color: "#a0ffa0",
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Stats */}
        <section className="slide-in" style={{ animationDelay: "0.2s" }}>
          <div className="text-xs opacity-40 mb-3"># stats --overview</div>
          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { label: "Projects", value: "10+" },
              { label: "Certificates", value: "5+" },
              { label: "Coffee Cups", value: "∞" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="border border-green-900 rounded p-4"
                style={{ background: "rgba(0,255,65,0.03)" }}
              >
                <div className="glow text-2xl font-bold">{stat.value}</div>
                <div className="text-xs opacity-50 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
