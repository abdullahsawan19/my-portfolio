"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const projects = [
  {
    name: "The Apex Club",
    image: "/images/the-apex-club.png",
    type: ["TRACK-DAY BOOKING PLATFORM", "منصة حجز تجارب القيادة"],
    summary: [
      "Private track-day bookings, secure payments, and an AI car concierge, built as one full-stack product.",
      "حجوزات خاصة لتجارب القيادة ومدفوعات آمنة ومساعد ذكي للسيارات، في منتج Full Stack متكامل.",
    ],
    proof: ["Double-booking prevention", "منع الحجز المزدوج"],
    stack: ["Next.js", "TypeScript", "MongoDB", "Stripe"],
    github: "https://github.com/abdullahsawan19/the-apex-club",
    live: "https://the-apex-club.vercel.app",
  },
  {
    name: "Nova Dental",
    image: "/images/nova-dental.png",
    type: ["CLINIC MANAGEMENT SYSTEM", "نظام إدارة عيادات الأسنان"],
    summary: [
      "A booking and operations platform with secure role-based views for administrators, doctors, and patients.",
      "منصة للحجوزات وإدارة العيادة، بصلاحيات آمنة للمديرين والأطباء والمرضى.",
    ],
    proof: ["Role-based access", "صلاحيات حسب دور المستخدم"],
    stack: ["React", "Redux Toolkit", "Node.js", "MongoDB"],
    github: "https://github.com/abdullahsawan19/Nova-Dental-Management-System",
    live: "https://dentistdentalclinic.vercel.app",
  },
  {
    name: "TeachBase",
    image: "/images/teachbase.jpg",
    type: ["MULTI-TENANT EDUCATION SAAS", "منصة تعليمية متعددة الأكاديميات"],
    summary: [
      "A white-label learning platform that gives independent academies their own branded digital campus.",
      "منصة تعليمية بهوية قابلة للتخصيص، تمنح كل أكاديمية مساحة تعليم رقمية خاصة بها.",
    ],
    proof: ["Custom academy branding", "هوية مستقلة لكل أكاديمية"],
    stack: ["React", "Supabase", "TanStack Query", "Recharts"],
    github: "https://github.com/abdullahsawan19/Multi-Tenant-SaaS-DEPI-GP",
    live: "https://multi-tenant-saas-depi-gp.vercel.app",
  },
  {
    name: "PromptSpace",
    image: "/images/promptspace.jpg",
    type: ["COLLABORATIVE AI SAAS", "منصة تعاونية للذكاء الاصطناعي"],
    summary: [
      "A shared workspace to organize AI prompts, collaborate with a team, and track every iteration.",
      "مساحة عمل لتنظيم Prompts الذكاء الاصطناعي والتعاون مع الفريق ومتابعة الإصدارات.",
    ],
    proof: ["PostgreSQL row-level security", "عزل البيانات باستخدام RLS"],
    stack: ["React", "Supabase", "PostgreSQL", "Tailwind"],
    github: "https://github.com/abdullahsawan19/Prompt-Space",
    live: "https://prompt-space-phi.vercel.app",
  },
];

const skills = [
  "React.js", "Next.js", "TypeScript", "JavaScript ES6+", "Node.js", "Express.js",
  "MongoDB", "Supabase", "PostgreSQL", "Redux Toolkit", "TanStack Query",
  "Tailwind CSS", "shadcn/ui", "Material UI", "React Hook Form", "Zod",
  "REST APIs", "Auth.js", "Stripe", "Data Structures & Algorithms", "Git & GitHub",
];

