import { useNavigate } from "react-router-dom";

const PROJECTS = [
  {
    id: 1,
    slug: "manufacturing-dashboard",
    title: "Manufacturing Performance Dashboard",
    desc: "Analyzed manufacturing production datasets using Python and SQL, conducting EDA to identify defect patterns and machine performance trends. Developed interactive Power BI dashboards to analyze 3k+ production records and monitor key KPIs including defect rate, production throughput, and machine efficiency.",
    tags: ["Power BI", "Excel", "Python", "SQL"],
    bg: "linear-gradient(135deg,#1e1b4b,#4c1d95,#6d28d9)",
    emoji: "🏭",
  },
  {
    id: 2,
    slug: "cryptocurrency-analysis",
    title: "Cryptocurrency Data Analysis & Predictive Modeling",
    tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "Power BI", "SQLite"],
  },
  {
    id: 3,
    slug: "scholarship-tracking",
    title: "Digital Scholarship Application & Tracking Website",
    tags: ["React", "Node.js", "SQLite"],
  },
  {
    id: 4,
    slug: "healthcare-ai-app",
    title: "AI-Assistant Healthcare Application",
    tags: ["React Native", "Node.js", "Express.js", "MongoDB"],
  },
];

export default function ManufacturingDashboard() {
  const navigate = useNavigate();
  const project = {
    slug: "manufacturing-dashboard",
    title: "Manufacturing Performance Dashboard",
    desc: "Analyzed production data to identify defects and machine performance issues. Built a Power BI dashboard to track key metrics like defect rates and efficiency.",
    tags: ["Power BI", "Excel", "Python", "SQL"],
    bg: "linear-gradient(135deg,#1e1b4b,#4c1d95,#6d28d9)",
    emoji: "🏭",
    fullDescription: `Analyzed manufacturing production data to understand defect patterns and machine performance.

What I did:
• Cleaned and analyzed production records using Python and SQL
• Identified patterns in defect rates and equipment issues
• Built a Power BI dashboard to track key metrics

What I learned:
• How to work with real-world manufacturing data
• Data cleaning and visualization techniques
• Using dashboards to communicate findings`,
    methodologies: ["Data Analysis", "Data Visualization", "SQL", "Power BI"],
    impact: "Created dashboard to help track production performance and identify problem areas",
    photos: [
      "/images/manufacturing-1.jpg",
      "/images/manufacturing-2.jpg",
      "/images/manufacturing-3.jpg"
    ]
  };

  return (
    <div style={{ fontFamily: "'DM Sans',sans-serif", background: "#f7f5ff", color: "#1a1a2e", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:5px} ::-webkit-scrollbar-thumb{background:#c4b5fd;border-radius:3px}
        .pl{font-size:0.79rem;color:#7C3AED;font-weight:500;display:inline-flex;align-items:center;gap:3px;text-decoration:none;transition:gap 0.2s;background:none;border:none;cursor:pointer;font-family:inherit;padding:0} .pl:hover{gap:8px}
        @media(max-width:1024px){.pc-grid{grid-template-columns:1fr!important}}
        @media(max-width:768px){.pc-grid{grid-template-columns:1fr!important}.pc-hdr{padding:0 20px!important}.pc-cnt{padding:40px 20px!important}}
        @media(max-width:640px){.pc-hdr{padding:0 16px!important;height:50px}.pc-cnt{padding:30px 16px!important}}
      `}</style>

      {/* Header */}
      <header className="pc-hdr" style={{ background: "#fff", borderBottom: "1px solid #ede9fe", padding: "0 48px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <button onClick={() => navigate("/")} style={{ fontFamily: "'Playfair Display',serif", fontWeight: 900, fontSize: "clamp(1rem, 4vw, 1.25rem)", color: "#7C3AED", cursor: "pointer", background: "none", border: "none" }}>← Mui Rui Xin</button>
        <button onClick={() => navigate("/")} className="pl">Back to Work</button>
      </header>

      {/* Hero Section */}
      <div className="pc-cnt" style={{ maxWidth: 1000, margin: "0 auto", padding: "70px 48px" }}>
        {/* Project Header */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ height: 200, background: project.bg, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 70, marginBottom: 24, boxShadow: "0 20px 60px rgba(109,40,217,0.12)" }}>{project.emoji}</div>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "2.5rem", fontWeight: 900, color: "#1a1a2e", marginBottom: 12, letterSpacing: "-0.01em" }}>{project.title}</h1>
          <p style={{ fontSize: "1rem", color: "#7a7a9a", lineHeight: 1.8, maxWidth: 750 }}>{project.desc}</p>
        </div>

        {/* Two Column Layout */}
        <div className="pc-grid" style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 40, marginBottom: 60 }}>
          {/* Main Content */}
          <div>
            <div style={{ marginBottom: 50 }}>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(1.1rem, 4vw, 1.35rem)", fontWeight: 700, color: "#7C3AED", marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.05em" }}>Project Overview</h2>
              <div style={{ background: "#fff", borderRadius: 16, padding: "clamp(20px, 4vw, 28px) clamp(20px, 4vw, 32px)", border: "1px solid #ede9fe", lineHeight: 1.9, color: "#444466", whiteSpace: "pre-wrap", fontSize: "clamp(0.85rem, 2vw, 0.95rem)" }}>
                {project.fullDescription}
              </div>
            </div>

            <div style={{ marginBottom: 50 }}>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(1.1rem, 4vw, 1.35rem)", fontWeight: 700, color: "#7C3AED", marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.05em" }}>Project Gallery</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
                {project.photos.map((photo, idx) => (
                  <div key={idx} style={{ background: "#f5f0ff", borderRadius: 16, border: "1px solid #ede9fe", overflow: "hidden", aspectRatio: "16/10", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.9rem", color: "#9b8ab8", fontFamily: "'DM Mono',monospace" }}>
                    <img src={photo} alt={`Project screenshot ${idx + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { e.target.style.display = "none"; }} />
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 50 }}>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(1.1rem, 4vw, 1.35rem)", fontWeight: 700, color: "#7C3AED", marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.05em" }}>Methodologies</h2>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {project.methodologies.map(m => (
                  <div key={m} style={{ background: "#fff", borderRadius: 12, padding: "16px 18px", border: "1px solid #ede9fe", fontSize: "0.9rem", color: "#555577", textAlign: "center", fontWeight: 500 }}>
                    {m}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div style={{ background: "#fff", borderRadius: 16, padding: "24px 20px", border: "1px solid #ede9fe" }}>
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: "0.75rem", color: "#9b8ab8", fontWeight: 600, textTransform: "uppercase", marginBottom: 12, letterSpacing: "0.05em" }}>Technologies</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                  {project.tags.map(tag => (
                    <div key={tag} style={{ background: "#f5f0ff", color: "#6D28D9", padding: "7px 12px", borderRadius: 8, fontSize: "0.83rem", fontWeight: 500, border: "1px solid #e2d9f3" }}>
                      {tag}
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ paddingTop: 20, borderTop: "1px solid #ede9fe" }}>
                <div style={{ fontSize: "0.75rem", color: "#9b8ab8", fontWeight: 600, textTransform: "uppercase", marginBottom: 12, letterSpacing: "0.05em" }}>Impact</div>
                <p style={{ fontSize: "0.89rem", color: "#444466", lineHeight: 1.7 }}>{project.impact}</p>
              </div>
            </div>

             {/* Action Buttons */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <a href="https://drive.google.com/file/d/12aaDyfZ0T-7e8z4RO3Z5IGnXVFaCxTRB/view?usp=drive_link" target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} style={{ background: "#fff", border: "1px solid #ede9fe", color: "#7C3AED", padding: "10px 14px", borderRadius: 10, fontSize: "0.85rem", fontWeight: 500, textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: 5, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s" }} onMouseEnter={e => { e.style.background = "#f5f0ff"; e.style.borderColor = "#7C3AED"; }} onMouseLeave={e => { e.style.background = "#fff"; e.style.borderColor = "#ede9fe"; }}>
                  💻 View Code
                </a>
                <button onClick={() => navigate("/")} style={{ background: "#fff", border: "1px solid #ede9fe", color: "#7C3AED", padding: "10px 14px", borderRadius: 10, fontSize: "0.85rem", fontWeight: 500, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s" }} onMouseEnter={e => { e.style.background = "#f5f0ff"; e.style.borderColor = "#7C3AED"; }} onMouseLeave={e => { e.style.background = "#fff"; e.style.borderColor = "#ede9fe"; }}>
                  View Project →
                </button>
              </div>
          </div>
        </div>
      </div>

      <footer style={{ textAlign: "center", padding: "20px", fontSize: "0.73rem", color: "#9b8ab8", borderTop: "1px solid #ede9fe", background: "#fff", fontFamily: "'DM Mono',monospace" }}>
        © 2026 Mui Rui Xin · ruixinmui78@gmail.com
      </footer>
    </div>
  );
}
