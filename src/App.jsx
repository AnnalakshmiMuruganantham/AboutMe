import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Award, Braces, BriefcaseBusiness,
  Check, ChevronRight, Code2, Command, Database, Download, ExternalLink,
  Github, GraduationCap, Layers3, Linkedin, Mail, MapPin, Menu, MessageCircle,
  PanelsTopLeft, Phone, Search, Send, Server, Sparkles, Terminal, Workflow, X
} from "lucide-react";
import {
  profile, skills, experience, projects, education, certifications, web3FormsAccessKey
} from "./content";

const reveal = {
  hidden: { opacity: 0, y: 26, filter: "blur(5px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.65, ease: [0.2, 0.75, 0.2, 1] } }
};
const iconMap = { server: Server, panels: PanelsTopLeft, database: Database, cloud: Layers3, workflow: Workflow };

function localPortfolioAnswer(question) {
  const q = question.toLowerCase();
  if (/hello|hi |hey|who are you|about/.test(q)) {
    return "I'm the portfolio guide for Annalakshmi N M. She's a .NET Full Stack Developer with professional experience in a healthcare application, working across C#, .NET, Angular, Next.js and MySQL.";
  }
  if (/experience|aloha|current|healthcare|work history/.test(q)) {
    return "Annalakshmi is an Associate Software Engineer (Full Stack .NET) at Aloha PM Private Limited, where she has worked since September 2025 on a healthcare application. Her work includes full-stack features, C#/.NET backend logic, API functionality, Angular/AngularJS/Next.js frontend work, MySQL operations and defect resolution. She received a Pat on the Back Award in August 2026.";
  }
  if (/skill|technology|tech stack|know|programming language/.test(q)) {
    return "Her core stack includes C#, .NET, .NET Core and REST APIs; Angular, AngularJS, Next.js and React; MySQL, PostgreSQL and Redis Cache; plus LINQ, Dapper, GitHub, Azure Blob Storage and Cloudinary. She also works on debugging, root-cause analysis, testing and application maintenance.";
  }
  if (/project|portfolio work|myitcareer|school website/.test(q)) {
    return "Her listed work includes a healthcare application (professional product work), the MyITCareer website, the St. Joseph's Matriculation Higher Secondary School website (sjmhss.org), and React UI/API optimization work from her internship. MyITCareer is retained as a past project, but its unavailable external link has been removed.";
  }
  if (/education|college|degree|cgpa|rank/.test(q)) {
    return "She completed a B.Sc. in Computer Science at Saradha Gangadharan College, Puducherry (October 2021–May 2024), with a CGPA of 8.4 and first rank in the Computer Science Department.";
  }
  if (/certif|training|course/.test(q)) {
    return "Her listed training and certifications are Full Stack .NET Developer Training from Besant Technologies, PostgreSQL Certification from Simplilearn, and Claude AI Certification from Simplilearn.";
  }
  if (/contact|email|phone|whatsapp|hire|connect/.test(q)) {
    return `You can contact Annalakshmi at ${profile.email}, call ${profile.phone}, connect through LinkedIn, or message her on WhatsApp using the contact buttons on this page.`;
  }
  if (/resume|cv/.test(q)) {
    return "The resume download button is in the hero section. Add the current PDF as public/resume.pdf in the project folder for the download to work.";
  }
  return "I can help with Annalakshmi's professional summary, .NET experience, skills, projects, education, certifications and contact details. Try asking about one of those, or use the contact section to reach her directly.";
}

function SectionHeading({ number, label, title, aside }) {
  return <div className="section-heading">
    <div className="section-heading-top"><span className="section-number">{number}</span><span className="section-label">{label}</span>{aside && <span className="section-aside">{aside}</span>}</div>
    <h2>{title}</h2>
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: "assistant", content: "Hey, welcome in. I'm Annalakshmi's portfolio guide. Ask me about her work, .NET stack, projects or education." }]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [contactState, setContactState] = useState({ status: "idle", message: "" });
  const heroRef = useRef(null);
  const searchInputRef = useRef(null);

  const nav = [["About", "#about"], ["Skills", "#skills"], ["Experience", "#experience"], ["Projects", "#projects"], ["Contact", "#contact"]];
  const index = useMemo(() => [
    ...projects.map(p => ({ title: p.name, description: p.desc, href: "#projects" })),
    ...skills.flatMap(group => group.items.map(item => ({ title: item, description: group.group, href: "#skills" }))),
    ...experience.map(item => ({ title: item.company, description: item.title, href: "#experience" })),
    { title: "Education", description: education.degree, href: "#education" },
    { title: "Contact", description: profile.email, href: "#contact" }
  ], []);
  const results = index.filter(item => (item.title + " " + item.description).toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 8);

  useEffect(() => {
    const onKey = event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault(); setSearchOpen(value => !value);
      }
      if (event.key === "Escape") { setSearchOpen(false); setMenuOpen(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => { if (searchOpen) searchInputRef.current?.focus(); }, [searchOpen]);

  const handleHeroPointer = event => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    event.currentTarget.style.setProperty("--pointer-x", `${x * 100}%`);
    event.currentTarget.style.setProperty("--pointer-y", `${y * 100}%`);
    const stage = event.currentTarget.querySelector(".portrait-stage");
    if (stage) {
      stage.style.setProperty("--tilt-x", `${(0.5 - y) * 8}deg`);
      stage.style.setProperty("--tilt-y", `${(x - 0.5) * 10}deg`);
    }
  };
  const resetHeroPointer = event => {
    const stage = event.currentTarget.querySelector(".portrait-stage");
    if (stage) { stage.style.setProperty("--tilt-x", "0deg"); stage.style.setProperty("--tilt-y", "0deg"); }
  };

  const sendChat = async event => {
    event.preventDefault();
    const question = chatInput.trim();
    if (!question || chatLoading) return;
    const nextMessages = [...messages, { role: "user", content: question }];
    setMessages(nextMessages); setChatInput(""); setChatLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.slice(-8) })
      });
      const data = await response.json();
      setMessages(current => [...current, { role: "assistant", content: data.reply || localPortfolioAnswer(question) }]);
    } catch {
      setMessages(current => [...current, { role: "assistant", content: localPortfolioAnswer(question) }]);
    } finally { setChatLoading(false); }
  };

  const sendContact = async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    setContactState({ status: "sending", message: "Sending your note…" });
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: web3FormsAccessKey,
          subject: `Portfolio message from ${values.name}`,
          from_name: values.name,
          email: values.email,
          message: values.message,
          botcheck: values.botcheck || ""
        })
      });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error("Submission failed");
      form.reset();
      setContactState({ status: "success", message: "Message sent. Thank you for reaching out — Annalakshmi will get back to you." });
    } catch {
      setContactState({ status: "error", message: `Couldn't send just now. Please email ${profile.email} directly.` });
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    const sections = [...document.querySelectorAll(".content-section[id]")];
    const navLinks = [...document.querySelectorAll(".main-nav a")];
    const revealTargets = document.querySelectorAll(
      ".section-heading, .about-pullquote, .about-description, .work-principles > div, .skill-tile, .experience-card, .project-card, .education-card, .certifications-card, .contact-main, .message-card"
    );
    revealTargets.forEach((node, index) => {
      node.classList.add("scroll-reveal");
      node.style.setProperty("--reveal-delay", `${(index % 4) * 75}ms`);
    });
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });
    revealTargets.forEach(node => observer.observe(node));
    let ticking = false;
    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      root.style.setProperty("--page-progress", `${progress * 100}%`);
      root.style.setProperty("--scroll-y", `${window.scrollY}px`);
      const active = sections.filter(section => section.getBoundingClientRect().top < window.innerHeight * 0.48).at(-1);
      navLinks.forEach(link => link.classList.toggle("is-current", active && link.getAttribute("href") === `#${active.id}`));
      ticking = false;
    };
    const onScroll = () => { if (!ticking) { requestAnimationFrame(updateScroll); ticking = true; } };
    const onPointer = event => {
      root.style.setProperty("--pointer-x", `${event.clientX}px`);
      root.style.setProperty("--pointer-y", `${event.clientY}px`);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    updateScroll();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <div className="site-shell">
    <div className="scroll-progress" aria-hidden="true"><span /></div>
    <div className="ambient-cursor" aria-hidden="true" />
    <div className="page-grid" aria-hidden="true" />
    <header className="site-header">
      <a className="identity" href="#top" aria-label="Annalakshmi, back to top">
        <span className="identity-mark">AN<span>↗</span></span>
        <span className="identity-copy"><b>ANNALAKSHMI N M</b><small>FULL STACK DEVELOPER</small></span>
      </a>
      <nav className={menuOpen ? "main-nav is-open" : "main-nav"}>
        {nav.map(([label, href], i) => <a key={label} href={href} onClick={() => setMenuOpen(false)}><span>0{i + 1}</span>{label}</a>)}
      </nav>
      <div className="header-actions">
        <button className="command-button" onClick={() => setSearchOpen(true)}><Search size={15} /><span>Find something</span><kbd>⌘ K</kbd></button>
        <a className="header-contact" href="#contact">Let's connect <ArrowUpRight size={15} /></a>
        <button className="mobile-toggle" onClick={() => setMenuOpen(value => !value)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      </div>
    </header>

    <main id="top">
      <section className="hero" ref={heroRef} onPointerMove={handleHeroPointer} onPointerLeave={resetHeroPointer}>
        <div className="hero-noise" />
        <div className="hero-copy">
          <motion.div initial="hidden" animate="show" variants={reveal}>
            <div className="availability"><span className="availability-dot" /> SOFTWARE ENGINEERING · BENGALURU, INDIA</div>
            <p className="hero-overline">HELLO, I'M ANNALAKSHMI <span>✳</span></p>
            <h1>I connect the<br /><em>dots</em> between<br />logic &amp; experience<span className="title-period">.</span></h1>
            <p className="hero-intro">A .NET Full Stack Developer who enjoys working across the stack — translating requirements into reliable backend logic, useful APIs and thoughtful interfaces.</p>
            <div className="hero-ctas">
              <a href="#experience" className="button button-dark">Explore my journey <ArrowDown size={16} /></a>
              <a href="/resume.pdf" className="button button-outline" download>Download resume <Download size={15} /></a>
            </div>
            <div className="hero-quick-links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>
              <span><MapPin size={15} /> {profile.location}</span>
            </div>
          </motion.div>
        </div>

        <motion.div className="hero-visual-wrap" initial={{ opacity: 0, scale: .9, x: 35 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: .95, delay: .16, ease: [.2, .7, .2, 1] }}>
          <div className="orbit-label orbit-label-top">A LITTLE ABOUT MY WORLD</div>
          <div className="portrait-stage" aria-label="Annalakshmi portrait and technology stack">
            <div className="stage-halo halo-one" /><div className="stage-halo halo-two" />
            <svg className="orbit-svg" viewBox="0 0 520 520" aria-hidden="true">
              <defs><linearGradient id="orbitStroke" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#ff8b67"/><stop offset="55%" stopColor="#a48cff"/><stop offset="100%" stopColor="#73d7ca"/></linearGradient></defs>
              <ellipse cx="260" cy="260" rx="220" ry="112" fill="none" stroke="url(#orbitStroke)" strokeWidth="1.2" strokeDasharray="5 8" className="orbit-path orbit-path-one"/>
              <ellipse cx="260" cy="260" rx="205" ry="160" fill="none" stroke="#ffffff2b" strokeWidth="1" transform="rotate(62 260 260)" className="orbit-path orbit-path-two"/>
              <path d="M58 302 C125 405 355 430 459 260" fill="none" stroke="#a48cff66" strokeDasharray="3 7" />
            </svg>
            <div className="portrait-frame">
              <div className="portrait-frame-top"><span>AN / 001</span><span>THE PERSON BEHIND THE CODE</span></div>
              <img src="/annalakshmi-portrait.webp" alt="Annalakshmi N M" />
              <div className="portrait-frame-bottom"><b>Curious mind.</b><span>Developer by craft.</span></div>
            </div>
            <motion.div className="orbit-chip chip-dotnet" animate={{ y: [0, -8, 0], rotate: [-3, 1, -3] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}><span className="chip-icon">C#</span><span><b>C# / .NET</b><small>BACKEND</small></span></motion.div>
            <motion.div className="orbit-chip chip-angular" animate={{ y: [0, 7, 0], rotate: [2, -2, 2] }} transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}><span className="chip-icon chip-cyan">UI</span><span><b>Angular / Next.js</b><small>FRONTEND</small></span></motion.div>
            <motion.div className="orbit-chip chip-data" animate={{ y: [0, -6, 0] }} transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}><Database size={16}/><span><b>MySQL</b><small>DATA</small></span></motion.div>
            <div className="floating-stamp"><span>BUILD</span><b>WITH</b><span>INTENTION</span><i>✳</i></div>
            <div className="orbit-node node-orange" /><div className="orbit-node node-blue" /><div className="orbit-node node-green" />
          </div>
          <div className="orbit-label orbit-label-bottom"><span>01</span> PEOPLE FIRST. SYSTEMS THINKING. CONTINUOUS LEARNING.</div>
        </motion.div>

        <div className="hero-bottom-line"><span>SCROLL TO TRACE THE JOURNEY</span><span className="scroll-line" /><span>01 / 07</span></div>
      </section>

      <section className="proof-band" aria-label="Professional highlights">
        <div><span className="proof-symbol">✳</span><small>PROFESSIONAL EXPERIENCE</small><b>1+ year</b></div>
        <div><span className="proof-symbol">↗</span><small>HEALTHCARE DOMAIN</small><b>Full-stack delivery</b></div>
        <div><span className="proof-symbol">◎</span><small>ACADEMIC FOUNDATION</small><b>8.4 CGPA · 1st Rank</b></div>
        <div><span className="proof-symbol">⌘</span><small>ENGINEERING FOCUS</small><b>.NET · APIs · UI</b></div>
      </section>

      <div className="kinetic-ticker" aria-label="Full stack development disciplines">
        <div className="ticker-track">
          {["C# & .NET", "API DESIGN", "DATA SYSTEMS", "ANGULAR", "REACT", "PROBLEM SOLVING", "C# & .NET", "API DESIGN", "DATA SYSTEMS", "ANGULAR", "REACT", "PROBLEM SOLVING"].map((item, i) => <span key={`${item}-${i}`}>{item}<i>✳</i></span>)}
        </div>
      </div>

      <div className="storyline">
        <section className="content-section about-section" id="about">
          <SectionHeading number="01" label="THE PERSON BEHIND THE STACK" title={<>A little logic.<br /><em>A lot of curiosity.</em></>} aside="GET TO KNOW ME" />
          <div className="about-layout">
            <motion.div className="about-pullquote" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }}>
              <div className="quote-mark">“</div>
              <p>I like seeing the whole picture — how a requirement becomes an API, how data moves, and how the final experience feels to someone using it.</p>
              <div className="quote-credit"><span className="quote-line" /> A NOTE ON HOW I WORK</div>
              <div className="quote-decoration">✳</div>
            </motion.div>
            <motion.div className="about-description" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }}>
              <span className="micro-label">MY STORY / 001</span>
              <p>{profile.summary}</p>
              <p>From building responsive interfaces early in my journey to maintaining a healthcare application today, my work has grown across frontend, backend and data layers. I enjoy breaking down a problem, tracing its cause and shipping a solution that is clear and maintainable.</p>
              <a className="text-link" href="#experience">Follow the journey <ArrowRight size={16}/></a>
            </motion.div>
          </div>
          <div className="work-principles">
            <div><span>01 / UNDERSTAND</span><b>Start with the requirement</b><p>Translate what a feature needs to do into a solution that makes sense.</p></div>
            <div><span>02 / CONNECT</span><b>Think across the stack</b><p>Follow the thread from UI and API logic through to the data layer.</p></div>
            <div><span>03 / IMPROVE</span><b>Make it more dependable</b><p>Debug, find root causes, test and keep improving application stability.</p></div>
          </div>
        </section>

        <section className="content-section skills-section" id="skills">
          <SectionHeading number="02" label="MY TOOLKIT" title={<>Different layers.<br /><em>One connected stack.</em></>} aside="TOOLS I WORK WITH" />
          <div className="skills-intro"><p>My toolkit moves from backend logic to the interface, with data and cloud tools supporting the journey in between.</p><span>HOVER OVER A CARD TO EXPLORE ↗</span></div>
          <div className="skills-grid">
            {skills.map((group, i) => {
              const Icon = iconMap[group.icon] || Code2;
              return <motion.article className={`skill-tile skill-tile-${i + 1}`} key={group.group} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: .15 }} whileHover={{ y: -7, rotateX: 2, rotateY: i % 2 ? -2 : 2 }}>
                <div className="skill-tile-head"><span>0{i + 1}</span><Icon size={21}/></div>
                <h3>{group.group}</h3><p>{group.note}</p>
                <div className="skill-pills">{group.items.map(item => <span key={item}>{item}</span>)}</div>
                <div className="tile-corner">↗</div>
              </motion.article>;
            })}
          </div>
          <div className="stack-route"><span>BACKEND</span><i /><span>API</span><i /><span>DATA</span><i /><span>FRONTEND</span><i /><span>DELIVERY</span></div>
        </section>

        <section className="content-section experience-section" id="experience">
          <SectionHeading number="03" label="THE WORK SO FAR" title={<>Learning by building.<br /><em>Growing with every release.</em></>} aside="EXPERIENCE" />
          <div className="experience-thread">
            <div className="thread-spine"><span className="thread-spine-dot" /></div>
            {experience.map((item, i) => <motion.article className="experience-card" key={item.company} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }}>
              <div className="experience-date"><span>0{i + 1}</span><b>{item.date}</b>{i === 0 && <small>CURRENT ROLE</small>}</div>
              <div className="experience-details">
                <div className="experience-company-row"><span className="company-marker">{i === 0 ? "A" : i === 1 ? "L" : "H"}</span><div><h3>{item.title}</h3><h4>{item.company}</h4></div></div>
                {item.context && <p className="experience-context">{item.context}</p>}
                <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>
                {item.award && <div className="recognition"><Award size={16}/><span>{item.award}</span><span className="recognition-tag">RECOGNITION</span></div>}
              </div>
            </motion.article>)}
          </div>
        </section>

        <section className="content-section projects-section" id="projects">
          <SectionHeading number="04" label="SELECTED WORK" title={<>Things I've helped<br /><em>bring to life.</em></>} aside="PROJECT SNAPSHOTS" />
          <div className="projects-intro"><p>These snapshots reflect the work I've contributed to so far. I'm looking forward to adding a few complete, end-to-end builds here next.</p><span>MORE BUILDS IN PROGRESS <span className="pulse-dot"/></span></div>
          <div className="projects-grid">
            {projects.map((project, i) => <motion.article className={`project-card project-card-${i + 1}`} key={project.name} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: .15 }} whileHover={{ y: -6 }}>
              <div className="project-art">
                <span className="project-count">WORK / {project.number}</span>
                <div className={`project-artwork artwork-${i + 1}`}>
                  {i === 0 ? <div className="health-art"><span className="health-cross">+</span><span className="health-ring ring-a"/><span className="health-ring ring-b"/></div> :
                   i === 1 ? <div className="myit-art"><span>MY</span><b>IT</b><span>CAREER</span></div> :
                   i === 2 ? <div className="school-art"><GraduationCap size={64}/><span>LEARN / GROW / LEAD</span></div> :
                   <div className="react-art"><Braces size={66}/><span>UI ↔ API</span></div>}
                </div>
                <span className="project-type">{project.type.toUpperCase()}</span>
              </div>
              <div className="project-body">
                <div className="project-heading"><span className="project-index">{project.number}</span><h3>{project.name}</h3>{project.url && <a href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}><ExternalLink size={17}/></a>}</div>
                <p>{project.desc}</p>
                <div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
                {project.note && <small className="project-note">{project.note}</small>}
                {project.url && <a className="project-link" href={project.url} target="_blank" rel="noreferrer">Visit live website <ArrowUpRight size={14}/></a>}
              </div>
            </motion.article>)}
          </div>
          <div className="project-next"><span className="next-icon">+</span><div><b>What's next?</b><p>New end-to-end projects are on the roadmap. This space will grow with them.</p></div><span className="next-tag">IN PROGRESS</span></div>
        </section>

        <section className="content-section learning-section" id="education">
          <SectionHeading number="05" label="FOUNDATIONS & GROWTH" title={<>The learning behind<br /><em>the doing.</em></>} aside="EDUCATION & CERTIFICATIONS" />
          <div className="learning-grid">
            <motion.div className="education-card" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <div className="education-top"><GraduationCap size={25}/><span>ACADEMIC FOUNDATION</span></div>
              <span className="education-date">{education.date}</span>
              <h3>{education.degree}</h3><p>{education.school}</p>
              <div className="education-result"><b>8.4</b><span>CGPA / 10<br/>FIRST RANK · COMPUTER SCIENCE</span></div>
              <div className="education-watermark">01</div>
            </motion.div>
            <div className="certifications-card">
              <div className="certification-heading"><span>LEARNING NEVER STOPS</span><Award size={20}/></div>
              {certifications.map((cert, i) => <motion.div className="certification-row" key={cert} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }}><span>0{i + 1}</span><p>{cert}</p><ChevronRight size={16}/></motion.div>)}
              <div className="learning-footnote">FORMAL TRAINING · CONTINUOUS PRACTICE · CURIOSITY</div>
            </div>
          </div>
        </section>

        <section className="content-section contact-section" id="contact">
          <div className="contact-main">
            <SectionHeading number="06" label="LET'S START A CONVERSATION" title={<>Have something<br /><em>in mind?</em></>} aside="GET IN TOUCH" />
            <p>Whether it's a role, a project idea or a conversation about technology, feel free to reach out. I'd be happy to connect.</p>
            <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={18}/></a>
            <div className="contact-socials">
              <a href={`https://wa.me/91${profile.phone}?text=${encodeURIComponent("Hi Annalakshmi, I visited your portfolio and would like to connect.")}`} target="_blank" rel="noreferrer"><MessageCircle size={17}/> WhatsApp</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
            </div>
          </div>
          <form className="message-card" onSubmit={sendContact}>
            <div className="message-card-top"><span>DROP A NOTE</span><span>✳</span></div>
            <label>Your name<input name="name" required placeholder="Name" autoComplete="name"/></label>
            <label>Your email<input name="email" type="email" required placeholder="you@example.com" autoComplete="email"/></label>
            <label>What's on your mind?<textarea name="message" required rows="4" placeholder="Write your message here…"/></label>
            <input className="botcheck" name="botcheck" tabIndex="-1" autoComplete="off" aria-hidden="true"/>
            <button className="send-button" type="submit" disabled={contactState.status === "sending"}>{contactState.status === "sending" ? "Sending…" : "Send message"} <Send size={16}/></button>
            {contactState.status !== "idle" && <p className={`form-feedback ${contactState.status}`} role="status">{contactState.status === "success" && <Check size={15}/>} {contactState.message}</p>}
            <small className="form-privacy">Your message goes directly to Annalakshmi's inbox through Web3Forms.</small>
          </form>
        </section>
      </div>
    </main>

    <footer className="site-footer">
      <a className="footer-brand" href="#top"><span className="identity-mark">AN<span>↗</span></span><span>ANNALAKSHMI N M<small>.NET FULL STACK DEVELOPER</small></span></a>
      <span className="footer-note">BUILT WITH CURIOSITY · © {new Date().getFullYear()} ANNALAKSHMI N M</span>
      <a href="#top" className="back-top">BACK TO TOP ↑</a>
    </footer>

    <div className="chapter-rail" aria-hidden="true"><span>SCROLL / EXPLORE</span><i /><b>AN — 2026</b></div>
    <a className="floating-whatsapp" href={`https://wa.me/91${profile.phone}?text=${encodeURIComponent("Hi Annalakshmi, I visited your portfolio and would like to connect.")}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={21}/></a>
    <button className="floating-assistant" onClick={() => setChatOpen(true)}><Sparkles size={17}/><span>Ask my portfolio</span><i/></button>

    <AnimatePresence>
      {searchOpen && <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => e.target === e.currentTarget && setSearchOpen(false)}>
        <motion.div className="search-dialog" initial={{ y: 22, scale: .98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 15, scale: .98 }}>
          <div className="search-dialog-input"><Search size={19}/><input ref={searchInputRef} value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search skills, projects, experience…"/><kbd>ESC</kbd></div>
          <div className="search-dialog-results">{results.map((item, i) => <a href={item.href} key={`${item.title}-${i}`} onClick={() => setSearchOpen(false)}><span><b>{item.title}</b><small>{item.description}</small></span><ArrowUpRight size={16}/></a>)}{!results.length && <p>No matches yet. Try ".NET", "healthcare" or "education".</p>}</div>
          <div className="search-dialog-footer"><span>SEARCH THE PORTFOLIO</span><span>CTRL / ⌘ + K</span></div>
        </motion.div>
      </motion.div>}
    </AnimatePresence>

    <AnimatePresence>
      {chatOpen && <motion.aside className="assistant-window" initial={{ opacity: 0, y: 24, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: .97 }}>
        <div className="assistant-header"><div className="assistant-avatar"><Sparkles size={19}/></div><div><b>Portfolio companion</b><small><span/> Here to help you explore</small></div><button onClick={() => setChatOpen(false)} aria-label="Close assistant"><X size={19}/></button></div>
        <div className="assistant-messages">{messages.map((message, i) => <div className={`assistant-message ${message.role}`} key={i}>{message.content}</div>)}{chatLoading && <div className="assistant-message assistant thinking">Thinking<span className="thinking-dots">…</span></div>}</div>
        <div className="assistant-suggestions">{["Tell me about her .NET experience","What technologies does she use?","Show me her projects"].map(text => <button key={text} onClick={() => setChatInput(text)}>{text}</button>)}</div>
        <form className="assistant-input" onSubmit={sendChat}><input value={chatInput} onChange={e => setChatInput(e.target.value)} placeholder="Ask about Annalakshmi…"/><button type="submit" disabled={chatLoading || !chatInput.trim()} aria-label="Send question"><Send size={17}/></button></form>
        <div className="assistant-footnote">Answers are grounded in the information on this portfolio.</div>
      </motion.aside>}
    </AnimatePresence>
  </div>;
}

export default App;