const experience = [
  {
    date: ["NOV 2025 — PRESENT", "نوفمبر ٢٠٢٥ — الآن"],
    title: ["Freelance Frontend Developer", "مطوّر واجهات مستقل"],
    org: ["Self-employed", "عمل حر"],
    body: [
      "Build and ship responsive client applications, from React interfaces and API integration through deployment. Recent work includes Nova Dental.",
      "أبني وأنشر تطبيقات متجاوبة للعملاء، من واجهات React وربط APIs حتى النشر. من أحدث مشاريعي Nova Dental.",
    ],
    tags: ["React", "Next.js", "Client projects"],
  },
  {
    date: ["NOV 2025 — JUL 2026", "نوفمبر ٢٠٢٥ — يوليو ٢٠٢٦"],
    title: ["React.js Web Developer Trainee", "متدرب تطوير ويب بـ React.js"],
    org: ["DEPI", "مبادرة DEPI"],
    body: [
      "Built React applications with reusable components, Redux Toolkit, and REST APIs. Led a six-person team to deliver TeachBase, a multi-tenant SaaS graduation project.",
      "طوّرت تطبيقات React بمكونات قابلة لإعادة الاستخدام وRedux Toolkit وREST APIs. قدت فريقًا من ستة أفراد لبناء TeachBase، مشروع تخرج SaaS متعدد الأكاديميات.",
    ],
    tags: ["React", "Redux Toolkit", "Team lead"],
  },
  {
    date: ["JUL 2025 — SEP 2025", "يوليو ٢٠٢٥ — سبتمبر ٢٠٢٥"],
    title: ["MEAN Stack Web Developer Trainee", "متدرب تطوير ويب بـ MEAN Stack"],
    org: ["NTI", "المعهد القومي للاتصالات"],
    body: [
      "Completed a 210-hour MEAN Stack program with a 100% final score, building full-stack applications through project-based learning.",
      "أنهيت برنامج MEAN Stack لمدة ٢١٠ ساعات بدرجة نهائية ١٠٠٪، وطوّرت تطبيقات متكاملة بالتعلم القائم على المشاريع.",
    ],
    tags: ["MongoDB", "Express.js", "Angular", "Node.js"],
  },
  {
    date: ["JUN 2026", "يونيو ٢٠٢٦"],
    title: ["Bachelor of Business Information Systems", "بكالوريوس نظم معلومات الأعمال"],
    org: ["BIS", "BIS"],
    body: [
      "Graduated with a degree in Business Information Systems.",
      "تخرجت بدرجة البكالوريوس في نظم معلومات الأعمال.",
    ],
    tags: [],
  },
];

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Abdullah Sawan",
  jobTitle: "Frontend Developer",
  description:
    "React.js and Next.js frontend developer in Cairo, Egypt, with hands-on backend experience building full-stack products.",
  email: "abdullahsawan19@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cairo",
    addressCountry: "EG",
  },
  knowsAbout: [
    "React.js",
    "Next.js",
    "Frontend development",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "Full-stack development",
  ],
  sameAs: [
    "https://github.com/abdullahsawan19",
    "https://linkedin.com/in/abdullah-sawan",
  ],
};

function readPreference(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function savePreference(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // The controls still work for the current visit if storage is unavailable.
  }
}

