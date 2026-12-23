import { useState, useEffect } from "react";
import { motion } from "framer-motion";

import {
  Code as Github,
  Users as Linkedin,
  Download,
  ArrowUpRight,
  ArrowDown,
  Menu,
  X,
  Sun,
  Moon,
  MapPin,
  GraduationCap,
  Briefcase,
  BrainCircuit,
  ShieldCheck,
  Globe,
  Code2,
  FileText,
  ChevronRight,
  Cpu,
  Server,
} from "lucide-react";

import {
  personalInfo,
  experience,
  education,
  projects,
  skills,
  navigation,
} from "./data/portfolio";

import "./index.css";

const projectIcons = [BrainCircuit, ShieldCheck, Globe];

const skillIcons = [Code2, BrainCircuit, Cpu, Server, Globe];

function SectionHeading({
  number,
  title,
  subtitle,
}: {
  number: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <div className="tags">
      {items.map((item) => (
        <span className="tag" key={item}>
          {item}
        </span>
      ))}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") !== "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      darkMode ? "dark" : "light"
    );

    localStorage.setItem(
      "theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  return (
    <>
      {/* Navigation */}

      <header className="navbar">
        <div className="nav-container">
          <a href="#home" className="logo">
            AS<span>.</span>
          </a>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              className="icon-button"
              aria-label="Toggle color theme"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <button
              className="icon-button mobile-menu"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}

        <section id="home" className="hero">
          <div className="hero-glow" />

          <div className="container hero-grid">
            <motion.div
              className="hero-content"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="availability">
                <span className="status-dot" />
                {personalInfo.availability}
              </div>

              <p className="hero-intro">Hello, I'm</p>

              <h1>{personalInfo.name}</h1>

              <h2 className="hero-title">
                {personalInfo.title}
              </h2>

              <p className="hero-description">
                Master's student in Computer Engineering at
                San José State University and two-time Cisco
                Software Engineering Intern. Passionate about
                building intelligent systems and optimizing
                computational performance.
              </p>

              <div className="location">
                <MapPin size={17} />
                {personalInfo.location}
              </div>

              <div className="button-group">
                <a href="#projects" className="button primary">
                  Explore Projects
                  <ArrowUpRight size={18} />
                </a>

                <a
                  href={personalInfo.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="button secondary"
                >
                  <Download size={18} />
                  Resume
                </a>
              </div>

              {/* Prominent GitHub and LinkedIn Buttons */}

              <div className="social-links">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="social-button github-button"
                >
                  <Github size={22} />
                  <span>GitHub</span>
                  <ArrowUpRight size={16} />
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="social-button linkedin-button"
                >
                  <Linkedin size={22} />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.div>

            <motion.div
              className="profile-container"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
            >
              <div className="profile-frame">
                <img
                  src={personalInfo.profileImage}
                  alt="Ahmed Sabzwari"
                  className="profile-image"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              </div>

              <div className="profile-label">
                <GraduationCap size={22} />
                <div>
                  <strong>M.S. Computer Engineering</strong>
                  <p>San José State University</p>
                </div>
              </div>
            </motion.div>
          </div>

          <a
            href="#about"
            className="scroll-indicator"
            aria-label="Scroll to about section"
          >
            <ArrowDown size={20} />
          </a>
        </section>

        {/* About */}

        <section id="about" className="section">
          <div className="container">
            <SectionHeading
              number="01"
              title="About Me"
              subtitle="Engineering intelligent and efficient systems."
            />

            <div className="about-grid">
              <div className="panel about-panel">
                <p>{personalInfo.about}</p>

                <p>
                  My technical interests span autonomous AI
                  agents, deep learning, machine learning
                  infrastructure, GPU computing, embedded
                  systems, and software engineering.
                </p>

                <Tags
                  items={[
                    "Artificial Intelligence",
                    "Machine Learning",
                    "GPU Computing",
                    "Software Engineering",
                    "ML Infrastructure",
                  ]}
                />
              </div>

              <div className="stats-grid">
                {[
                  ["2×", "Cisco Internships"],
                  [String(projects.length), "Featured Projects"],
                  ["2028", "Expected M.S. Graduation"],
                  ["8×", "CI/CD Speedup at Cisco"],
                ].map(([value, label]) => (
                  <div className="stat-card" key={label}>
                    <strong>{value}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}

        <section id="experience" className="section alternate">
          <div className="container">
            <SectionHeading
              number="02"
              title="Experience"
              subtitle="Professional software engineering experience."
            />

            <div className="timeline">
              {experience.map((job, index) => (
                <motion.article
                  className="timeline-card panel"
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="timeline-icon">
                    <Briefcase size={23} />
                  </div>

                  <div className="card-header">
                    <div>
                      <h3>{job.role}</h3>
                      <h4>{job.company}</h4>
                    </div>

                    <span className="period">{job.period}</span>
                  </div>

                  <div className="location">
                    <MapPin size={15} />
                    {job.location}
                  </div>

                  <ul className="feature-list">
                    {job.description.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <Tags items={job.technologies} />
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}

        <section id="education" className="section">
          <div className="container">
            <SectionHeading
              number="03"
              title="Education"
              subtitle="Academic foundations in computer engineering."
            />

            <div className="education-grid">
              {education.map((school, index) => (
                <article
                  className="panel education-card"
                  key={index}
                >
                  <div className="card-icon">
                    <GraduationCap size={28} />
                  </div>

                  <span className="period">
                    {school.period}
                  </span>

                  <h3>{school.degree}</h3>
                  <h4>{school.university}</h4>

                  <div className="location">
                    <MapPin size={15} />
                    {school.location}
                  </div>

                  <h5>Relevant Coursework</h5>

                  <Tags items={school.coursework} />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}

        <section id="projects" className="section alternate">
          <div className="container">
            <SectionHeading
              number="04"
              title="Featured Projects"
              subtitle="Artificial intelligence, research, and software engineering."
            />

            <div className="projects-grid">
              {projects.map((project, index) => {
                const Icon = projectIcons[index] || Code2;

                return (
                  <motion.article
                    className="panel project-card"
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    {project.image && (
                      <div className="project-image-container">
                        <img
                          src={project.image}
                          alt={project.name}
                          loading="lazy"
                          onError={(event) => {
                            if (event.currentTarget.parentElement) {
                              event.currentTarget.parentElement.style.display =
                                "none";
                            }
                          }}
                        />
                      </div>
                    )}

                    <div className="project-body">
                      <div className="project-top">
                        <div className="card-icon">
                          <Icon size={26} />
                        </div>

                        <span className="period">
                          {project.period}
                        </span>
                      </div>

                      <span className="project-category">
                        {project.category}
                      </span>

                      <h3>{project.name}</h3>

                      <p className="project-description">
                        {project.description}
                      </p>

                      <div className="project-metrics">
                        {project.metrics.map((metric) => (
                          <div
                            className="project-metric"
                            key={metric.label}
                          >
                            <strong>{metric.value}</strong>
                            <span>{metric.label}</span>
                          </div>
                        ))}
                      </div>

                      {project.id === "deepresearch" && (
                        <p className="metric-note">
                          GPU metrics: NVIDIA T4, batch size 32.
                          Speedup is relative to GPU FP32.
                        </p>
                      )}

                      {project.id === "casus" && (
                        <p className="metric-note">
                          Metrics represent senior project team results.
                        </p>
                      )}

                      <h5>Implementation Highlights</h5>

                      <ul className="feature-list">
                        {project.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>

                      <Tags items={project.technologies} />

                      <div className="project-actions">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="button github-button"
                          >
                            <Github size={18} />
                            View GitHub Repository
                            <ArrowUpRight size={16} />
                          </a>
                        )}

                        {project.document && (
                          <a
                            href={project.document}
                            target="_blank"
                            rel="noreferrer"
                            className="button secondary"
                          >
                            <FileText size={18} />
                            View Project Poster
                            <ArrowUpRight size={16} />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            <a
              className="more-projects"
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
            >
              View more projects on GitHub
              <ChevronRight size={19} />
            </a>
          </div>
        </section>

        {/* Skills */}

        <section id="skills" className="section">
          <div className="container">
            <SectionHeading
              number="05"
              title="Technical Skills"
              subtitle="Technologies and engineering domains."
            />

            <div className="skills-grid">
              {skills.map((group, index) => {
                const Icon = skillIcons[index] || Code2;

                return (
                  <article
                    className="panel skill-card"
                    key={group.category}
                  >
                    <div className="card-icon">
                      <Icon size={25} />
                    </div>

                    <h3>{group.category}</h3>
                    <Tags items={group.items} />
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact */}

        <section id="contact" className="section alternate">
          <div className="container contact-container">
            <SectionHeading
              number="06"
              title="Let's Connect"
              subtitle="Open to Summer 2027 internship opportunities."
            />

            <p>
              I'm interested in AI/ML engineering, software
              engineering, ML infrastructure, and GPU computing
              opportunities. Feel free to connect with me.
            </p>

            <div className="button-group contact-buttons">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="button linkedin-button"
              >
                <Linkedin size={20} />
                Connect on LinkedIn
                <ArrowUpRight size={16} />
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="button github-button"
              >
                <Github size={20} />
                View GitHub
                <ArrowUpRight size={16} />
              </a>

              <a
                href={personalInfo.resume}
                target="_blank"
                rel="noreferrer"
                className="button secondary"
              >
                <Download size={20} />
                Resume
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}

      <footer className="footer">
        <div className="container footer-content">
          <a href="#home" className="logo">
            AS<span>.</span>
          </a>

          <p>
            © {new Date().getFullYear()} Ahmed Sabzwari.
          </p>

          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}

export default App;