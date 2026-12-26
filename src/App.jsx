import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bot,
  CalendarDays,
  Code2,
  Layers3,
  Menu,
  Moon,
  ShoppingBag,
  Sparkles,
  Sun,
  X,
} from "lucide-react";

const profile = {
  name: "Kyle Sandrei Quimson Villamor",
  email: "villamorkylesandrei@gmail.com",
  location: "Available worldwide",
};

const projects = [
  {
    name: "TCG Online Shop",
    category: "E-commerce",
    type: "store",
    description:
      "A collector-first storefront that makes discovering and shopping trading cards feel easy.",
    details:
      "Built with Next.js and React, styled with Tailwind CSS, and integrated with Clerk and Hasura GraphQL over PostgreSQL. Deployed on Vercel.",
    tags: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Clerk",
      "Hasura GraphQL",
      "PostgreSQL",
      "Vercel",
    ],
    number: "01",
    url: "https://tcg-online-shop.vercel.app/",
  },
  {
    name: "PickleCourt Booking System",
    category: "Booking",
    type: "booking",
    description:
      "A simple court-booking experience that helps players find a time and get a pickleball match on the calendar.",
    details:
      "A PickleCourt reservation flow for checking court availability, choosing a time slot, and booking a place to play.",
    tags: ["Laravel", "Pickleball", "Court booking"],
    number: "02",
  },
  {
    name: "NDMU University Portal",
    category: "Education",
    type: "ndmu",
    description:
      "A university portal for exploring Notre Dame of Marbel University and accessing student services.",
    details:
      "The Notre Dame of Marbel University website introduces its campuses, academic programs, community, and student portal access.",
    tags: ["Education", "University portal", "Web"],
    number: "03",
    url: "https://sms.ndmu.edu.ph/",
  },
  {
    name: "Jarvis — Local AI Assistant",
    category: "AI",
    type: "jarvis",
    description:
      "A local AI assistant project designed to bring helpful AI interactions directly to your own machine.",
    details:
      "Jarvis is a locally run AI assistant, exploring a more personal way to interact with AI from your own computer.",
    tags: ["Local AI", "Assistant", "On-device"],
    number: "04",
  },
  {
    name: "Computer Lab Inventory Manager",
    category: "Desktop",
    type: "inventory",
    description:
      "A Python desktop app for managing computer laboratory equipment and inventory records.",
    details:
      "A Tkinter and SQLite inventory manager for computer lab equipment, with administrator login and workflows to add and view equipment records.",
    tags: ["Python", "Tkinter", "SQLite", "Pillow"],
    number: "05",
    url: "https://github.com/villamorkyle/School-Projects",
    linkLabel: "View source on GitHub",
  },
  {
    name: "Taskflow",
    category: "Productivity",
    type: "taskflow",
    description:
      "A calm personal task manager for keeping everyday priorities clear and protected.",
    details:
      "Taskflow is a focused productivity app with account-based access, a clean daily task experience, appearance controls, and Auth0 sign-in.",
    tags: ["React", "Task management", "Auth0", "Vercel"],
    number: "06",
    url: "https://dx-final-output-todo-rbpg.vercel.app/",
  },
];

const filters = [
  "All",
  "E-commerce",
  "Booking",
  "Education",
  "AI",
  "Desktop",
  "Productivity",
];
const heroSlides = ["booking", "store", "studio"];

