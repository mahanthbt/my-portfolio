import { useState, useEffect, useRef } from "react";

const data = {
  name: "Mahanth B T",
  title: "Full-Stack Developer & Data Science Enthusiast",
  summary:
    "B.Tech Information Science student with a strong foundation in CS fundamentals. Experienced in building web applications and data-driven solutions using the MERN stack, Python, and SQL.",
  contact: {
    email: "mahanthgowdabt@gmail.com",
    phone: "+91 9110440550",
    linkedin: "linkedin",
    github: "github",
  },
  skills: {
    "Languages": ["Python", "Java", "JavaScript", "SQL"],
    "Frontend": ["HTML5", "CSS3", "React.js", "Tailwind CSS"],
    "Backend": ["Node.js", "Express.js", "RESTful APIs"],
    "Databases": ["MySQL", "MongoDB"],
    "ML & Data Science": ["NumPy", "Pandas", "Scikit-learn", "TensorFlow", "PyTorch", "Keras", "EDA"],
    "Tools & Concepts": ["Git", "GitHub", "Postman", "Flask", "DSA", "OOPs", "OS", "DBMS", "CN"],
  },
  projects: [
    {
      title: "Cancer Detection Using Histopathological Images",
      stack: ["Python", "TensorFlow", "EfficientNetV2", "Wavelet Scattering Transform", "Flask"],
      description:
        "Hybrid CNN-based image classification model combining EfficientNetV2 and Wavelet Scattering Transform for accurate cancer tissue detection.",
      highlights: [
        "Trained on 17,500-image dataset with 90%+ classification accuracy",
        "Built full preprocessing and feature engineering pipeline",
        "Integrated Grad-CAM and LIME for explainable AI insights",
        "Deployed via Flask for real-time web-based classification",
      ],
      icon: "🧬",
      accent: "#ff6b6b",
    },
    {
      title: "Jobsy – Full-Stack Job Portal",
      stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
      description:
        "Scalable full-stack job portal enabling job posting, candidate search, and application management for recruiters and job seekers.",
      highlights: [
        "Built responsive React.js frontend with cross-device compatibility",
        "Designed RESTful APIs with Node.js & Express.js",
        "Integrated MongoDB with structured schema design",
        "Implemented role-based authentication and job filtering",
      ],
      icon: "💼",
      accent: "#4ecdc4",
    },
  ],
  education: [
    {
      school: "M S Ramaiah University Of Applied Sciences",
      degree: "B.Tech in Information Science and Engineering",
      year: "2022 – 2026",
      score: "CGPA: 8.3",
      icon: "🎓",
    },
    {
      school: "GJS and PU College",
      degree: "Pre-University Course (PUC)",
      year: "2020 – 2022",
      score: "92.8%",
      icon: "📚",
    },
    {
      school: "Gnana Jyothi School",
      degree: "10th Standard",
      year: "2020",
      score: "84.6%",
      icon: "🏫",
    },
  ],
};