export default function Home() {
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [dark, setDark] = useState(false);
  const ar = lang === "ar";

  useEffect(() => {
    setLang(readPreference("portfolio-language") === "ar" ? "ar" : "en");
    setDark(readPreference("portfolio-theme") === "dark");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = ar ? "rtl" : "ltr";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [lang, ar, dark]);

  useEffect(() => {
    document.documentElement.classList.add("motion-ready");
    const nodes = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return () => document.documentElement.classList.remove("motion-ready");
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -28px 0px" });
    nodes.forEach((node) => observer.observe(node));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  function toggleLanguage() {
    const next = ar ? "en" : "ar";
    setLang(next);
    savePreference("portfolio-language", next);
  }

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    savePreference("portfolio-theme", next ? "dark" : "light");
  }

  return (
    <main className={`site ${dark ? "dark-theme" : "light-theme"}`} lang={lang} dir={ar ? "rtl" : "ltr"}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }} />
      <header className="topbar wrap">
        <a className="wordmark" href="#home" aria-label="Abdullah Sawan home">
          <span className="brand-mark">AS</span><span>Abdullah Sawan</span>
        </a>
        <nav aria-label={ar ? "التنقل الرئيسي" : "Main navigation"}>
          <a href="#work">{ar ? "المشاريع" : "Work"}</a>
          <a href="#about">{ar ? "عني" : "About"}</a>
          <a href="#experience">{ar ? "الخبرة" : "Experience"}</a>
          <a className="nav-contact" href="#contact">{ar ? "تواصل معي" : "Let's talk"}<span aria-hidden="true">↗</span></a>
          <button type="button" className="utility-toggle" onClick={toggleLanguage} aria-pressed={ar} aria-label={ar ? "Switch to English" : "التبديل إلى العربية"}>{ar ? "EN" : "عربي"}</button>
          <button type="button" className="utility-toggle theme-toggle" onClick={toggleTheme} aria-pressed={dark} aria-label={dark ? (ar ? "تفعيل الوضع الفاتح" : "Switch to light mode") : (ar ? "تفعيل الوضع الداكن" : "Switch to dark mode")}>{dark ? "☼" : "☾"}</button>
        </nav>
      </header>

      <section className="hero wrap" id="home">
        <div className="hero-copy reveal">
          <div className="hero-kicker"><span className="live-dot" />{ar ? "مطوّر واجهات · React.js" : "FRONTEND DEVELOPER · REACT.JS"}<span className="kicker-slash">/</span>{ar ? "القاهرة" : "CAIRO, EGYPT"}</div>
          <p className="hero-index">FIELD NOTE <b>001</b><span>—</span>{ar ? "واجهة + أنظمة" : "INTERFACES + SYSTEMS"}</p>
          <h1>{ar ? <>واجهات متقنة،<br /><span>وتفكير Full Stack.</span></> : <>Frontend craft,<br /><span>full-stack thinking.</span></>}</h1>
          <p className="hero-description">{ar ? "أنا عبدالله، متخصص في React.js وNext.js. أبني واجهات واضحة وسريعة، وعندي خبرة عملية في الـBackend من خلال مشاريع Full Stack بـ Node.js وExpress وقواعد البيانات." : "I'm Abdullah, a React.js and Next.js frontend developer. I build clear, fast interfaces, with hands-on backend experience from full-stack projects using Node.js, Express, and databases."}</p>
          <div className="capability-track" dir="ltr" aria-label={ar ? "React.js ثم Backend ثم Full Stack" : "React.js to backend to full stack"}>
            <span className="capability-node react-node">React.js</span><span className="capability-connector" aria-hidden="true"><i /></span><span className="capability-node">Node.js + DB</span><span className="capability-connector" aria-hidden="true"><i /></span><span className="capability-node">Full Stack</span>
          </div>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">{ar ? "استكشف المشاريع" : "Explore projects"}<span aria-hidden="true">↓</span></a>
            <a className="text-link" href="mailto:abdullahsawan19@gmail.com" target="_blank" rel="noreferrer">{ar ? "تواصل معي" : "Get in touch"}<span aria-hidden="true">↗</span></a>
            <a className="text-link cv-link" href="https://drive.google.com/file/d/1PTyYHwFrPpfxcBmGk_PuNrIks8y8lprr/view?usp=sharing" target="_blank" rel="noreferrer">{ar ? "السيرة الذاتية" : "View CV"}<span aria-hidden="true">↗</span></a>
          </div>
          <div className="social-links">
            <a className="social-link" href="https://github.com/abdullahsawan19" target="_blank" rel="noreferrer"><GitHubIcon /><span>GitHub</span><span aria-hidden="true">↗</span></a>
            <a className="social-link" href="https://linkedin.com/in/abdullah-sawan" target="_blank" rel="noreferrer"><LinkedInIcon /><span>LinkedIn</span><span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <div className="portrait-stage reveal">
          <div className="stage-coordinate coordinate-top">30° 13&apos; N<br />31° 28&apos; E</div>
          <div className="portrait-orbit orbit-a" /><div className="portrait-orbit orbit-b" />
          <div className="portrait-card">
            <Image src="/images/abdullah-sawan.jpg" alt={ar ? "عبدالله سوان، مطوّر واجهات React.js" : "Abdullah Sawan, React.js frontend developer"} fill priority unoptimized sizes="(max-width: 850px) 82vw, 440px" />
            <span className="portrait-card-tag">AS / 01</span>
            <span className="portrait-card-caption">{ar ? "واجهة · أنظمة · إطلاق" : "INTERFACE · SYSTEMS · SHIP"}</span>
          </div>
          <div className="stage-note note-react"><span>01</span> REACT.JS</div>
          <div className="stage-note note-build"><span className="live-dot" /> BUILDING IN CAIRO</div>
          <span className="stage-cross cross-one">+</span><span className="stage-cross cross-two">+</span>
        </div>
        <div className="hero-baseline"><span>{ar ? "تطوير واجهات مستقل" : "INDEPENDENT FRONTEND DEVELOPER"}</span><span className="baseline-rule" /><span>30° 13&apos; N / 31° 28&apos; E</span></div>
      </section>

      <section className="proof-strip"><div className="proof-line wrap reveal">
        <span>{ar ? "٤+ تطبيقات منشورة" : "4+ apps shipped"}</span><i>✳</i><span>{ar ? "٥+ عملاء" : "5+ clients served"}</span><i>✳</i><span>{ar ? "أكثر من سنة خبرة في العمل الحر" : "1+ year of freelance experience"}</span>
      </div></section>

      <section className="work-section" id="work"><div className="wrap">
        <div className="section-heading reveal"><div><p className="section-kicker">{ar ? "سجل المشاريع" : "BUILD LOG"}<span> / 01—04</span></p><h2>{ar ? <>مشاريع من<br /><span>الفكرة إلى النشر.</span></> : <>Selected builds,<br /><span>shipped with intent.</span></>}</h2></div><p className="section-note">{ar ? <>كل مشروع يحل مشكلة مختلفة.<br />اسحب الفكرة، ابنِ النظام، ثم أطلقه.</> : <>Different problems. Different systems.<br />From first sketch to live product.</>}</p></div>
        <div className="project-grid">{projects.map((project, index) => <article className={`project project-${index + 1} reveal`} key={project.name}>
          <div className="project-overline"><span>CASE / 0{index + 1}</span><span className="project-status"><i />{ar ? "مباشر" : "LIVE"}</span></div>
          <a className="project-art" href={project.live} target="_blank" rel="noreferrer" aria-label={`${ar ? "مشاهدة مشروع" : "View project"} ${project.name}`}>
            <Image src={project.image} alt={`${project.name} ${ar ? "لقطة من الموقع" : "website screenshot"}`} fill unoptimized sizes="(max-width: 850px) 90vw, 620px" />
            <span className="project-index">0{index + 1}</span><span className="project-open" aria-hidden="true">↗</span>
          </a>
          <div className="project-info"><div className="project-title-row"><div><p className="project-type">{project.type[ar ? 1 : 0]}</p><h3>{project.name}</h3></div><div className="project-links"><a className="github-project-link" href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.name} on GitHub`}><GitHubIcon /><span>CODE ↗</span></a><a href={project.live} target="_blank" rel="noreferrer" aria-label={`Live demo of ${project.name}`}>{ar ? "عرض" : "LIVE"} ↗</a></div></div>
            <p className="project-description">{project.summary[ar ? 1 : 0]}</p><p className="project-proof"><span>↳</span>{project.proof[ar ? 1 : 0]}</p>
          </div><div className="tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
        </article>)}</div>
      </div></section>

      <section className="about-section" id="about"><div className="wrap about-layout">
        <div className="about-intro reveal"><p className="section-kicker">{ar ? "طريقة شغلي" : "HOW I APPROACH A BUILD"}</p><h2>{ar ? <>من الواجهة،<br />لحد <span>ما يشتغل.</span></> : <>From the interface<br />to the <span>whole system.</span></>}</h2><p className="about-lead">{ar ? "أفكر كمطوّر واجهات، وأفهم المنتج كمنظومة كاملة." : "Frontend is my focus. Full-stack thinking helps me build the whole experience."}</p><div className="about-stamp"><span>CAIRO<br />EGYPT</span><i>✳</i></div></div>
        <div className="about-detail reveal"><p>{ar ? "أركز على React.js وNext.js، وأحب تحويل الأفكار المعقدة إلى تجارب واضحة وسريعة. خبرتي في الـBackend وقواعد البيانات بتساعدني أبني الواجهة وأنا فاهم النظام اللي وراها: APIs، صلاحيات المستخدمين، تدفق البيانات، وتجربة المنتج كاملة." : "I focus on React.js and Next.js, turning complex ideas into clear, fast experiences. My backend and database experience helps me build interfaces with the whole system in mind: APIs, user roles, data flow, and the product experience end to end."}</p>
          <div className="capability-grid"><article><span>01 / UI</span><h3>{ar ? "واجهة واضحة" : "Interface craft"}</h3><p>{ar ? "مكونات متجاوبة، تفاصيل محسوبة، وتجربة مريحة على كل شاشة." : "Responsive components, thoughtful details, and a calm experience on every screen."}</p></article><article><span>02 / SYSTEMS</span><h3>{ar ? "أنظمة مترابطة" : "Connected systems"}</h3><p>{ar ? "ربط APIs، إدارة الحالة، قواعد بيانات وصلاحيات مستخدمين." : "API integration, state management, databases, and role-based access."}</p></article><article><span>03 / SHIP</span><h3>{ar ? "جاهز للإطلاق" : "Ready to ship"}</h3><p>{ar ? "من الفكرة والبناء حتى النشر والتفاصيل الأخيرة." : "From the first idea through implementation, deployment, and the final polish."}</p></article></div>
          <div className="skills"><span className="skills-label">{ar ? "أدوات وتقنيات" : "TOOLS IN THE WORKBENCH"}</span><div>{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
        </div>
      </div></section>

      <section className="experience-section" id="experience"><div className="wrap"><div className="section-heading reveal"><div><p className="section-kicker">{ar ? "المسار" : "FIELD HISTORY"}</p><h2>{ar ? <>خبرة اتبنت<br /><span>بالممارسة.</span></> : <>Learned by doing.<br /><span>Built by shipping.</span></>}</h2></div><p className="section-note">{ar ? "تدريب، تعاون، ومشاريع حقيقية." : "Training, collaboration, and real projects."}</p></div>
        <div className="timeline">{experience.map((item, index) => <article className="timeline-item reveal" key={item.title[0]}><div className="timeline-marker"><span>0{index + 1}</span><i /></div><div className="timeline-date">{item.date[ar ? 1 : 0]}</div><div className="timeline-content"><h3>{item.title[ar ? 1 : 0]} <span>· {item.org[ar ? 1 : 0]}</span></h3><p>{item.body[ar ? 1 : 0]}</p><div className="timeline-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div></article>)}</div>
      </div></section>

      <section className="contact-section" id="contact"><div className="wrap contact-inner reveal"><div className="contact-index">CONTACT / 04</div><p className="section-kicker">{ar ? "عندك فكرة تستاهل تتبني؟" : "HAVE A BUILD IN MIND?"}</p><h2>{ar ? <>خلّينا نبني<br /><span>حاجة تستاهل.</span></> : <>Let&apos;s build<br /><span>something real.</span></>}</h2><p className="contact-copy">{ar ? "متاح للعمل الحر والتعاون على مشاريع واجهات وFull Stack." : "Available for freelance work and collaborations across frontend and full-stack projects."}</p><div className="contact-actions"><a className="contact-email" href="mailto:abdullahsawan19@gmail.com" target="_blank" rel="noreferrer">abdullahsawan19@gmail.com <span aria-hidden="true">↗</span></a><a className="contact-phone" href="https://wa.me/201000525917" target="_blank" rel="noreferrer">WhatsApp: +20 100 052 5917 ↗</a></div><div className="contact-foot"><span>{ar ? "العبور، القاهرة، مصر" : "EL OBOUR, CAIRO, EGYPT"}</span><div><a href="https://linkedin.com/in/abdullah-sawan" target="_blank" rel="noreferrer"><LinkedInIcon /><span>LINKEDIN ↗</span></a><a href="https://github.com/abdullahsawan19" target="_blank" rel="noreferrer"><GitHubIcon /><span>GITHUB ↗</span></a></div></div></div></section>

      <footer className="footer wrap"><a className="wordmark" href="#home"><span className="brand-mark">AS</span><span>Abdullah Sawan</span></a><span>{ar ? "صُنع بعناية" : "BUILT WITH INTENT"} · © 2026</span><a href="#home">{ar ? "العودة للأعلى ↑" : "BACK TO TOP ↑"}</a></footer>
    </main>
  );
}

function GitHubIcon() {
  return <svg className="brand-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.3-2.61 5.24-5.1 5.52.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>;
}

function LinkedInIcon() {
  return <svg className="brand-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.98V9.24h2.95v9.51ZM6.45 7.94a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.81h-2.94v-4.63c0-1.1-.02-2.52-1.54-2.52-1.55 0-1.79 1.2-1.79 2.44v4.71H9.54V9.24h2.82v1.3h.04c.39-.74 1.35-1.52 2.78-1.52 2.97 0 3.52 1.95 3.52 4.49v5.24h.05Z" /></svg>;
}
