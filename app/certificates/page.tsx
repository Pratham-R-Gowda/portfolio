import PageLayout from "@/components/PageLayout";

const certificates = [
  {
    title: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services",
    date: "2024",
    id: "CERT-AWS-001",
    skills: ["Cloud", "AWS", "DevOps"],
    verify: "#",
  },
  {
    title: "Full Stack Web Development",
    issuer: "freeCodeCamp",
    date: "2023",
    id: "CERT-FCC-002",
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
    verify: "#",
  },
  {
    title: "Machine Learning Specialization",
    issuer: "Coursera / Stanford",
    date: "2023",
    id: "CERT-ML-003",
    skills: ["Python", "ML", "TensorFlow", "Data Science"],
    verify: "#",
  },
  {
    title: "Google Data Analytics",
    issuer: "Google / Coursera",
    date: "2023",
    id: "CERT-GDA-004",
    skills: ["SQL", "R", "Tableau", "Data Analysis"],
    verify: "#",
  },
  {
    title: "Docker & Kubernetes Fundamentals",
    issuer: "Linux Foundation",
    date: "2024",
    id: "CERT-DK-005",
    skills: ["Docker", "Kubernetes", "DevOps", "Containers"],
    verify: "#",
  },
];

export default function Certificates() {
  return (
    <PageLayout title="Certificates" prompt="certificates">
      <div className="space-y-4 text-sm">
        <div className="text-xs opacity-40 mb-4"># ls -la ./certificates/ | sort -k6</div>

        {certificates.map((cert, i) => (
          <div
            key={cert.id}
            className="border border-green-900 rounded p-4 slide-in hover:border-green-600 transition-colors duration-200"
            style={{
              background: "rgba(0,255,65,0.02)",
              animationDelay: `${i * 0.1}s`,
            }}
          >
            <div className="flex items-start justify-between flex-wrap gap-2 mb-1">
              <span className="glow-soft font-bold">🏆 {cert.title}</span>
              <span className="text-xs opacity-40">{cert.date}</span>
            </div>

            <div className="text-xs opacity-50 mb-2">
              Issued by: <span className="opacity-80">{cert.issuer}</span>
              &nbsp;·&nbsp;ID: <span className="opacity-80 font-mono">{cert.id}</span>
            </div>

            <div className="flex flex-wrap gap-2 mb-3">
              {cert.skills.map((s) => (
                <span
                  key={s}
                  className="text-xs px-2 py-0.5 rounded"
                  style={{
                    background: "rgba(0,255,65,0.08)",
                    border: "1px solid rgba(0,255,65,0.15)",
                    color: "#80ff80",
                  }}
                >
                  {s}
                </span>
              ))}
            </div>

            <a href={cert.verify} className="text-xs glow-soft hover:glow transition-all">
              [verify certificate →]
            </a>
          </div>
        ))}
      </div>
    </PageLayout>
  );
}