const NAV = ["About", "Skills", "Projects", "Education", "Contact"];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMenuOpen(false);
  };

  return (
    <div style={{ fontFamily: "'Syne', sans-serif", background: "#080b14", color: "#e8eaf0", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #080b14; }
        ::-webkit-scrollbar-thumb { background: #2a6cff; border-radius: 2px; }
        html { scroll-behavior: smooth; }
        .nav-link { position: relative; cursor: pointer; font-size: 0.85rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #8892b0; transition: color 0.2s; padding: 4px 0; }
        .nav-link:hover, .nav-link.active { color: #e8eaf0; }
        .nav-link::after { content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 2px; background: #2a6cff; transition: width 0.25s; }
        .nav-link.active::after, .nav-link:hover::after { width: 100%; }
        .btn { display: inline-flex; align-items: center; gap: 8px; padding: 12px 28px; border-radius: 6px; font-family: 'Syne', sans-serif; font-weight: 700; font-size: 0.875rem; letter-spacing: 0.05em; cursor: pointer; border: none; transition: all 0.2s; text-transform: uppercase; }
        .btn-primary { background: #2a6cff; color: #fff; }
        .btn-primary:hover { background: #4080ff; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(42,108,255,0.35); }
        .btn-outline { background: transparent; color: #e8eaf0; border: 1.5px solid rgba(255,255,255,0.2); }
        .btn-outline:hover { border-color: #2a6cff; color: #2a6cff; transform: translateY(-2px); }
        .tag { display: inline-block; padding: 3px 10px; border-radius: 4px; font-family: 'JetBrains Mono', monospace; font-size: 0.72rem; font-weight: 500; background: rgba(42,108,255,0.12); color: #6ea3ff; border: 1px solid rgba(42,108,255,0.2); }
        .card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07); border-radius: 16px; padding: 32px; transition: border-color 0.25s, box-shadow 0.25s, transform 0.25s; }
        .card:hover { border-color: rgba(42,108,255,0.3); box-shadow: 0 8px 40px rgba(42,108,255,0.1); transform: translateY(-3px); }
        .section-label { font-family: 'JetBrains Mono', monospace; font-size: 0.75rem; font-weight: 500; color: #2a6cff; letter-spacing: 0.15em; text-transform: uppercase; display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
        .section-label::after { content: ''; flex: 1; height: 1px; background: rgba(42,108,255,0.25); max-width: 200px; }
        .section-title { font-size: clamp(2rem, 4vw, 3rem); font-weight: 800; line-height: 1.1; }
        .highlight { color: #2a6cff; }
        .glow { text-shadow: 0 0 40px rgba(42,108,255,0.5); }
        .noise-bg { position: fixed; inset: 0; pointer-events: none; z-index: 0; opacity: 0.025; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E"); background-size: 200px; }
        .skill-bar-wrap { height: 4px; background: rgba(255,255,255,0.06); border-radius: 2px; overflow: hidden; }
        .skill-bar { height: 100%; border-radius: 2px; background: linear-gradient(90deg, #2a6cff, #6ea3ff); }
        .project-accent-line { width: 40px; height: 3px; border-radius: 2px; margin-bottom: 20px; }
        .edu-dot { width: 12px; height: 12px; border-radius: 50%; background: #2a6cff; box-shadow: 0 0 12px rgba(42,108,255,0.6); flex-shrink: 0; margin-top: 6px; }
        .edu-line { width: 1px; background: rgba(42,108,255,0.2); flex: 1; min-height: 40px; margin: 6px auto; }
        .contact-item { display: flex; align-items: center; gap: 16px; padding: 16px 20px; border-radius: 10px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); transition: all 0.2s; }
        .contact-item:hover { background: rgba(42,108,255,0.08); border-color: rgba(42,108,255,0.3); }
        .contact-icon { width: 40px; height: 40px; border-radius: 8px; background: rgba(42,108,255,0.15); display: flex; align-items: center; justify-content: center; font-size: 1.1rem; flex-shrink: 0; }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .projects-grid { grid-template-columns: 1fr !important; }
          .skills-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <div className="noise-bg" />

      {/* Ambient blobs */}
      <div style={{ position: "fixed", top: "-200px", right: "-200px", width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle, rgba(42,108,255,0.08) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: "-200px", left: "-200px", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle, rgba(78,205,196,0.06) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 40px",
        background: scrolled ? "rgba(8,11,20,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
        transition: "all 0.3s",
        display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px",
      }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: "1rem", color: "#2a6cff" }}>
          {"<MBT />"}
        </div>
        <div style={{ display: "flex", gap: "32px" }} className="desktop-nav">
          {NAV.map((n) => (
            <span key={n} className={`nav-link ${active === n ? "active" : ""}`} onClick={() => scrollTo(n)}>{n}</span>
          ))}
        </div>
        <button className="btn btn-primary" style={{ padding: "8px 18px", fontSize: "0.75rem" }} onClick={() => scrollTo("Contact")}>
          Hire Me
        </button>
      </nav>

      <div style={{ position: "relative", zIndex: 1 }}>

        {/* HERO */}
        <section id="about" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "100px 40px 60px", maxWidth: "1200px", margin: "0 auto" }}>
          <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "80px", alignItems: "center", width: "100%" }}>
            <div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.8rem", color: "#4ecdc4", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ display: "inline-block", width: "32px", height: "1px", background: "#4ecdc4" }} />
                Hello, I'm
              </div>
              <h1 className="glow" style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)", fontWeight: 800, lineHeight: 1.0, marginBottom: "16px" }}>
                Mahanth<br /><span className="highlight">B T</span>
              </h1>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "clamp(0.9rem, 2vw, 1.1rem)", color: "#8892b0", marginBottom: "28px", fontWeight: 300 }}>
                Full-Stack Developer&nbsp;&nbsp;<span style={{ color: "#2a6cff" }}>×</span>&nbsp;&nbsp;Data Science Enthusiast
              </div>
              <p style={{ fontSize: "1rem", color: "#8892b0", lineHeight: 1.8, maxWidth: "560px", marginBottom: "40px" }}>
                {data.summary}
              </p>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <button className="btn btn-primary" onClick={() => scrollTo("Projects")}>View Projects →</button>
                <button className="btn btn-outline" onClick={() => scrollTo("Contact")}>Get in Touch</button>
              </div>
            </div>

            {/* Avatar card */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <div style={{
                width: "320px", height: "380px", borderRadius: "24px", position: "relative",
                background: "linear-gradient(135deg, rgba(42,108,255,0.15) 0%, rgba(78,205,196,0.08) 100%)",
                border: "1px solid rgba(42,108,255,0.25)",
                display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "16px",
                boxShadow: "0 32px 80px rgba(42,108,255,0.15)",
              }}>
                <div style={{ fontSize: "5rem" }}>👨‍💻</div>
                <div style={{ textAlign: "center", padding: "0 24px" }}>
                  <div style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: "6px" }}>Mahanth B T</div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem", color: "#4ecdc4" }}>ISE • MSRUAS • Bengaluru</div>
                </div>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center", padding: "0 20px" }}>
                  {["MERN", "Python", "ML"].map(t => <span key={t} className="tag">{t}</span>)}
                </div>
                {/* Animated border glow */}
                <div style={{ position: "absolute", inset: "-1px", borderRadius: "25px", background: "linear-gradient(135deg, rgba(42,108,255,0.4), transparent, rgba(78,205,196,0.3))", zIndex: -1, animation: "spin 6s linear infinite" }} />
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" style={{ padding: "100px 40px", maxWidth: "1200px", margin: "0 auto" }}>
          <FadeIn>
            <div className="section-label">02. Technical Arsenal</div>
            <h2 className="section-title" style={{ marginBottom: "60px" }}>Skills &amp; <span className="highlight">Technologies</span></h2>
          </FadeIn>
          <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "24px" }}>
            {Object.entries(data.skills).map(([cat, items], i) => (
              <FadeIn key={cat} delay={i * 80}>
                <div className="card" style={{ padding: "28px" }}>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem", color: "#2a6cff", marginBottom: "16px", letterSpacing: "0.1em" }}>// {cat}</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {items.map(s => <span key={s} className="tag">{s}</span>)}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" style={{ padding: "100px 40px", maxWidth: "1200px", margin: "0 auto" }}>
          <FadeIn>
            <div className="section-label">03. Featured Work</div>
            <h2 className="section-title" style={{ marginBottom: "60px" }}>Selected <span className="highlight">Projects</span></h2>
          </FadeIn>
          <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "28px" }}>
            {data.projects.map((p, i) => (
              <FadeIn key={p.title} delay={i * 120}>
                <div className="card" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                  <div className="project-accent-line" style={{ background: p.accent }} />
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "16px", marginBottom: "16px" }}>
                    <div style={{ fontSize: "2rem" }}>{p.icon}</div>
                    <h3 style={{ fontSize: "1.15rem", fontWeight: 700, lineHeight: 1.3 }}>{p.title}</h3>
                  </div>
                  <p style={{ color: "#8892b0", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "20px" }}>{p.description}</p>
                  <ul style={{ marginBottom: "24px", paddingLeft: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "8px", flex: 1 }}>
                    {p.highlights.map((h, idx) => (
                      <li key={idx} style={{ display: "flex", gap: "10px", fontSize: "0.875rem", color: "#8892b0" }}>
                        <span style={{ color: p.accent, flexShrink: 0, marginTop: "2px" }}>▸</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "20px" }}>
                    {p.stack.map(s => <span key={s} className="tag" style={{ borderColor: `${p.accent}30`, color: p.accent, background: `${p.accent}10` }}>{s}</span>)}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" style={{ padding: "100px 40px", maxWidth: "1200px", margin: "0 auto" }}>
          <FadeIn>
            <div className="section-label">04. Academic Journey</div>
            <h2 className="section-title" style={{ marginBottom: "60px" }}>Education & <span className="highlight">Background</span></h2>
          </FadeIn>
          <div style={{ maxWidth: "720px" }}>
            {data.education.map((e, i) => (
              <FadeIn key={e.school} delay={i * 100}>
                <div style={{ display: "flex", gap: "24px", marginBottom: i < data.education.length - 1 ? "0" : "0" }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div className="edu-dot" />
                    {i < data.education.length - 1 && <div className="edu-line" />}
                  </div>
                  <div className="card" style={{ flex: 1, marginBottom: "20px", padding: "24px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "8px", marginBottom: "8px" }}>
                      <h3 style={{ fontWeight: 700, fontSize: "1rem" }}>{e.school}</h3>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem", color: "#8892b0" }}>{e.year}</span>
                    </div>
                    <div style={{ color: "#8892b0", fontSize: "0.9rem", marginBottom: "10px" }}>{e.degree}</div>
                    <span className="tag" style={{ background: "rgba(42,108,255,0.15)", color: "#6ea3ff" }}>{e.score}</span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{ padding: "100px 40px 140px", maxWidth: "1200px", margin: "0 auto" }}>
          <FadeIn>
            <div className="section-label">05. Get In Touch</div>
            <h2 className="section-title" style={{ marginBottom: "16px" }}>Let's <span className="highlight">Connect</span></h2>
            <p style={{ color: "#8892b0", fontSize: "1rem", lineHeight: 1.7, maxWidth: "500px", marginBottom: "48px" }}>
              I'm currently open to internship and full-time opportunities. Feel free to reach out!
            </p>
          </FadeIn>
          <FadeIn delay={100}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px", maxWidth: "720px" }}>
              {[
                { icon: "📧", label: "Email", value: data.contact.email, href: `mailto:${data.contact.email}` },
                { icon: "📱", label: "Phone", value: data.contact.phone, href: `tel:${data.contact.phone}` },
                { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/mahanth", href: "#" },
                { icon: "🐙", label: "GitHub", value: "github.com/mahanthbt", href: "#" },
              ].map((c) => (
                <a key={c.label} href={c.href} style={{ textDecoration: "none", color: "inherit" }}>
                  <div className="contact-item">
                    <div className="contact-icon">{c.icon}</div>
                    <div>
                      <div style={{ fontSize: "0.72rem", color: "#8892b0", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.08em", marginBottom: "2px" }}>{c.label}</div>
                      <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>{c.value}</div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* FOOTER */}
        <footer style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "32px 40px", textAlign: "center" }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.8rem", color: "#4a5568" }}>
            Designed &amp; Built by <span style={{ color: "#2a6cff" }}>Mahanth B T</span>
          </div>
        </footer>
      </div>
    </div>
  );
}