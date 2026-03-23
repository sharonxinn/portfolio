import { useState, useEffect, useRef } from "react";
import { HashRouter, Routes, Route, useNavigate } from "react-router-dom";
import ManufacturingDashboard from "./projects/ManufacturingDashboard";
import CryptocurrencyAnalysis from "./projects/CryptocurrencyAnalysis";
import ScholarshipTracking from "./projects/ScholarshipTracking";
import HealthcareAIApp from "./projects/HealthcareAIApp";
import DataCleaning from "./projects/DataCleaning";
import QueueSimulator from "./projects/QueueSimulator";
import BikeSalesDashboard from "./projects/BikeSalesDashboard";

// ─── REAL DATA FROM RESUME ────────────────────────────────────────────────────

const PERSONAL = {
  name: "Mui Rui Xin",
  title: "Year 2 Data Science Student",
  email: "ruixinmui78@gmail.com",
  phone: "0166144391",
  github: "sharonxinn",
  linkedin: "mui-rui-xin-b5723a287",
  location: "Muar, Johor",
  statement: (<><span style={{ background: "linear-gradient(135deg, #fbbf24, #f97316)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontWeight: 700 }}>Year 2 Data Science undergraduate</span> with expertise in data analytics, machine learning, and visualization. Skilled in Python, SQL, Power BI, Tableau, and Oracle Database. I've built data-driven projects and interactive dashboards. <span style={{ background: "linear-gradient(135deg, #7C3AED, #a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontWeight: 700 }}>Seeking a 3-month internship from 6 July – 23 October 2026</span>.</>)
};

const EDUCATION = [
  { degree: "Bachelor in Computer Science (Specialised in Data Science)", school: "Multimedia University Cyberjaya", period: "October 2024 – July 2027", cgpa: "Current CGPA: 4.0" },
  { degree: "Foundation in IT", school: "Multimedia University Cyberjaya", period: "October 2023 – July 2024", cgpa: "CGPA: 4.0" },
];

const SKILLS = [
  { icon: "⌨️", category: "Language", tags: ["SQL", "Python", "R", "JavaScript", "TypeScript", "C++","Java"] },
  { icon: "🧰", category: "Framework", tags: ["NodeJS", "Flask", "Pandas", "NumPy", "OpenCV"] },
  { icon: "🗄️", category: "Database", tags: ["MySQL", "Oracle Database", "SQLite", "MongoDB"] },
  { icon: "☁️", category: "Cloud Infrastructure", tags: ["AWS"] },
  { icon: "📊", category: "Data Analytics & Visualisation", tags: ["Power BI", "Tableau", "Excel", "Microsoft Office"] },
];

const CERTS = [
  "AWS Certified Cloud Practitioner",
  "MySQL 8.0 Database Administrator",
  "MySQL 8.0 Database Oracle Certified Professional",
  "Oracle Cloud Infrastructure 2025 Certified Data Science Professional",
  "Oracle AI Vector Search Certified Professional",
  "Oracle APEX Cloud Developer Certified Professional",
];

const LEADERSHIP = [
  {
    role: "President — AWS Cloud Club MMU", year: "Nov 2025 – Present",
    details: ["Founded the AWS Cloud Club at Multimedia University", "Grew the community to 165 members", "Organised 2 technical events with 200+ participant sign-ups"],
  },
  {
    role: "Assistant Secretary — Barcamp 2025", year: "Mar 2025 – Nov 2025",
    details: ["Led a team of 30+ committee members, conducting interviews and organising weekly meetings", "Coordinated 20+ speakers for tech talks", "Supported execution of a tech talk event attended by 200+ students and professionals"],
  },
  {
    role: "Assistant Head of Competition — Codenection 2025", year: "Mar 2025 – Nov 2025",
    details: ["Developed 3 problem statements and judging rubrics", "Coordinated 12 judges and 15 mentors, facilitating collaboration between industry professionals and participants", "Supported the hackathon with 800+ participants and 200 teams competing nationwide"],
  },
  {
    role: "CFA Society Malaysia Youth Ambassador", year: "2025",
    details: ["Represented CFA Society Malaysia promoting financial literacy among undergraduates", "Engaged peers with insights on data-driven finance and career development"],
  },
  {
    role: "Workshop Facilitator — Git/GitHub & STM32", year: "2025",
    details: ["Facilitated hands-on workshops on version control and embedded systems programming", "Helped 40+ students get started with Git workflows and STM32 microcontrollers"],
  },
];

const PROJECTS = [
  { id: 1, slug: "manufacturing-dashboard", title: "Manufacturing Performance Dashboard", desc: "Analyzed production data to identify defects and machine performance issues. Built a Power BI dashboard to track key metrics like defect rates and efficiency.", tags: ["Power BI", "Excel", "Python", "SQL"], bg: "linear-gradient(135deg,#1e1b4b,#4c1d95,#6d28d9)", emoji: "🏭", codeLink: "https://drive.google.com/file/d/1_Ss9Tnn3Kc60hFjBbNNGCnmxHKOslGs6/view?usp=drive_link" },
  { id: 2, slug: "cryptocurrency-analysis", title: "Cryptocurrency Data Analysis", desc: "Cleaned and analyzed cryptocurrency price data using Python and Pandas. Created visualizations to explore price trends and patterns in the data.", tags: ["Python", "Pandas", "NumPy", "Power BI", "SQLite"], bg: "linear-gradient(135deg,#312e81,#5b21b6,#8b5cf6)", emoji: "📈", codeLink: "https://drive.google.com/file/d/12aaDyfZ0T-7e8z4RO3Z5IGnXVFaCxTRB/view?usp=drive_link" },
  { id: 3, slug: "scholarship-tracking", title: "Scholarship Tracking System", desc: "Built a database to store and organize scholarship applications. Worked with SQLite to manage application data and generate reports.", tags: ["React", "Node.js", "SQLite"], bg: "linear-gradient(135deg,#4a044e,#7e22ce,#a855f7)", emoji: "🎓", codeLink: "https://github.com/Tam123-xy/Digital-Scholarship-Application-and-Tracking-System-" },
  { id: 4, slug: "healthcare-ai-app", title: "Healthcare Data Management", desc: "Designed a database structure to store healthcare information. Worked with Node.js and MongoDB to handle patient data and generate insights.", tags: ["React Native", "Node.js", "Express.js", "MongoDB"], bg: "linear-gradient(135deg,#064e3b,#065f46,#059669)", emoji: "🏥", codeLink: "https://github.com/HiIamGaryee/NewGen-ui" },
  { id: 5, slug: "data-cleaning", title: "Data Cleaning & Validation", desc: "Used SQL to clean raw datasets—removing duplicates, fixing errors, and standardizing formats. Ensured data was ready for analysis.", tags: ["MySQL", "SQL", "Data Validation", "Excel"], bg: "linear-gradient(135deg,#1f2937,#374151,#4b5563)", emoji: "🧹", codeLink: "https://github.com/sharonxinn/Data_Cleaning" },
  { id: 6, slug: "queue-simulator", title: "Queue Simulator", desc: "Built a Python program to simulate real-world queue behavior. Used data analysis to understand wait times and system performance.", tags: ["Python", "Simulation", "Data Analysis"], bg: "linear-gradient(135deg,#5a0a6f,#7c3aed,#a78bfa)", emoji: "📊", codeLink: "https://github.com/sharonxinn/Queue_Simulator" },
  { id: 7, slug: "bike-sales-dashboard", title: "Bike Sales Dashboard", desc: "Created an Excel dashboard to analyze sales data. Used pivot tables and charts to identify customer trends and top products.", tags: ["Excel", "Pivot Tables", "Data Analysis", "Visualization"], bg: "linear-gradient(135deg,#1a4d2e,#2d6a4f,#40916c)", emoji: "🚴", codeLink: "https://github.com/sharonxinn/Bike_Sales_Dashboard" },
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────

function HoverCard({ children, style = {} }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hov, setHov] = useState(false);
  const ref = useRef(null);
  return (
    <div ref={ref}
      onMouseMove={e => { const r = ref.current.getBoundingClientRect(); setPos({ x: e.clientX - r.left, y: e.clientY - r.top }); }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        position: "relative", overflow: "hidden",
        transition: "transform 0.3s cubic-bezier(.22,.68,0,1.2), box-shadow 0.3s ease",
        transform: hov ? "translateY(-4px) scale(1.008)" : "translateY(0) scale(1)",
        boxShadow: hov ? "0 20px 56px rgba(109,40,217,0.16),0 4px 16px rgba(109,40,217,0.08)" : "0 2px 12px rgba(109,40,217,0.05)",
        ...style,
      }}>
      {hov && <div style={{ position: "absolute", width: 280, height: 280, borderRadius: "50%", background: "radial-gradient(circle,rgba(139,92,246,0.1) 0%,transparent 70%)", transform: "translate(-50%,-50%)", left: pos.x, top: pos.y, pointerEvents: "none", zIndex: 0 }} />}
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}

function Tag({ label }) {
  const [hov, setHov] = useState(false);
  return (
    <span onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ display: "inline-block", padding: "4px 11px", borderRadius: 20, fontSize: 11.5, fontWeight: 500, border: `1px solid ${hov ? "#7C3AED" : "#e2d9f3"}`, background: hov ? "#7C3AED" : "#f5f0ff", color: hov ? "#fff" : "#6D28D9", transition: "all 0.18s ease", cursor: "default", fontFamily: "'DM Mono',monospace" }}>
      {label}
    </span>
  );
}

function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(26px)", transition: `opacity 0.65s ease ${delay}s, transform 0.65s cubic-bezier(.22,.68,0,1.2) ${delay}s` }}>
      {children}
    </div>
  );
}

