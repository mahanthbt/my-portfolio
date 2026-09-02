import { useEffect, useRef, useState } from "react";
import "./App.css";

const data = {
  name: "Mahanth B T",
  title: "Full-Stack Developer",
  summary:
    "Information Science graduate who enjoys building practical web applications and exploring data-driven solutions. I work mainly with JavaScript, Python, SQL and the Pega Platform.",
  contact: {
    email: "mahanthgowdabt@gmail.com",
    phone: "+91 9110440550",
    linkedin: "https://www.linkedin.com/in/mahanthbt/",
    github: "https://github.com/mahanthbt",
  },
  skills: {
    Languages: ["Python", "Java", "JavaScript", "SQL"],
    Frontend: ["HTML5", "CSS3", "React.js", "Tailwind CSS"],
    Backend: ["Node.js", "Express.js", "REST APIs"],
    Databases: ["MySQL", "MongoDB"],
    "ML & Data": ["NumPy", "Pandas", "Scikit-learn", "TensorFlow", "PyTorch", "Keras", "EDA"],
    "Tools & CS": ["Git", "GitHub", "Postman", "Flask", "DSA", "OOP", "OS", "DBMS", "CN"],
  },
  experience: {
    role: "Pega Low-Code Developer Intern",
    company: "Atos",
    duration: "4 months",
    description:
      "Worked with the Pega Platform on basic application development and day-to-day development activities. Assisted the team with UI configuration, data validation, data transformations and business rules, along with testing, debugging and application support.",
    skills: ["Pega Platform", "Dev Studio", "Low-Code", "Data Validation", "Data Transforms", "Case Management"],
  },
  projects: [
    {
      number: "01",
      title: "Jobsy",
      type: "Full-Stack Job Portal",
      description:
        "A full-stack job portal built for recruiters and job seekers, with job posting, candidate search, applications and filtering.",
      highlights: [
        "Responsive React.js frontend",
        "REST APIs with Node.js and Express",
        "MongoDB schema design",
        "Role-based authentication and job filtering",
      ],
      stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    },
    {
      number: "02",
      title: "AI Interview Coach",
      type: "AI / Web Application",
      description:
        "A personal interview practice project designed to help candidates prepare with structured questions, responses and feedback.",
      highlights: [
        "Designed around an interview-focused user flow",
        "Built reusable web components",
        "Focused on practical candidate feedback",
        "Explored AI-assisted interview preparation",
      ],
      stack: ["Python", "AI", "Web Development"],
    },
    {
      number: "03",
      title: "Cancer Detection",
      type: "Computer Vision / ML",
      description:
        "A hybrid image-classification project combining EfficientNetV2 and Wavelet Scattering Transform for cancer tissue detection.",
      highlights: [
        "Trained on a 17,500-image dataset",
        "Achieved 90%+ classification accuracy",
        "Used Grad-CAM and LIME for explainability",
        "Integrated the model with Flask",
      ],
      stack: ["Python", "TensorFlow", "EfficientNetV2", "Flask"],
    },
  ],
  education: [
    {
      school: "M S Ramaiah University Of Applied Sciences",
      degree: "B.Tech in Information Science and Engineering",
      year: "2022 – 2026",
      score: "CGPA 8.5",
    },
    {
      school: "GJS and PU College",
      degree: "Pre-University Course (PUC)",
      year: "2020 – 2022",
      score: "92.8%",
    },
    {
      school: "Gnana Jyothi School",
      degree: "10th Standard",
      year: "2020",
      score: "84.6%",
    },
  ],
};