function ProjectPreview({ type }) {
  if (type === "taskflow") {
    return (
      <div className="preview preview-taskflow" aria-hidden="true">
        <div className="taskflow-topbar">
          <span className="taskflow-brand">
            <i>✓</i>
            <b>
              Taskflow<small>A little more focus, every day</small>
            </b>
          </span>
          <span className="taskflow-appearance">◐ Appearance</span>
        </div>
        <div className="taskflow-shell">
          <div className="taskflow-card">
            <span className="taskflow-spark">✦</span>
            <small>A CLEARER DAY STARTS HERE</small>
            <b>
              Make room for
              <br />
              what matters.
            </b>
            <p>
              Sign in to see your personal tasks.
              <br />
              Your list is protected by your account.
            </p>
            <span className="taskflow-login">
              Continue with Auth0 <i>→</i>
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "inventory") {
    return (
      <div className="preview preview-inventory" aria-hidden="true">
        <div className="inventory-topbar">
          <span className="inventory-crest">CEA</span>
          <b>COMLAB INVENTORY MANAGER</b>
          <span className="inventory-admin">ADMIN</span>
        </div>
        <div className="inventory-layout">
          <aside>
            <i />
            <i />
            <i />
          </aside>
          <div className="inventory-content">
            <span className="inventory-kicker">EQUIPMENT MANAGEMENT</span>
            <b>Inventory overview</b>
            <div className="inventory-toolbar">
              <span>Search equipment...</span>
              <i>+ Add equipment</i>
            </div>
            <div className="inventory-table">
              <span>EQUIPMENT</span>
              <span>STATUS</span>
              <span>QUANTITY</span>
              <i>Computer unit</i>
              <i>Available</i>
              <i>—</i>
              <i>Display monitor</i>
              <i>In use</i>
              <i>—</i>
              <i>Lab equipment</i>
              <i>Available</i>
              <i>—</i>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "jarvis") {
    return (
      <div className="preview preview-jarvis" aria-hidden="true">
        <div className="jarvis-topbar">
          <span className="jarvis-mark">
            <Bot size={13} />
          </span>
          <b>JARVIS</b>
          <span className="jarvis-local">
            <i /> RUNNING LOCALLY
          </span>
        </div>
        <div className="jarvis-conversation">
          <span className="jarvis-greeting">YOUR PERSONAL ASSISTANT</span>
          <b>
            How can I<br />
            help you today?
          </b>
          <div className="jarvis-message">
            <i /> Give me a quick summary
          </div>
          <div className="jarvis-response">
            <span />
            <i />
            <i />
          </div>
        </div>
        <div className="jarvis-input">
          <span>Ask Jarvis anything...</span>
          <b>↑</b>
        </div>
      </div>
    );
  }

  if (type === "ndmu") {
    return (
      <div className="preview preview-ndmu" aria-hidden="true">
        <div className="ndmu-nav">
          <span className="ndmu-crest">N</span>
          <span>NOTRE DAME OF MARBEL UNIVERSITY</span>
          <i>
            PORTAL LOGIN <ArrowUpRight size={10} />
          </i>
        </div>
        <div className="ndmu-hero">
          <span>WELCOME TO</span>
          <b>
            Notre Dame
            <br />
            of Marbel University
          </b>
          <small>
            Shaping future leaders through innovation and excellence
          </small>
          <div className="ndmu-stats">
            <i>QUALITY EDUCATION</i>
            <i>VIBRANT COMMUNITY</i>
          </div>
        </div>
      </div>
    );
  }

  if (type === "store") {
    return (
      <div className="preview preview-store" aria-hidden="true">
        <div className="preview-topline">
          <span className="store-mark">
            vault<span>.</span>
          </span>
          <div className="preview-links">
            <i />
            <i />
            <i />
          </div>
          <ShoppingBag size={15} strokeWidth={1.7} />
        </div>
        <div className="store-copy">
          <span className="preview-kicker">THE COLLECTOR'S EDIT</span>
          <span className="store-headline">
            Find your
            <br />
            next favorite.
          </span>
          <span className="store-cta">
            EXPLORE THE DROP <ArrowRight size={10} />
          </span>
        </div>
        <div className="trading-cards">
          <div className="trading-card card-one">
            <div className="tcg-card-top">
              <b>Mosswing</b>
              <span>60 HP</span>
            </div>
            <div className="tcg-card-art">
              <i className="tcg-creature creature-mosswing" />
              <small>WILD · 024</small>
            </div>
            <div className="tcg-card-action">
              <span>Forest Pulse</span>
              <b>20</b>
            </div>
          </div>
          <div className="trading-card card-two">
            <div className="tcg-card-top">
              <b>Flaretail</b>
              <span>80 HP</span>
            </div>
            <div className="tcg-card-art">
              <i className="tcg-creature creature-flaretail" />
              <small>EMBER · 108</small>
            </div>
            <div className="tcg-card-action">
              <span>Solar Dash</span>
              <b>30</b>
            </div>
          </div>
          <div className="trading-card card-three">
            <div className="tcg-card-top">
              <b>Tidefin</b>
              <span>70 HP</span>
            </div>
            <div className="tcg-card-art">
              <i className="tcg-creature creature-tidefin" />
              <small>TIDE · 052</small>
            </div>
            <div className="tcg-card-action">
              <span>Ripple Burst</span>
              <b>20</b>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "booking") {
    return (
      <div className="preview preview-booking" aria-hidden="true">
        <div className="booking-nav">
          <span className="booking-logo">
            <span /> PickleCourt
          </span>
          <span className="booking-menu">
            COURTS&nbsp;&nbsp; SCHEDULE&nbsp;&nbsp; ABOUT
          </span>
          <span className="booking-book">
            BOOK A COURT <ArrowUpRight size={10} />
          </span>
        </div>
        <div className="booking-hero">
          <span className="preview-kicker">YOUR GAME STARTS HERE</span>
          <b>
            Book your
            <br />
            next match.
          </b>
          <span className="booking-location">
            Great courts. Good games. PickleCourt.
          </span>
        </div>
        <div className="booking-panel">
          <span>
            <small>COURT</small> Pick a court
          </span>
          <span>
            <small>DATE</small> Choose a day
          </span>
          <span>
            <small>PLAYERS</small> 4 players
          </span>
          <span className="booking-search">↗</span>
        </div>
      </div>
    );
  }

  return null;
}

function HeroSlide({ type }) {
  if (type === "booking") {
    return (
      <div className="hero-window hero-carousel-card">
        <div className="window-bar">
          <span />
          <span />
          <span />
          <b>PickleCourt / reservations</b>
        </div>
        <div className="mini-calendar">
          <span>
            YOUR NEXT
            <br />
            GAME
          </span>
          <strong>
            Find a court
            <br />
            and get playing.
          </strong>
          <div>
            <i /> <i /> <i /> <i />
          </div>
        </div>
      </div>
    );
  }

  if (type === "store") {
    return (
      <div className="hero-window hero-carousel-card">
        <div className="window-bar">
          <span />
          <span />
          <span />
          <b>vault / new arrivals</b>
        </div>
        <div className="mini-store">
          <span>
            FRESH FINDS <ArrowUpRight size={12} />
          </span>
          <div className="mini-cards">
            <i />
            <i />
            <i />
          </div>
          <b>
            A collection
            <br />
            of good things.
          </b>
        </div>
      </div>
    );
  }

  return (
    <div className="hero-window hero-carousel-card hero-slide-studio">
      <div className="window-bar">
        <span />
        <span />
        <span />
        <b>studio / experiments</b>
      </div>
      <div className="studio-preview">
        <span>IDEAS IN MOTION</span>
        <b>
          Shape
          <br />
          what's next.
        </b>
        <div>
          <i />
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <button
      className={`project-card project-${project.type}`}
      onClick={() => onOpen(project)}
      data-reveal
    >
      <div className="project-art">
        <ProjectPreview type={project.type} />
        <span
          className="project-open"
          aria-label={`View ${project.name} details`}
        >
          <ArrowUpRight size={17} />
        </span>
      </div>
      <div className="project-info">
        <div>
          <div className="project-title-line">
            <h3>{project.name}</h3>
            <span>{project.number}</span>
          </div>
          <p>{project.description}</p>
        </div>
        <span className="project-category">{project.category}</span>
      </div>
    </button>
  );
}

function ProjectDialog({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.classList.add("dialog-open");
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("dialog-open");
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="project-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
      >
        <button
          className="dialog-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={19} />
        </button>
        <div className="dialog-preview">
          <ProjectPreview type={project.type} />
        </div>
        <div className="dialog-content">
          <span className="eyebrow">{project.category} / SELECTED WORK</span>
          <h2 id="dialog-title">{project.name}</h2>
          <p>{project.details}</p>
          <div className="dialog-tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          {project.url ? (
            <a
              className="project-visit-link"
              href={project.url}
              target="_blank"
              rel="noreferrer"
            >
              {project.linkLabel || "Visit live website"}{" "}
              <ArrowUpRight size={15} />
            </a>
          ) : (
            <div className="dialog-note">
              <Sparkles size={15} /> Project links can be added here when you're
              ready to share them.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function ProfileDialog({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.classList.add("dialog-open");
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("dialog-open");
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="dialog-backdrop profile-dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="profile-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Profile picture"
      >
        <button
          className="dialog-close"
          onClick={onClose}
          aria-label="Close profile picture"
        >
          <X size={19} />
        </button>
        <img src="/profile.jpg" alt="Kyle Sandrei Quimson Villamor" />
      </section>
    </div>
  );
}

function ResumeDialog({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.classList.add("dialog-open");
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("dialog-open");
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="dialog-backdrop resume-dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="resume-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Kyle Sandrei Quimson Villamor resume"
      >
        <button
          className="dialog-close"
          onClick={onClose}
          aria-label="Close resume"
        >
          <X size={19} />
        </button>
        <iframe
          src="/resume.pdf#view=FitH"
          title="Kyle Sandrei Quimson Villamor resume"
        />
      </section>
    </div>
  );
}

function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("portfolio-theme") === "dark",
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(null);

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
    localStorage.setItem("portfolio-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.classList.add("motion-ready");
    const revealElements = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" },
    );

    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [activeFilter]);

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const closeMenu = () => setMenuOpen(false);
  const moveHeroSlide = (direction) => {
    setHeroSlide(
      (current) =>
        (current + direction + heroSlides.length) % heroSlides.length,
    );
  };

  const handleHeroWheel = (event) => {
    if (Math.abs(event.deltaX) > 12 || Math.abs(event.deltaY) > 24) {
      moveHeroSlide(event.deltaX > 0 || event.deltaY > 0 ? 1 : -1);
    }
  };

  const handleHeroTouchEnd = (event) => {
    if (touchStart === null) return;
    const distance = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(distance) > 35) moveHeroSlide(distance < 0 ? 1 : -1);
    setTouchStart(null);
  };

  function composeEmail() {
    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: profile.email,
      body: "hello",
    });
    window.location.assign(
      `https://mail.google.com/mail/?${params.toString()}`,
    );
  }

  return (
    <div className="site-shell mx-auto">
      <header
        className="site-header flex items-center justify-between"
        data-reveal
      >
        <div className="brand inline-flex items-center gap-3">
          <button
            className="brand-mark"
            onClick={() => setProfileOpen(true)}
            aria-label="View full profile picture"
            title="View profile picture"
          >
            <img src="/profile.jpg" alt="" />
          </button>
          <a
            className="brand-name"
            href="#home"
            onClick={closeMenu}
            aria-label="Go to home"
          >
            {profile.name}
            <small>WEB DEVELOPER</small>
          </a>
        </div>
        <button
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav
          className={`main-nav flex items-center gap-8 ${menuOpen ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          <a href="#work" onClick={closeMenu}>
            Work
          </a>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label={`Switch to ${darkMode ? "light" : "dark"} theme`}
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap grid items-center" id="home">
          <div className="hero-copy" data-reveal>
            <div className="availability inline-flex items-center gap-2">
              <span /> {profile.location}
            </div>
            <h1>
              Making the
              <br />
              web feel <em>human.</em>
            </h1>
            <p className="hero-description">
              Hey, I’m <strong>{profile.name}</strong> — I design and build
              thoughtful digital experiences, one detail at a time.
            </p>
            <div className="hero-actions flex items-center">
              <a className="button button-dark" href="#work">
                Explore my work <ArrowDown size={16} />
              </a>
              <a className="text-link" href="#about">
                A little about me <ArrowRight size={15} />
              </a>
            </div>
            <div className="hero-footnote">
              <span>01 — {String(projects.length).padStart(2, "0")}</span>
              <span>SELECTED PROJECTS</span>
            </div>
          </div>
          <div
            className="hero-art"
            data-reveal
            aria-label="Abstract collage of digital project windows"
            onWheel={handleHeroWheel}
            onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
            onTouchEnd={handleHeroTouchEnd}
          >
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-sticker">
              <Sparkles size={15} />
              <span>
                MADE WITH
                <br />
                CURIOSITY
              </span>
            </div>
            <div className="hero-carousel">
              {heroSlides.map((type, index) => {
                const position =
                  (index - heroSlide + heroSlides.length) % heroSlides.length;
                const positionClass =
                  position === 0
                    ? "is-active"
                    : position === 1
                      ? "is-next"
                      : "is-prev";
                return (
                  <button
                    className={`hero-carousel-slide ${positionClass}`}
                    key={type}
                    onClick={() =>
                      position === 0 ? undefined : setHeroSlide(index)
                    }
                    aria-label={`Show ${type} preview`}
                    tabIndex={position === 0 ? 0 : -1}
                  >
                    <HeroSlide type={type} />
                  </button>
                );
              })}
            </div>
            <div
              className="hero-carousel-dots"
              aria-label="Choose hero preview"
            >
              {heroSlides.map((type, index) => (
                <button
                  key={type}
                  className={index === heroSlide ? "is-active" : ""}
                  onClick={() => setHeroSlide(index)}
                  aria-label={`Show slide ${index + 1}`}
                />
              ))}
            </div>
            <div className="hero-orbit-tag">
              <Code2 size={12} /> DESIGN × DEVELOPMENT
            </div>
          </div>
        </section>

        <section className="work-section section-wrap" id="work">
          <div
            className="section-heading flex items-end justify-between"
            data-reveal
          >
            <div>
              <span className="eyebrow">A FEW THINGS I’VE MADE</span>
              <h2>
                Selected <em>work.</em>
              </h2>
            </div>
            <p>
              Little ideas, made real.
              <br />
              Take a closer look.
            </p>
          </div>

          <div
            className="project-toolbar flex items-center justify-between"
            data-reveal
          >
            <div
              className="filter-list"
              role="group"
              aria-label="Filter projects by category"
            >
              {filters.map((filter) => (
                <button
                  key={filter}
                  className={`filter-button ${activeFilter === filter ? "active" : ""}`}
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={activeFilter === filter}
                >
                  {filter}
                </button>
              ))}
            </div>
            <span className="project-count">
              {String(visibleProjects.length).padStart(2, "0")} PROJECTS{" "}
              <span>· SCROLL OR SWIPE ↔</span>
            </span>
          </div>

          <div
            className="project-grid"
            role="region"
            aria-label="Projects, horizontally scrollable"
            tabIndex={0}
          >
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.name}
                project={project}
                onOpen={setSelectedProject}
              />
            ))}
          </div>
        </section>

        <section
          className="about-section section-wrap grid items-center"
          id="about"
        >
          <div className="about-badge" data-reveal>
            <Layers3 size={22} />
            <span>
              THOUGHTFUL
              <br />
              BY DESIGN
            </span>
          </div>
          <div className="about-copy" data-reveal>
            <span className="eyebrow">A LITTLE ABOUT ME</span>
            <h2>
              Curious by nature.
              <br />
              <em>Intentional</em> by design.
            </h2>
            <p>
              I work across the full stack with PHP, Laravel, React, Next.js,
              Node.js, Bootstrap, Tailwind CSS, Ant Design, MySQL, PostgreSQL,
              and Python.
            </p>
            <div className="skill-list">
              <span>
                <Code2 size={14} /> PHP & Laravel
              </span>
              <span>
                <Layers3 size={14} /> React, Next.js & Node.js
              </span>
              <span>
                <CalendarDays size={14} /> MySQL, PostgreSQL & Python
              </span>
            </div>
            <button className="resume-link" onClick={() => setResumeOpen(true)}>
              View my resume <ArrowUpRight size={15} />
            </button>
          </div>
          <div className="about-index" data-reveal>
            <span>02</span>
            <i />
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div
            className="contact-topline flex items-center justify-between"
            data-reveal
          >
            <span className="eyebrow">HAVE SOMETHING IN MIND?</span>
            <span>LET’S MAKE IT MATTER.</span>
          </div>
          <div className="contact-main" data-reveal>
            <h2>
              Good things start
              <br />
              with a <em>hello.</em>
            </h2>
            <button className="contact-button" onClick={composeEmail}>
              Say hello <ArrowUpRight size={18} />
            </button>
          </div>
          <div
            className="contact-bottom flex items-center justify-between"
            data-reveal
          >
            <span>{profile.email}</span>
            <span>OPEN TO NEW PROJECTS</span>
          </div>
        </section>
      </main>

      <footer
        className="site-footer section-wrap flex items-center justify-between"
        data-reveal
      >
        <a className="footer-brand" href="#home">
          K<span>.</span>
        </a>
        <span>Designed & built with care · {new Date().getFullYear()}</span>
        <a className="back-top" href="#home">
          BACK TO TOP <ArrowUpRight size={13} />
        </a>
      </footer>

      <ProfileDialog open={profileOpen} onClose={() => setProfileOpen(false)} />
      <ResumeDialog open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <ProjectDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
