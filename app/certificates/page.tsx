import PageLayout from "@/components/PageLayout";

const certificates = [
  {
    title: "Automate boring stuff with python",
    issuer: "Udemy",
    date: "June 2024",
    id: "UC-34672fea-dd74-4587-bbe0-e4ef78c3713b",
    skills: ["Python"],
    verify: "https://drive.google.com/file/d/1gz0dGwxIsvL8DhCJ4ch3Qa1g-erR7jq3/view?usp=drive_link"
  },
  {
    title: "Web Developer Bootcamp with Flask and Python in 2024",
    issuer: "Udemy",
    date: "March 2025",
    id: "UC-d32843d5-7605-4b2b-aa2e-5aa87cf564a9",
    skills: ["HTML", "CSS", "Python", "Flask", "MongoDB"],
    verify: "https://drive.google.com/file/d/1gzEUJFt2GvQk5jRmKjvehNhGA8X71qLT/view?usp=drive_link"
  },
  {
    title: "Databases with Python: MySQL, SQLite and MongoDB with Python",
    issuer: "Coursera / Stanford",
    date: "Feb 2025",
    id: "UC-012ba7c1-8c0d-4728-889a-0903583cbffc",
    skills: ["Python", "MySQL", "SQLite", "MongoDB"],
    verify: "https://drive.google.com/file/d/1gzryJhM5LiutbFwDrXaSah-igO2BctPo/view?usp=drive_link"
  },
  {
    title: "Introduction to Cyber Security",
    issuer: "SimpliLearn",
    date: "November 2024",
    id: "7541852",
    verify: "https://drive.google.com/file/d/14ocQKTTClHQTu7iiQGDOndT6C2aPGXN_/view?usp=drive_link"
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
              {(cert.skills ?? []).map((s) => (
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
