import { useEffect, useState } from "react";
import { SmokeyFluidCursor } from "react-smokey-fluid-cursor";
import profilePhoto from "./vijetha-profile.jpg";

const fluidConfig = {
  position: "fixed",
  zIndex: 0,
  pointerEvents: false,
  transparent: true,
  palette: [
    "#62e5dc",
    "#79b6ff",
    "#a68bff",
    "#e77ad8",
    "#ffb5ca",
    "#ffe08b",
    "#a5edaa",
  ],
  colorIntensity: 0.28,
  colorUpdateSpeed: 10,
  simResolution: 128,
  dyeResolution: 1440,
  densityDissipation: 0.5,
  velocityDissipation: 3,
  pressure: 0.1,
  pressureIteration: 20,
  curl: 3,
  splatRadius: 0.2,
  splatForce: 6000,
  shading: true,
  maxDpr: 1.5,
  pauseOnHidden: true,
  respectReducedMotion: true,
};

const projects = [
  {
    number: "01",
    title: "ASI Events Planner",
    category: "LIVE WEB APP",
    description:
      "A student-first event discovery experience with searchable listings, category filters, saved events, and an organizer workspace.",
    tech: ["React", "JavaScript", "Tailwind CSS", "Vite"],
    live: "https://asi-events-planner.vercel.app/",
    code: "https://github.com/vijetha-cs/asi-events-planner",
    art: "events",
  },
  {
    number: "02",
    title: "LinkLens",
    category: "SECURITY EDUCATION",
    description:
      "A phishing-link safety simulator that explains URL warning signs so people can learn what to check before clicking.",
    tech: ["React", "JavaScript", "Node.js", "REST API"],
    live: "https://linklens-livid.vercel.app",
    code: "https://github.com/vijetha-cs/LinkLens",
    art: "linklens",
  },

  {
    number: "03",
    title: "Vibe Hub",
    category: "FULL-STACK · HACKATHON",
    description:
      "A real-time social platform built at MarinaHacks 6.0 that helps students connect through shared interests, discover activities, organize meetups, and participate in group chats.",
    tech: ["JavaScript", "Node.js", "Express.js", "Socket.io", "SQLite"],
    code: "https://github.com/vijetha-cs/Vibe-Hub",
    art: "social",
  },

  {
    number: "04",
    title: "K's Bakery Website",
    category: "WORDPRESS WEBSITE",
    description:
      "Built a bakery website using WordPress’s block editor and a site-export theme, then deployed it on InfinityFree.",
    tech: ["WordPress", "Gutenberg", "HTML", "CSS", "InfinityFree"],
    live: "https://ksbakery.infinityfreeapp.com/",
    art: "wordpress",
  },

  {
    number: "05",
    title: "AI Contract Risk Analyzer",
    category: "APPLIED AI · NLP",
    description:
      "An AI-powered contract analysis tool that identifies risky legal clauses, classifies their severity, and supports automated document review through NLP and risk scoring.",
    tech: ["Python", "NLP", "Gradio", "Hugging Face"],
    code: "https://github.com/vijetha-cs/AI-Contract-Risk-Analyzer",
    art: "risk",
  },

  {
    number: "06",
    title: "Livestream Interaction ETL",
    category: "DATA PIPELINE",
    description:
      "A Python and SQL pipeline that cleans livestream interaction data, validates records, and logs rejected rows with reasons.",
    tech: ["Python", "SQL", "SQLite", "Validation"],
    code: "https://github.com/vijetha-cs/Livestream-Interaction-ETL-Pipeline",
    art: "pipeline",
  },

  {
    number: "07",
    title: "SmartTune",
    category: "AI PROJECT",
    description:
      "A music recommendation project exploring personalized discovery and a friendly listening experience.",
    tech: ["Python", "AI", "Product Design"],
    code: "https://github.com/vijetha-cs/smart_tune_ai",
    art: "music",
  },
];