function SecHead({ plain, accent, sub }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 40 }}>
      <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(1.9rem,3.5vw,2.5rem)", fontWeight: 900, color: "#1a1a2e", letterSpacing: "-0.02em", marginBottom: 8 }}>
        {plain} <span style={{ background: "linear-gradient(135deg,#7C3AED,#a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{accent}</span>
      </h2>
      {sub && <p style={{ color: "#7a7a9a", fontSize: "0.87rem" }}>{sub}</p>}
    </div>
  );
}

// ─── RESUME MODAL ─────────────────────────────────────────────────────────────
function ResumeModal({ onClose }) {
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 999, background: "rgba(15,10,30,0.75)", backdropFilter: "blur(7px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: 20, width: "100%", maxWidth: 860, maxHeight: "90vh", overflow: "auto", boxShadow: "0 32px 80px rgba(0,0,0,0.3)", animation: "modalIn 0.3s cubic-bezier(.22,.68,0,1.2)" }}>
        {/* Modal header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 28px", borderBottom: "1px solid #ede9fe", position: "sticky", top: 0, background: "#fff", zIndex: 2 }}>
          <span style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: "1rem", color: "#7C3AED" }}>📄 Mui Rui Xin — Resume</span>
          <div style={{ display: "flex", gap: 10 }}>
            <a href="/resume.pdf" download style={{ padding: "7px 16px", background: "linear-gradient(135deg,#7C3AED,#a855f7)", color: "#fff", borderRadius: 8, fontSize: "0.79rem", fontWeight: 600, textDecoration: "none", display: "flex", alignItems: "center", gap: 5 }}>⬇ Download PDF</a>
            <button onClick={onClose} style={{ background: "#f5f0ff", border: "none", borderRadius: 8, width: 34, height: 34, cursor: "pointer", fontSize: 20, color: "#7C3AED", display: "flex", alignItems: "center", justifyContent: "center", lineHeight: 1 }}>×</button>
          </div>
        </div>
        {/* Resume body */}
        <div style={{ padding: "28px 28px", fontFamily: "'DM Sans',sans-serif", overflowWrap: "break-word", wordWrap: "break-word" }}>
          <div style={{ textAlign: "center", marginBottom: 24, paddingBottom: 20, borderBottom: "2px solid #ede9fe" }}>
            <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.8rem", fontWeight: 900, color: "#7C3AED", letterSpacing: "0.04em", marginBottom: 10 }}>MUI RUI XIN</h1>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", fontSize: "0.77rem", color: "#555577", maxWidth: "100%" }}>
              <span>📧 ruixinmui78@gmail.com</span><span>📱 0166144391</span>
              <span>🐙 @sharonxinn</span><span style={{ wordBreak: "break-word" }}>💼 linkedin.com/in/mui-rui-xin-b5723a287</span><span>📍 Muar, Johor</span>
            </div>
          </div>

          {[
            { title: "About Me", content: <p style={{ lineHeight: 1.8, color: "#444466", fontSize: "0.85rem", overflowWrap: "break-word" }}>{PERSONAL.statement}</p> },
            {
              title: "Education", content: EDUCATION.map(e => (
                <div key={e.degree} style={{ marginBottom: 14 }}>
                  <div style={{ fontWeight: 600, color: "#1a1a2e", fontSize: "0.86rem", overflowWrap: "break-word" }}>{e.degree}</div>
                  <div style={{ color: "#7C3AED", fontSize: "0.79rem", fontWeight: 500, overflowWrap: "break-word" }}>{e.school}</div>
                  <div style={{ fontSize: "0.75rem", color: "#7a7a9a", marginTop: 2, fontFamily: "'DM Mono',monospace", overflowWrap: "break-word" }}>{e.period} · {e.cgpa}</div>
                </div>
              ))
            },
            {
              title: "Technical Skills", content: (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {SKILLS.filter(s => s.category !== "Awards" && s.category !== "Languages").map(sk => (
                    <div key={sk.category} style={{ display: "flex", gap: 10, alignItems: "flex-start", flexWrap: "wrap" }}>
                      <span style={{ background: "#7C3AED", color: "#fff", fontSize: "0.7rem", fontWeight: 700, padding: "2px 9px", borderRadius: 4, whiteSpace: "nowrap", marginTop: 2, flexShrink: 0 }}>{sk.category}</span>
                      <span style={{ fontSize: "0.81rem", color: "#444466", lineHeight: 1.7, overflowWrap: "break-word", wordBreak: "break-word" }}>{sk.tags.join(", ")}</span>
                    </div>
                  ))}
                </div>
              )
            },
            {
              title: "Certifications", content: (
                <ul style={{ paddingLeft: 16, display: "flex", flexDirection: "column", gap: 6 }}>
                  {CERTS.map(c => <li key={c} style={{ fontSize: "0.82rem", color: "#444466", lineHeight: 1.6, overflowWrap: "break-word" }}>{c}</li>)}
                </ul>
              )
            },
            {
              title: "Leadership Experience", content: LEADERSHIP.slice(0, 3).map(l => (
                <div key={l.role} style={{ marginBottom: 16 }}>
                  <div style={{ fontWeight: 600, color: "#1a1a2e", fontSize: "0.85rem", overflowWrap: "break-word" }}>{l.role}</div>
                  <div style={{ fontSize: "0.73rem", color: "#7C3AED", marginBottom: 4, fontFamily: "'DM Mono',monospace" }}>{l.year}</div>
                  <ul style={{ paddingLeft: 16 }}>{l.details.map(d => <li key={d} style={{ fontSize: "0.79rem", color: "#555577", lineHeight: 1.6, overflowWrap: "break-word" }}>{d}</li>)}</ul>
                </div>
              ))
            },
            {
              title: "Projects", content: PROJECTS.map(p => (
                <div key={p.title} style={{ marginBottom: 16 }}>
                  <div style={{ fontWeight: 600, color: "#1a1a2e", fontSize: "0.85rem", overflowWrap: "break-word" }}>{p.title}</div>
                  <p style={{ fontSize: "0.79rem", color: "#555577", lineHeight: 1.6, margin: "4px 0 5px", overflowWrap: "break-word" }}>{p.desc}</p>
                  <div style={{ fontSize: "0.75rem", color: "#7a7a9a", overflowWrap: "break-word" }}>Tools: {p.tags.join(" · ")}</div>
                </div>
              ))
            },
            {
              title: "Volunteer Experience", content: (
                <ul style={{ paddingLeft: 16, display: "flex", flexDirection: "column", gap: 6 }}>
                  {["CFA Society Malaysia Youth Ambassador", "Workshop Facilitator of Git and Github Workshop", "Workshop Facilitator of STM32 Workshop", "Committee of MMU Cybertron", "Committee of MMU HackDay", "Technical Team Member of IT Society MMU Cyberjaya", "Technical Team Member of Tech Career Day 2026", "TIA Outreach Volunteer Tutor"].map(v => (
                    <li key={v} style={{ fontSize: "0.82rem", color: "#444466", lineHeight: 1.6, overflowWrap: "break-word" }}>{v}</li>
                  ))}
                </ul>
              )
            },
            {
              title: "Language", content: <p style={{ fontSize: "0.82rem", color: "#444466", overflowWrap: "break-word" }}>Professional: English, Malay, Mandarin, Hokkien</p>
            },
          ].map(({ title, content }) => (
            <div key={title} style={{ marginBottom: 24 }}>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: "0.98rem", color: "#7C3AED", marginBottom: 12, paddingBottom: 6, borderBottom: "1.5px solid #ede9fe" }}>{title}</h3>
              {content}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── PROJECT DETAIL PAGE ──────────────────────────────────────────────────────
// Projects are now in separate files

// ─── MAIN PORTFOLIO PAGE ──────────────────────────────────────────────────────
function Portfolio() {
  const [activeTab, setActiveTab] = useState("statement");
  const [openLeader, setOpenLeader] = useState(0);
  const [activeSection, setActiveSection] = useState("about");
  const [showResume, setShowResume] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); }), { threshold: 0.35 });
    ["about","skills","leadership","work","contact"].forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const cardStyle = { background: "#fff", borderRadius: 14, border: "1px solid #ede9fe", padding: "20px 24px", marginBottom: 14 };

  return (
    <div style={{ fontFamily: "'DM Sans',sans-serif", background: "#f7f5ff", color: "#1a1a2e", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0} html{scroll-behavior:smooth}
        ::-webkit-scrollbar{width:5px} ::-webkit-scrollbar-thumb{background:#c4b5fd;border-radius:3px}
        .nb{background:none;border:none;font-family:inherit;font-size:0.76rem;font-weight:500;letter-spacing:0.07em;text-transform:uppercase;color:#7a7a9a;cursor:pointer;position:relative;padding-bottom:3px;transition:color 0.2s}
        .nb::after{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:#7C3AED;border-radius:1px;transform:scaleX(0);transform-origin:left;transition:transform 0.26s cubic-bezier(.22,.68,0,1.2)}
        .nb:hover,.nb.act{color:#7C3AED} .nb:hover::after,.nb.act::after{transform:scaleX(1)}
        .tb{padding:9px 14px;font-size:0.76rem;font-weight:500;border:none;background:none;cursor:pointer;font-family:inherit;color:#7a7a9a;border-bottom:2px solid transparent;transition:all 0.2s;white-space:nowrap;display:flex;align-items:center;gap:5px}
        .tb:hover{color:#7C3AED} .tb.act{color:#7C3AED;border-bottom-color:#7C3AED}
        .sbtn{padding:11px 26px;background:linear-gradient(135deg,#7C3AED,#a855f7);color:#fff;border:none;border-radius:9px;font-size:0.85rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:7px;font-family:inherit;transition:transform 0.2s,box-shadow 0.2s}
        .sbtn:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(124,58,237,0.32)}
        .pl{font-size:0.79rem;color:#7C3AED;font-weight:500;display:inline-flex;align-items:center;gap:3px;text-decoration:none;transition:gap 0.2s;background:none;border:none;cursor:pointer;font-family:inherit;padding:0} .pl:hover{gap:8px}
        .project-card{cursor:pointer}
        input:focus,textarea:focus{border-color:#7C3AED!important}
        @keyframes modalIn{from{opacity:0;transform:scale(0.94) translateY(16px)}to{opacity:1;transform:scale(1) translateY(0)}}
        @media(max-width:1024px){.hg{grid-template-columns:1fr!important;padding:50px 32px 40px!important}.fg{grid-template-columns:1fr!important}}
        @media(max-width:768px){.hg{grid-template-columns:1fr!important;padding:40px 20px 30px!important}.nd{display:none!important}.fg{grid-template-columns:1fr!important}}
        @media(max-width:640px){.hg{padding:30px 16px 20px!important}.nb{font-size:0.7rem!important}.tb{padding:7px 10px!important;font-size:0.7rem!important}}
      `}</style>

      {showResume && <ResumeModal onClose={() => setShowResume(false)} />}

      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 min(48px, 5vw)", height: 60, background: "rgba(247,245,255,0.94)", backdropFilter: "blur(14px)", borderBottom: "1px solid rgba(124,58,237,0.1)" }}>
        <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 900, fontSize: "clamp(1rem, 4vw, 1.25rem)", color: "#7C3AED", cursor: "pointer" }} onClick={() => scrollTo("about")}>Mui Rui Xin</div>
        <ul className="nd" style={{ display: "flex", gap: 30, listStyle: "none" }}>
          {["about","skills","leadership","work","contact"].map(id => (
            <li key={id}><button className={`nb ${activeSection===id?"act":""}`} onClick={() => scrollTo(id)}>{id.charAt(0).toUpperCase()+id.slice(1)}</button></li>
          ))}
        </ul>
      </nav>

      {/* ── ABOUT ── */}
      <section id="about">
        <div className="hg" style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 44, alignItems: "start", maxWidth: 1100, margin: "0 auto", padding: "60px 48px 50px" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <div style={{ width: 240, height: 260, borderRadius: 22, background: "linear-gradient(145deg,#ede9fe,#c4b5fd)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 86, border: "2.5px solid rgba(124,58,237,0.2)", boxShadow: "0 16px 48px rgba(109,40,217,0.14)", overflow: "hidden" }}>
              <img src="/images/profile.jpg" alt="Mui Rui Xin" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 900, fontSize: "1.65rem", color: "#7C3AED", textAlign: "center" }}>Mui Rui Xin</div>
            <div style={{ fontSize: "0.83rem", color: "#7a7a9a", textAlign: "center" }}>Year 2 Data Science Student</div>
            <div style={{ fontSize: "0.74rem", color: "#9b8ab8", textAlign: "center", fontFamily: "'DM Mono',monospace" }}>Selangor · MMU Cyberjaya</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 14, alignItems: "center" }}>
              <a href={`mailto:${PERSONAL.email}`} style={{ fontSize: "0.78rem", color: "#7C3AED", textDecoration: "none", transition: "all 0.2s", fontFamily: "'DM Mono',monospace" }} onMouseEnter={e => e.target.style.opacity = "0.7"} onMouseLeave={e => e.target.style.opacity = "1"}>{PERSONAL.email}</a>
              <a href={`https://linkedin.com/in/${PERSONAL.linkedin}`} target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.78rem", color: "#7C3AED", textDecoration: "none", transition: "all 0.2s", fontFamily: "'DM Mono',monospace" }} onMouseEnter={e => e.target.style.opacity = "0.7"} onMouseLeave={e => e.target.style.opacity = "1"}>{PERSONAL.linkedin}</a>
              <a href={`https://github.com/${PERSONAL.github}`} target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.78rem", color: "#7C3AED", textDecoration: "none", transition: "all 0.2s", fontFamily: "'DM Mono',monospace" }} onMouseEnter={e => e.target.style.opacity = "0.7"} onMouseLeave={e => e.target.style.opacity = "1"}>{PERSONAL.github}</a>
            </div>
          </div>
          <div>
            <div style={{ display: "flex", borderBottom: "1px solid #e5e0f5", marginBottom: 18, overflowX: "auto" }}>
              {[["statement","📄","About Me"],["resume","📋","Resume"],["cover","✉️","Cover Letter"],["certs","🎖️","Certificates"]].map(([id,ico,lbl]) => (
                <button key={id} className={`tb ${activeTab===id?"act":""}`} onClick={() => setActiveTab(id)}>{ico} {lbl}</button>
              ))}
            </div>
            <HoverCard style={{ background: "#fff", borderRadius: 16, padding: "24px 28px", border: "1px solid #ede9fe" }}>
              {activeTab === "statement" && (<><h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.1rem", marginBottom: 12, color: "#1a1a2e" }}>About Me</h3><p style={{ lineHeight: 1.85, color: "#444466", fontSize: "0.88rem" }}>{PERSONAL.statement}</p></>)}
              {activeTab === "resume" && (<><h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.1rem", marginBottom: 14, color: "#1a1a2e" }}>Resume</h3><div style={{ marginBottom: 18 }}><div style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#9b8ab8", marginBottom: 10 }}>Education</div>{EDUCATION.map(e => (<div key={e.degree} style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, flexWrap: "wrap", gap: 4 }}><div><div style={{ fontWeight: 600, fontSize: "0.86rem", color: "#1a1a2e" }}>{e.degree}</div><div style={{ fontSize: "0.79rem", color: "#7C3AED" }}>{e.school}</div></div><div style={{ textAlign: "right", fontSize: "0.74rem", color: "#7a7a9a", fontFamily: "'DM Mono',monospace" }}><div>{e.period}</div><div style={{ color: "#7C3AED", fontWeight: 600 }}>{e.cgpa}</div></div></div>))}</div><div style={{ marginBottom: 16 }}><div style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#9b8ab8", marginBottom: 8 }}>Top Certifications</div>{CERTS.slice(0, 3).map(c => <div key={c} style={{ fontSize: "0.81rem", color: "#444466", padding: "4px 0", borderBottom: "1px solid #f5f0ff" }}>• {c}</div>)}<div style={{ fontSize: "0.76rem", color: "#9b8ab8", marginTop: 5 }}>+{CERTS.length - 3} more certifications...</div></div><button onClick={() => setShowResume(true)} style={{ marginTop: 16, display: "inline-flex", alignItems: "center", gap: 6, color: "#7C3AED", fontWeight: 500, fontSize: "0.84rem", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", padding: 0 }}>📄 View Full Resume ›</button></>)}
              {activeTab === "cover" && (<><h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.1rem", marginBottom: 12, color: "#1a1a2e" }}>Cover Letter</h3><p style={{ lineHeight: 1.85, color: "#444466", fontSize: "0.88rem" }}>Cover letter for Data Analyst, Data Scientist, and Data Engineer internship roles. Focused on translating academic knowledge and hands-on project experience into practical, industry-ready solutions.</p><button style={{ marginTop: 16, display: "inline-flex", alignItems: "center", gap: 6, color: "#7C3AED", fontWeight: 500, fontSize: "0.84rem", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", padding: 0 }}>⬇ Download Cover Letter ›</button></>)}
              {activeTab === "certs" && (<><h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.1rem", marginBottom: 14, color: "#1a1a2e" }}>Certificates</h3><div style={{ display: "flex", flexDirection: "column", gap: 8 }}>{CERTS.map(c => <div key={c} style={{ display: "flex", alignItems: "center", gap: 9, padding: "9px 13px", background: "#f5f0ff", borderRadius: 9, fontSize: "0.83rem", color: "#444466" }}>🎖️ {c}</div>)}</div><a href="/certificates.pdf" download style={{ marginTop: 16, display: "inline-flex", alignItems: "center", gap: 6, color: "#7C3AED", fontWeight: 500, fontSize: "0.84rem", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", padding: 0, textDecoration: "none" }}>⬇ Download Certificates ›</a></>)}
            </HoverCard>
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" style={{ background: "#fff" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "clamp(40px, 8vw, 70px) clamp(20px, 5vw, 40px)" }}>
          <Reveal><SecHead plain="Technical" accent="Skills" sub="Tools and technologies I work with to turn data into decisions." /></Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "clamp(20px, 4vw, 40px)" }}>
            {SKILLS.map((sk, i) => (
              <Reveal key={sk.category} delay={i * 0.05}>
                <div>
                  <h3 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: "clamp(0.85rem, 2vw, 0.95rem)", color: "#7C3AED", marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.05em" }}>{sk.category}</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {sk.tags.map(t => <div key={t} style={{ fontSize: "0.88rem", color: "#555577", lineHeight: 1.6 }}>{t}</div>)}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── LEADERSHIP ── */}
      <section id="leadership">
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "clamp(40px, 8vw, 70px) clamp(20px, 5vw, 40px)" }}>
          <Reveal><SecHead plain="Leadership" accent="Experience" sub="Communities I've shaped and initiatives I've led." /></Reveal>
          {LEADERSHIP.map((item, i) => (
            <Reveal key={item.role} delay={i * 0.04}>
              <HoverCard style={{ ...cardStyle, cursor: "pointer" }}>
                <div onClick={() => setOpenLeader(openLeader === i ? -1 : i)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "0.88rem", color: "#1a1a2e" }}>{item.role}</div>
                    <div style={{ fontSize: "0.73rem", color: "#9b8ab8", marginTop: 2, fontFamily: "'DM Mono',monospace" }}>{item.year}</div>
                  </div>
                  <span style={{ color: "#9b8ab8", fontSize: 18, transition: "transform 0.3s", transform: openLeader === i ? "rotate(90deg)" : "none" }}>›</span>
                </div>
                {openLeader === i && (<ul style={{ marginTop: 14, paddingLeft: 50, display: "flex", flexDirection: "column", gap: 6 }}>{item.details.map(d => <li key={d} style={{ fontSize: "0.83rem", color: "#555577", lineHeight: 1.7, listStyleType: "disc" }}>{d}</li>)}</ul>)}
              </HoverCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── WORK ── */}
      <section id="work" style={{ background: "#fff" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "clamp(40px, 8vw, 70px) clamp(20px, 5vw, 40px)" }}>
          <Reveal><SecHead plain="Selected" accent="Work" sub="Projects where I turned raw data into real insight." /></Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 20 }}>
            {PROJECTS.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <div className="project-card" onClick={() => navigate(`/projects/${p.slug}`)} style={{ cursor: "pointer" }}>
                  <HoverCard style={{ background: "#fff", borderRadius: 18, border: "1px solid #ede9fe", overflow: "hidden", height: "100%" }}>
                    <div style={{ height: 150, background: p.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50 }}>{p.emoji}</div>
                    <div style={{ padding: "18px 20px 22px" }}>
                      <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: "0.97rem", marginBottom: 7, color: "#1a1a2e" }}>{p.title}</div>
                      <p style={{ fontSize: "0.8rem", color: "#555577", lineHeight: 1.7, marginBottom: 12 }}>{p.desc}</p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>{p.tags.map(t => <Tag key={t} label={t} />)}</div>
                      <div style={{ display: "flex", gap: 8, flexDirection: "column" }}>
                        <a href={p.codeLink} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} className="pl">View Code →</a>
                        <button className="pl" onClick={e => { e.stopPropagation(); navigate(`/projects/${p.slug}`); }}>View Project →</button>
                      </div>
                    </div>
                  </HoverCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact">
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "clamp(40px, 8vw, 70px) clamp(20px, 5vw, 40px)" }}>
          <Reveal><SecHead plain="Get in" accent="Touch" sub="I'm actively looking for data analyst, data scientist & data engineer internship opportunities." /></Reveal>
          <Reveal delay={0.1}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, maxWidth: 700, margin: "0 auto" }}>
              <HoverCard style={{ background: "#fff", borderRadius: 16, border: "1px solid #ede9fe", padding: "clamp(20px, 4vw, 28px) clamp(16px, 3vw, 24px)", textAlign: "center" }}>
                <div style={{ fontSize: "0.75rem", color: "#7a7a9a", marginBottom: 12, textTransform: "uppercase", fontWeight: 600, letterSpacing: "0.05em" }}>Email</div>
                <a href={`mailto:ruixinmui78@gmail.com`} style={{ fontSize: "0.82rem", color: "#7C3AED", fontWeight: 600, textDecoration: "none", transition: "color 0.2s", wordBreak: "break-word" }} onMouseEnter={e => e.target.style.color = "#a855f7"} onMouseLeave={e => e.target.style.color = "#7C3AED"}>ruixinmui78@gmail.com</a>
              </HoverCard>
              <HoverCard style={{ background: "#fff", borderRadius: 16, border: "1px solid #ede9fe", padding: "clamp(20px, 4vw, 28px) clamp(16px, 3vw, 24px)", textAlign: "center" }}>
                <div style={{ fontSize: "0.75rem", color: "#7a7a9a", marginBottom: 12, textTransform: "uppercase", fontWeight: 600, letterSpacing: "0.05em" }}>Phone</div>
                <a href={`tel:${PERSONAL.phone}`} style={{ fontSize: "0.82rem", color: "#7C3AED", fontWeight: 600, textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = "#a855f7"} onMouseLeave={e => e.target.style.color = "#7C3AED"}>{PERSONAL.phone}</a>
              </HoverCard>
              <HoverCard style={{ background: "#fff", borderRadius: 16, border: "1px solid #ede9fe", padding: "clamp(20px, 4vw, 28px) clamp(16px, 3vw, 24px)", textAlign: "center" }}>
                <div style={{ fontSize: "0.75rem", color: "#7a7a9a", marginBottom: 12, textTransform: "uppercase", fontWeight: 600, letterSpacing: "0.05em" }}>LinkedIn</div>
                <a href={`https://linkedin.com/in/${PERSONAL.linkedin}`} target="_blank" rel="noreferrer" style={{ fontSize: "0.82rem", color: "#7C3AED", fontWeight: 600, textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = "#a855f7"} onMouseLeave={e => e.target.style.color = "#7C3AED"}>View Profile</a>
              </HoverCard>
              <HoverCard style={{ background: "#fff", borderRadius: 16, border: "1px solid #ede9fe", padding: "clamp(20px, 4vw, 28px) clamp(16px, 3vw, 24px)", textAlign: "center" }}>
                <div style={{ fontSize: "0.75rem", color: "#7a7a9a", marginBottom: 12, textTransform: "uppercase", fontWeight: 600, letterSpacing: "0.05em" }}>GitHub</div>
                <a href={`https://github.com/${PERSONAL.github}`} target="_blank" rel="noreferrer" style={{ fontSize: "0.82rem", color: "#7C3AED", fontWeight: 600, textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = "#a855f7"} onMouseLeave={e => e.target.style.color = "#7C3AED"}>@{PERSONAL.github}</a>
              </HoverCard>
            </div>
          </Reveal>
        </div>
      </section>

      <footer style={{ textAlign: "center", padding: "20px", fontSize: "0.73rem", color: "#9b8ab8", borderTop: "1px solid #ede9fe", background: "#fff", fontFamily: "'DM Mono',monospace" }}>
        © 2026 Mui Rui Xin · ruixinmui78@gmail.com 
      </footer>
    </div>
  );
}

// ─── ROUTER WRAPPER ───────────────────────────────────────────────────────────
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/projects/manufacturing-dashboard" element={<ManufacturingDashboard />} />
        <Route path="/projects/cryptocurrency-analysis" element={<CryptocurrencyAnalysis />} />
        <Route path="/projects/scholarship-tracking" element={<ScholarshipTracking />} />
        <Route path="/projects/healthcare-ai-app" element={<HealthcareAIApp />} />
        <Route path="/projects/data-cleaning" element={<DataCleaning />} />
        <Route path="/projects/queue-simulator" element={<QueueSimulator />} />
        <Route path="/projects/bike-sales-dashboard" element={<BikeSalesDashboard />} />
      </Routes>
    </HashRouter>
  );
}