const NAV = ["About", "Experience", "Skills", "Projects", "Education", "Contact"];

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function ExternalLink({ href, children, className = "" }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV.map((item) => document.getElementById(item.toLowerCase()));
      const current = sections
        .filter(Boolean)
        .map((section) => ({ id: section.id, top: Math.abs(section.getBoundingClientRect().top - 110) }))
        .sort((a, b) => a.top - b.top)[0];
      if (current) setActive(current.id.charAt(0).toUpperCase() + current.id.slice(1));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMenuOpen(false);
  };

  return (
    <main>
      <header className="site-header">
        <button className="brand" onClick={() => scrollTo("About")} aria-label="Go to top">
          MB<span>.</span>
        </button>
        <button className="menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation">
          <span /> <span />
        </button>
        <nav className={`nav ${menuOpen ? "open" : ""}`}>
          {NAV.map((item) => (
            <button
              key={item}
              className={active === item ? "active" : ""}
              onClick={() => scrollTo(item)}
            >
              {item}
            </button>
          ))}
        </nav>
        <ExternalLink href={data.contact.github} className="header-link">GitHub ↗</ExternalLink>
      </header>

      <section id="about" className="hero section-wrap">
        <div className="hero-copy">
          <Reveal>
            <p className="eyebrow"><span>01</span> About me</p>
            <h1>Building things<br /><em>that are useful.</em></h1>
            <p className="hero-text">{data.summary}</p>
            <div className="hero-actions">
              <button className="button button-dark" onClick={() => scrollTo("Projects")}>See my work <span>↓</span></button>
              <button className="text-button" onClick={() => scrollTo("Contact")}>Let's talk ↗</button>
            </div>
          </Reveal>
        </div>
        <Reveal delay={120} className="hero-side">
          <div className="profile-card">
            <div className="profile-top"><span>AVAILABLE FOR OPPORTUNITIES</span><i /></div>
            <div className="initials">MBT</div>
            <div className="profile-bottom">
              <strong>{data.name}</strong>
              <span>Developer · Bengaluru</span>
            </div>
          </div>
          <div className="hero-note">Currently interested in software development, Pega and data-driven applications.</div>
        </Reveal>
      </section>

      <section id="experience" className="section-wrap section">
        <Reveal>
          <p className="eyebrow"><span>02</span> Experience</p>
          <div className="experience-card">
            <div className="experience-meta">
              <span className="period">4 MONTHS</span>
              <span>Internship</span>
            </div>
            <div className="experience-main">
              <div className="experience-heading">
                <div>
                  <h2>{data.experience.role}</h2>
                  <p>{data.experience.company}</p>
                </div>
                <span className="experience-mark">PEGA</span>
              </div>
              <p className="body-copy">{data.experience.description}</p>
              <div className="tag-row">
                {data.experience.skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="skills" className="section-wrap section">
        <Reveal>
          <p className="eyebrow"><span>03</span> Toolkit</p>
          <h2 className="section-title">What I work with</h2>
        </Reveal>
        <div className="skills-list">
          {Object.entries(data.skills).map(([category, items], index) => (
            <Reveal key={category} delay={index * 50} className="skill-row">
              <h3>{category}</h3>
              <div className="tag-row">{items.map((item) => <span key={item}>{item}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="projects" className="section-wrap section">
        <Reveal>
          <p className="eyebrow"><span>04</span> Selected work</p>
          <h2 className="section-title">Projects I’ve built</h2>
        </Reveal>
        <div className="projects">
          {data.projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 80} className="project-row">
              <div className="project-number">{project.number}</div>
              <div className="project-content">
                <div className="project-heading">
                  <div>
                    <p className="project-type">{project.type}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <span className="arrow">↗</span>
                </div>
                <p className="body-copy">{project.description}</p>
                <ul>
                  {project.highlights.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <div className="tag-row">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="education" className="section-wrap section">
        <Reveal>
          <p className="eyebrow"><span>05</span> Education</p>
          <h2 className="section-title">Academic background</h2>
        </Reveal>
        <div className="education-list">
          {data.education.map((item, index) => (
            <Reveal key={item.school} delay={index * 70} className="education-row">
              <span className="education-year">{item.year}</span>
              <div>
                <h3>{item.school}</h3>
                <p>{item.degree}</p>
              </div>
              <strong>{item.score}</strong>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contact" className="contact section-wrap section">
        <Reveal>
          <p className="eyebrow"><span>06</span> Contact</p>
          <h2 className="contact-title">Have a project,<br /><em>opportunity or idea?</em></h2>
          <p className="body-copy contact-copy">I’m always open to conversations about software development and interesting projects.</p>
        </Reveal>
        <Reveal delay={100} className="contact-grid">
          <ExternalLink href={`mailto:${data.contact.email}`} className="contact-link">
            <span>Email</span><strong>{data.contact.email}</strong><b>↗</b>
          </ExternalLink>
          <ExternalLink href={`tel:${data.contact.phone.replace(/\s/g, "")}`} className="contact-link">
            <span>Phone</span><strong>{data.contact.phone}</strong><b>↗</b>
          </ExternalLink>
          <ExternalLink href={data.contact.linkedin} className="contact-link">
            <span>LinkedIn</span><strong>linkedin.com/in/mahanth-b-t</strong><b>↗</b>
          </ExternalLink>
          <ExternalLink href={data.contact.github} className="contact-link">
            <span>GitHub</span><strong>github.com/mahanthbt</strong><b>↗</b>
          </ExternalLink>
        </Reveal>
      </section>

      <footer className="footer section-wrap">
        <span>© {new Date().getFullYear()} Mahanth B T</span>
        <span>Designed & built with React</span>
      </footer>
    </main>
  );
}