const skillGroups = [
  {
    title: "Frontend",
    skills: [
      "React",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Responsive design",
    ],
  },
  {
    title: "Backend & CMS",
    skills: ["Node.js", "Express", "REST APIs", "PHP", "WordPress", "Drupal"],
  },
  {
    title: "Data & research",
    skills: [
      "Python",
      "SQL",
      "SQLite",
      "ETL",
      "Data validation",
      "Machine learning",
    ],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Vite", "VS Code", "Vercel", "GitHub Actions"],
  },
];

const timeline = [
  {
    label: "NOW",
    title: "Building for the web",
    text: "Creating student-focused web experiences and learning how good ideas move from a sketch to a deployed product.",
  },
  {
    label: "RECENT",
    title: "Projects with a purpose",
    text: "Built ASI Events Planner and LinkLens to practice accessible interfaces, useful features, and clear explanations.",
  },
  {
    label: "ONGOING",
    title: "Learning through research",
    text: "Exploring data quality, machine learning, and image-patch aggregation through academic and personal projects.",
  },
];

const navItems = [
  { name: "About", href: "#about", icon: "smile", color: "teal" },
  { name: "Projects", href: "#projects", icon: "briefcase", color: "green" },
  {
    name: "GitHub",
    href: "https://github.com/vijetha-cs",
    icon: "github",
    color: "purple",
    external: true,
  },
  { name: "Journey", href: "#journey", icon: "journey", color: "pink" },
  { name: "Contact", href: "#contact", icon: "contact", color: "gold" },
];

function Icon({ name, size = 18 }) {
  const paths = {
    smile: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <path d="M9 9h.01M15 9h.01" />
      </>
    ),
    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
      </>
    ),
    journey: (
      <>
        <path d="M4 19c4-10 12-2 16-12" />
        <circle cx="5" cy="18" r="2" />
        <path d="m16 7 4 0-1 4" />
      </>
    ),
    contact: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20v-1a6 6 0 0 1 12 0v1M16 11a3 3 0 1 0 0-6M18 14a5 5 0 0 1 3 4v2" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </>
    ),
    external: (
      <>
        <path d="M14 3h7v7" />
        <path d="M10 14 21 3" />
        <path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6" />
      </>
    ),
    github: (
      <>
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
      </>
    ),
    moon: <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />,
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    menu: (
      <>
        <path d="M4 6h16M4 12h16M4 18h16" />
      </>
    ),
    close: (
      <>
        <path d="m18 6-12 12M6 6l12 12" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name] || paths.arrow}
    </svg>
  );
}

function ProjectArtwork({ kind }) {
  return (
    <div className={`project-art art-${kind}`} aria-hidden="true">
      {kind === "events" && (
        <>
          <div className="art-calendar">
            <div className="calendar-top" />
            <div className="calendar-dots">
              {Array.from({ length: 12 }, (_, i) => (
                <i key={i} />
              ))}
            </div>
          </div>
          <span className="art-sticker">
            meet
            <br />
            here ↗
          </span>
        </>
      )}
      {kind === "linklens" && (
        <>
          <div className="art-link-card">
            <span className="link-dot" />
            <b>https://is-this-safe?</b>
            <small>let’s inspect the clues</small>
          </div>
          <div className="art-lens" />
        </>
      )}
      {kind === "pipeline" && (
        <>
          <span className="data-node">raw</span>
          <b className="data-arrow">→</b>
          <span className="data-node active">clean</span>
          <b className="data-arrow">→</b>
          <span className="data-node">ready</span>
        </>
      )}
      {kind === "comments" && (
        <>
          <span className="bubble bubble-a">words matter</span>
          <span className="bubble bubble-b">learn the pattern</span>
          <span className="art-spark">✳</span>
        </>
      )}
      {kind === "music" && (
        <>
          <div className="record">
            <i />
          </div>
          <span className="music-note note-a">♫</span>
          <span className="music-note note-b">♪</span>
        </>
      )}
      {kind === "wordpress" && (
        <>
          <div className="page-stack">
            <span>W</span>
            <b>
              PAGE
              <br />
              BUILDER
            </b>
          </div>
          <span className="art-spark">✦</span>
        </>
      )}
      {kind === "research" && (
        <>
          <div className="patches">
            {Array.from({ length: 16 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <span className="patch-label">34 image patches</span>
        </>
      )}
    </div>
  );
}

function App() {
  const [dark, setDark] = useState(false);
  const [role, setRole] = useState("Software developer");
  const [activeProject, setActiveProject] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(null);
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const roles = [
    "Software developer",
    "Web designer",
    "Data engineer",
    "Researcher",
    "Lifelong learner",
  ];

  useEffect(() => {
    document.documentElement.classList.toggle("fluid-page-dark", dark);
    return () => document.documentElement.classList.remove("fluid-page-dark");
  }, [dark]);

  useEffect(() => {
    let roleIndex = 0;
    const interval = window.setInterval(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      setRole(roles[roleIndex]);
    }, 1200);
    return () => window.clearInterval(interval);
  }, []);
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveTestimonial(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  const copyHello = async () => {
    try {
      await navigator.clipboard.writeText(
        "Hi Vijetha, I saw your portfolio and would love to connect!",
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={`portfolio${dark ? " theme-dark" : ""}`}>
      <SmokeyFluidCursor config={fluidConfig} />
      <div className="ambient-fluid" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <button
        className="theme-toggle"
        type="button"
        onClick={() => setDark((value) => !value)}
        aria-label={`Switch to ${dark ? "light" : "dark"} theme`}
      >
        <Icon name={dark ? "moon" : "sun"} size={20} />
      </button>
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={() => setMenuOpen((value) => !value)}
      >
        <Icon name={menuOpen ? "close" : "menu"} size={18} />
      </button>
      {menuOpen && (
        <nav className="mobile-menu" aria-label="Mobile menu">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </nav>
      )}

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">
              Hi, I’m Vijetha <span className="wave"> :) </span>
            </h1>
            <p className="hero-role">
              <span>{role}</span>
              <i aria-hidden="true" />
            </p>
          </div>
          <div className="hero-person" aria-label="Portrait placeholder">
            <div className="portrait-halo" />
            <div className="portrait-orbit orbit-one" />
            <div className="portrait-orbit orbit-two" />
            <div
              className="portrait-emoji"
              role="img"
              aria-label="Illustrated person with a laptop"
            >
              👩🏽‍💻
            </div>
            <span className="portrait-spark spark-one">✦</span>
            <span className="portrait-spark spark-two">✳</span>
          </div>
          <nav className="hero-nav" aria-label="Portfolio sections">
            {navItems.map((item) => (
              <a
                className={`hero-nav-card ${item.color}`}
                href={item.href}
                key={item.name}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
              >
                <Icon name={item.icon} size={21} />
                <span>{item.name}</span>
              </a>
            ))}
          </nav>
        </section>

        <section className="about-section section-shell" id="about">
          <header className="section-heading">
            <p className="eyebrow">A LITTLE ABOUT ME</p>
            <h2>
              Curious by nature.
              <br />
              <em>Builder by choice.</em>
            </h2>
          </header>
          <div className="about-copy">
            <p>
              I’m a computer science student with 4+ years of experience
              building websites and web apps. I enjoy making useful things for
              people and care about clear interfaces, accessible experiences,
              and understanding how a project works from the first sketch to the
              final deploy.
            </p>
            <p>
              My projects move between student life, web development, machine
              learning, data and research. I learn best by building, breaking
              and trying again.
            </p>
            <button className="copy-hello" type="button" onClick={copyHello}>
              {copied ? "Hello copied ✓" : "Copy a hello to send me"}{" "}
              <Icon name="arrow" size={15} />
            </button>
          </div>
        </section>

        <section className="identity-marquee" aria-label="How I like to work">
          <div className="marquee-track">
            <span>I design</span>
            <b></b>
            <b></b>
            <span>I build</span>
            <b></b>
            <b></b>
            <span>I test</span>
            <b></b>
            <b></b>
            <span>I improve</span>
            <b></b>
            <b></b>
            <span>I design</span>
            <b></b>
            <b></b>
            <span>I build</span>
            <b></b>
            <b></b>
            <span>I test</span>
            <b></b>
            <b></b>
            <span>I improve</span>
            <b></b>
            <b></b>
          </div>
        </section>

        <section
          className="work-section section-shell"
          id="projects"
          aria-labelledby="work-title"
        >
          <div className="section-heading centered">
            <p className="eyebrow">FEATURED CASE STUDIES</p>
            <h2 id="work-title">
              Curated <em>work</em>
            </h2>
            <p className="section-subtitle">
              Projects, experiments, and lessons learned.
            </p>
          </div>
          <div className="work-showcase">
            <div className="project-list" role="list" aria-label="Project list">
              {projects.map((project, index) => (
                <button
                  className={`project-row${index === activeProject ? " is-active" : ""}`}
                  key={project.number}
                  type="button"
                  onMouseEnter={() => setActiveProject(index)}
                  onFocus={() => setActiveProject(index)}
                  onClick={() => setActiveProject(index)}
                >
                  <span className="project-number">_{project.number}.</span>
                  <span className="project-row-content">
                    <b>{project.title}</b>
                    <small>
                      <em>{project.category}</em>
                      {project.tech.slice(0, 3).map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </small>
                  </span>
                  <Icon name="arrow" size={16} />
                </button>
              ))}
            </div>
            <article
              className={`project-preview art-${projects[activeProject].art}`}
              aria-live="polite"
            >
              <ProjectArtwork kind={projects[activeProject].art} />
              <div className="preview-copy">
                <span className="preview-category">
                  {projects[activeProject].category}
                </span>
                <h3>{projects[activeProject].title}</h3>
                <p>{projects[activeProject].description}</p>
                <div className="preview-tags">
                  {projects[activeProject].tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <div className="preview-links">
                  {projects[activeProject].live && (
                    <a
                      href={projects[activeProject].live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open live project <Icon name="external" size={14} />
                    </a>
                  )}
                  {projects[activeProject].code && (
                    <a
                      href={projects[activeProject].code}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View source <Icon name="github" size={14} />
                    </a>
                  )}
                  {!projects[activeProject].live &&
                    !projects[activeProject].code && (
                      <span className="repo-soon">Code link coming soon</span>
                    )}
                </div>
              </div>
            </article>
          </div>
        </section>

        <section
          className="experience-section section-shell"
          id="experience"
          aria-labelledby="experience-title"
        >
          <div className="section-heading centered">
            <p className="eyebrow">MY BACKGROUND</p>
            <h2 id="experience-title">
              Experience <em>& Education</em>
            </h2>
            <p className="section-subtitle">
              Work I’ve done and what I’m learning now.
            </p>
          </div>

          <div className="experience-timeline">
            <article className="experience-entry">
              <span className="experience-marker">01</span>
              <div className="experience-card">
                <header className="experience-card-header">
                  <div>
                    <p className="experience-label">FREELEANCE PROJECT</p>
                    <h3>Freelance Website Developer</h3>
                    <p className="experience-org">Spark-A-Change Foundation</p>
                  </div>

                  <div className="experience-meta">
                    <strong>June 2023 – Oct 2023</strong>
                    <span>Mumbai, India</span>
                  </div>
                </header>

                <ul className="experience-bullets">
                  <li>
                    Built and customized the Spark-A-Change Foundation website
                    using WordPress, Elementor, and the Astra theme.
                  </li>
                  <li>
                    Used HTML and CSS to refine page layouts, styling, and
                    responsive presentation.
                  </li>
                </ul>
              </div>
            </article>

            <article className="experience-entry">
              <span className="experience-marker">02</span>
              <div className="experience-card">
                <header className="experience-card-header">
                  <div>
                    <p className="experience-label">WEB DEVELOPMENT</p>
                    <h3>Webmaster</h3>
                    <p className="experience-org">
                      IEEE Student Branch, Rajiv Gandhi Institute of Technology
                      (RGIT)
                    </p>
                  </div>

                  <div className="experience-meta">
                    <strong>Aug 2021 – Nov 2022</strong>
                    <span>Mumbai, India</span>
                  </div>
                </header>

                <ul className="experience-bullets">
                  <li>
                    Contributed to building the IEEE RGIT website using
                    WordPress during my second year.
                  </li>
                  <li>
                    Updated and maintained the website through my third and
                    fourth years, keeping its pages and information current.
                  </li>
                  <li>
                    Worked with WordPress, PHP, MySQL, HTML, CSS, and JavaScript
                    as part of the website’s development and maintenance.
                  </li>
                </ul>
              </div>
            </article>

            <article className="experience-entry">
              <span className="experience-marker">03</span>
              <div className="experience-card">
                <header className="experience-card-header">
                  <div>
                    <p className="experience-label">WORK EXPERIENCE</p>
                    <h3>Web Developer</h3>
                    <p className="experience-org">Citta Technologies</p>
                  </div>
                  <div className="experience-meta">
                    <strong>Dec 2021 – Feb 2022</strong>
                    <span>Mumbai, India</span>
                  </div>
                </header>
                <ul className="experience-bullets">
                  <li>
                    Developed responsive interfaces using React, Node.js, and
                    CSS, with a focus on usability and accessibility.
                  </li>
                  <li>
                    Built reusable UI components and integrated backend data for
                    interactive web pages.
                  </li>
                  <li>
                    Deployed web applications and refined visual designs for
                    their intended audiences.
                  </li>
                </ul>
              </div>
            </article>

            <article className="experience-entry">
              <span className="experience-marker">02</span>
              <div className="experience-card">
                <header className="experience-card-header">
                  <div>
                    <p className="experience-label">WORK EXPERIENCE</p>
                    <h3>Data Quality Analyst</h3>
                    <p className="experience-org">Glidewell Dental</p>
                  </div>
                  <div className="experience-meta">
                    <strong>Oct 2023 – Jul 2025</strong>
                    <span>Mumbai, India</span>
                  </div>
                </header>
                <ul className="experience-bullets">
                  <li>
                    Designed Python, SQL, and AWS workflows to structure JSON
                    data, with validation and quality checks.
                  </li>
                  <li>
                    Used Tamr for entity resolution across 7 sources, reducing
                    10,000+ records to about 2,000 unique entities.
                  </li>
                  <li>
                    Created SQL queries, Redshift views, and Tableau KPI reports
                    to analyze trends and share findings.
                  </li>
                </ul>
              </div>
            </article>

            <article className="experience-entry">
              <span className="experience-marker">03</span>
              <div className="experience-card">
                <header className="experience-card-header">
                  <div>
                    <p className="experience-label">EDUCATION</p>
                    <h3>M.S. in Computer Science</h3>
                    <p className="experience-org">
                      California State University, Long Beach
                    </p>
                  </div>
                  <div className="experience-meta">
                    <strong>In progress</strong>
                    <span>Long Beach, CA</span>
                  </div>
                </header>
              </div>
            </article>
          </div>
        </section>

        <section
          className="skills-section section-shell"
          aria-labelledby="skills-title"
        >
          <div className="section-heading centered">
            <p className="eyebrow">MY TOOLKIT</p>
            <h2 id="skills-title">
              The secret <em>sauce</em>
            </h2>
            <p className="section-subtitle">
              Tools I use today, plus the ones I’m learning next.
            </p>
          </div>
          <div className="skills-panel">
            <div className="skills-art">
              <span className="skills-orb" />
              <div className="skills-title">
                <small>BUILDING BLOCKS</small>
                <h3>
                  Skills grow
                  <br />
                  by using them.
                </h3>
              </div>
              <span className="skills-squiggle">✳</span>
            </div>
            <div className="skills-groups">
              {skillGroups.map((group, index) => (
                <article className="skill-group" key={group.title}>
                  <div className="skill-group-title">
                    <span>0{index + 1}</span>
                    <h3>{group.title}</h3>
                  </div>
                  <div className="skill-badges">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="featured-section section-shell"
          aria-labelledby="featured-title"
        >
          <div className="section-heading centered">
            <p className="eyebrow">PROJECT NOTES</p>
            <h2 id="featured-title">Out in the world</h2>
            <p className="section-subtitle">
              A couple of projects I’m excited to keep improving.
            </p>
          </div>
          <div className="featured-grid">
            <article className="featured-card feature-asi">
              <div className="feature-art">
                <span>
                  BEACH
                  <br />
                  CALENDAR
                </span>
                <div className="sun-shape" />
                <div className="sea-shape" />
              </div>
              <div className="feature-info">
                <small>STUDENT LIFE · WEB APP</small>
                <h3>
                  Find your people.
                  <br />
                  Find your thing.
                </h3>
                <p>
                  Discover campus events in one welcoming, searchable place.
                </p>
                <a
                  href="https://asi-events-planner.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Explore the demo <Icon name="arrow" size={14} />
                </a>
              </div>
            </article>
            <article className="featured-card feature-linklens">
              <div className="feature-art">
                <div className="url-window">
                  <b>https://</b>
                  <span>check the clues</span>
                  <i>✓</i>
                </div>
                <span className="magnify">⌕</span>
              </div>
              <div className="feature-info">
                <small>SECURITY EDUCATION · TOOL</small>
                <h3>
                  Pause before
                  <br />
                  you click.
                </h3>
                <p>
                  Learn what to inspect in a suspicious URL and why the clues
                  matter.
                </p>
                <a
                  href="https://linklens-livid.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Try the live app <Icon name="arrow" size={14} />
                </a>
              </div>
            </article>
          </div>
        </section>

        <section
          className="interests-section section-shell"
          id="interests"
          aria-labelledby="interests-title"
        >
          <div className="section-heading centered">
            <p className="eyebrow">A LITTLE OFF-SCREEN</p>
            <h2 id="interests-title">
              Life beyond <em>the code</em>
            </h2>
            <p className="section-subtitle">
              A few things that keep me creative, curious, and recharged.
            </p>
          </div>

          <div className="interests-grid">
            <article className="interest-card">
              <span className="interest-icon" aria-hidden="true">
                ♫
              </span>
              <p className="interest-label">CREATIVE SIDE</p>
              <h3>Music, sketching & style</h3>
              <p>
                Listening to music, sketching, and exploring styling and
                fashion.
              </p>
            </article>

            <article className="interest-card">
              <span className="interest-icon" aria-hidden="true">
                ↗
              </span>
              <p className="interest-label">MOVE & EXPLORE</p>
              <h3>Hiking & dancing</h3>
              <p>Getting outdoors on a hike or finding a reason to dance.</p>
            </article>

            <article className="interest-card">
              <span className="interest-icon" aria-hidden="true">
                ✦
              </span>
              <p className="interest-label">FAVORITE STORIES</p>
              <h3>Books, movies & comfort shows</h3>
              <p>
                Harry Potter, movies and reruns of The Office, Friends and
                Modern Family.
              </p>
            </article>

            <article className="interest-card">
              <span className="interest-icon" aria-hidden="true">
                ◎
              </span>
              <p className="interest-label">A GOOD DAY</p>
              <h3>New places, good food & good company</h3>
              <p>
                Traveling, trying new food, attending festivals, and spending
                time with loved ones, with boba tea as a favorite bonus.
              </p>
            </article>
          </div>
        </section>

        <section
          className="journey-section section-shell"
          id="journey"
          aria-labelledby="journey-title"
        >
          <div className="section-heading centered">
            <p className="eyebrow">A WORK IN PROGRESS</p>
            <h2 id="journey-title">Still becoming.</h2>
            <p className="section-subtitle">
              The interesting part is getting there.
            </p>
          </div>
          <div className="timeline">
            {timeline.map((item, index) => (
              <article className="timeline-item" key={item.label}>
                <div className="timeline-marker">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div>
                  <small>{item.label}</small>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="testimonials-section section-shell"
          aria-labelledby="linkedin-title"
        >
          <div className="section-heading centered">
            <p className="eyebrow">LET'S CONNECT</p>
            <h2 id="linkedin-title">
              Find me on <em>LinkedIn.</em>
            </h2>
            <p className="section-subtitle">
              Connect with me to talk about web development, projects, and
              learning.
            </p>
          </div>

          <article className="linkedin-card">
            <header className="linkedin-card-top">
              <div className="linkedin-brand">
                <span className="linkedin-logo" aria-hidden="true">
                  in
                </span>
                <strong>LinkedIn</strong>
              </div>
              <span className="linkedin-status">
                <i /> AVAILABLE TO CONNECT
              </span>
            </header>

            <div className="linkedin-profile">
              <div className="linkedin-avatar">
                <img src={profilePhoto} alt="Vijetha Kamath" />
              </div>
              <div className="linkedin-details">
                <h3>Vijetha Kamath</h3>
                <p className="linkedin-headline">
                  Computer Science Graduate Student · Web Developer
                </p>
                <p className="linkedin-summary">
                  Building thoughtful web experiences and learning through
                  hands-on projects.
                </p>
                <p className="linkedin-skills">
                  React · WordPress · JavaScript · TypeScript · Tailwind · CSS ·
                  Vite · NodeJS
                </p>
              </div>
            </div>

            <footer className="linkedin-card-bottom">
              <span>linkedin.com/in/vijetha-kamath/</span>
              <a
                href="https://www.linkedin.com/in/vijetha-kamath/"
                target="_blank"
                rel="noreferrer"
              >
                View Profile <span aria-hidden="true">→</span>
              </a>
            </footer>
          </article>
        </section>

        <section className="contact-section section-shell" id="contact">
          <div className="contact-card">
            <p className="eyebrow">HAVE A GOOD PROJECT IN MIND?</p>
            <h2>
              Ready to build
              <br />
              <em>something useful?</em>
            </h2>
            <p>
              Let’s talk about thoughtful web experiences, student projects, and
              things we can learn by building together.
            </p>
            <div className="contact-links">
              <a href="mailto:kamathvijeta2@gmail.com">
                <Icon name="mail" size={17} /> Email
              </a>
              <a
                href="https://github.com/vijetha-cs"
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="github" size={17} /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/vijetha-kamath/"
                target="_blank"
                rel="noreferrer"
              >
                in&nbsp; LinkedIn
              </a>
            </div>
            <span className="availability">
              <i /> Open to opportunities
            </span>
          </div>
        </section>
      </main>
      <footer className="site-footer section-shell">
        <a href="#top" className="footer-mark">
          vk<span>.</span>
        </a>
        <span>Made with curiosity and many browser tabs.</span>
        <a href="#top" aria-label="Back to top">
          ↑
        </a>
      </footer>

      {activeTestimonial && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget)
              setActiveTestimonial(null);
          }}
        >
          <section
            className="testimonial-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Close dialog"
              onClick={() => setActiveTestimonial(null)}
            >
              <Icon name="close" size={18} />
            </button>
            <span className="quote-mark">“</span>
            <p className="modal-placeholder">{activeTestimonial.quote}</p>
            <h2 id="modal-title">{activeTestimonial.person}</h2>
            <p className="modal-role">{activeTestimonial.role}</p>
            <p className="modal-tip">
              Replace this sample with an approved quote before publishing.
            </p>
          </section>
        </div>
      )}
    </div>
  );
}

export default App;
