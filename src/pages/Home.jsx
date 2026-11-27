import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { GitHubCalendar } from "react-github-calendar";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Download,
  BookOpen,
  Trophy,
  Instagram,
  Briefcase,
  GraduationCap,
  ArrowUpRight,
  ArrowRight,
  Code2,
  Menu,
  X,
} from "lucide-react";
import { fadeIn } from "../animations/fadeIn";
import { mainProjects } from "./utils/mainProjects";
import ProjectScene from "../components/ProjectScene";
import WorkScene from "../components/WorkScene";
import HeroBackdrop from "../components/HeroBackdrop";
import { HeroTerminal, SpinBadge, TechMarquee } from "../components/HeroExtras";
import { sideProjects } from "./utils/sideProjects";
import { skills } from "./utils/skills";

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = [CURRENT_YEAR, CURRENT_YEAR - 1, CURRENT_YEAR - 2, CURRENT_YEAR - 3];

const Home = () => {
  const [scrolled, setScrolled] = useState(false);
  const [ghYear, setGhYear] = useState(CURRENT_YEAR);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top-hero");
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      if (hero) {
        const p = Math.min(1, window.scrollY / (hero.offsetHeight * 0.8));
        hero.style.setProperty("--hero-p", p.toFixed(3));
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll("[data-fade='true']");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -10% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close dropdown on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const navLinks = [
    { href: "#work", label: "Work" },
    { href: "#projects", label: "Projects" },
    { href: "#activity", label: "Activity" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <div className="bg-[#FAFAF7] text-black min-h-screen selection:bg-[#C5F542] overflow-x-hidden font-sans">
      <nav
        className={`fixed top-4 md:top-8 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
          scrolled ? "w-[92%] md:w-[600px]" : "w-[92%] md:w-[720px]"
        }`}
        aria-label="Primary"
      >
        <div className="bg-white border-2 border-black shadow-[4px_4px_0_0_#000] rounded-full px-5 md:px-8 py-3 md:py-4 flex justify-between items-center">
          <a
            href="#top"
            aria-label="Home — Faiz Zubair"
            className="font-black tracking-tighter text-xl md:text-2xl text-black bg-[#C5F542] px-3 py-0.5 rounded-md border-2 border-black"
          >
            FZ.
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex gap-7 text-xs uppercase tracking-[0.2em] font-bold text-black/70">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="nav-link">
                {l.label}
              </a>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 bg-[#C5F542] border-2 border-black rounded-full transition-transform duration-300"
            style={{ transform: mobileOpen ? "rotate(90deg)" : "rotate(0)" }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mobile dropdown — brutalist card under the nav pill */}
        <div
          className={`md:hidden absolute left-0 right-0 mt-3 origin-top transition-all duration-300 ${
            mobileOpen
              ? "opacity-100 scale-y-100 pointer-events-auto"
              : "opacity-0 scale-y-95 pointer-events-none"
          }`}
          aria-hidden={!mobileOpen}
        >
          <div className="bg-white border-2 border-black rounded-3xl shadow-[6px_6px_0_0_#000] p-3">
            <ul className="flex flex-col">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-center justify-between px-5 py-3.5 rounded-2xl text-base font-black uppercase tracking-widest text-black hover:bg-[#C5F542] hover:translate-x-1 transition-all"
                  >
                    <span className="flex items-center gap-3">
                      {l.label}
                    </span>
                    <ArrowRight
                      size={16}
                      className="text-black/30 group-hover:text-black transition-all"
                    />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 pt-3 border-t-2 border-black/10 flex items-center justify-between px-3">
              <span className="font-mono text-[11px] uppercase tracking-widest font-bold text-black/50">
                @ faizvk
              </span>
              <div className="flex gap-2">
                <a
                  href="https://github.com/faizvk"
                  aria-label="GitHub"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center w-9 h-9 bg-white border-2 border-black rounded-full hover:bg-[#C5F542] transition-colors"
                >
                  <Github size={14} />
                </a>
                <a
                  href="https://linkedin.com/in/faiz-zubair-vadakkayil"
                  aria-label="LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center w-9 h-9 bg-white border-2 border-black rounded-full hover:bg-[#C5F542] transition-colors"
                >
                  <Linkedin size={14} />
                </a>
                <a
                  href="mailto:faizvk14@gmail.com"
                  aria-label="Email"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center w-9 h-9 bg-white border-2 border-black rounded-full hover:bg-[#C5F542] transition-colors"
                >
                  <Mail size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Backdrop for mobile dropdown (tap outside to close) */}
      {mobileOpen && (
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
          className="md:hidden fixed inset-0 z-40 bg-black/10 backdrop-blur-[2px]"
        />
      )}

      {/* HERO */}
      <section
        id="top-hero"
        className="home-hero min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 relative overflow-hidden pt-24 pb-20 md:pb-12"
      >
        <div className="home-hero-bg absolute inset-0">
          <HeroBackdrop />
        </div>
        <div className="home-hero-veil absolute inset-0 pointer-events-none" />
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10 max-w-7xl mx-auto w-full">
          <div className="anim-fade-up order-1">
            <div className="flex items-center gap-3 mb-6 md:mb-8 flex-wrap">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#C5F542] text-black rounded-full border-2 border-black font-mono text-[11px] font-bold tracking-widest uppercase">
                <span className="w-2 h-2 bg-black rounded-full animate-pulse" />
                Open to chat
              </span>
              <span className="px-3 py-1 bg-white text-black rounded-full border-2 border-black font-mono text-[11px] font-bold tracking-widest uppercase">
                @ Synup
              </span>
            </div>
            <h1
              className="text-5xl xs:text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.85] mb-6 md:mb-8 text-black"
              {...fadeIn({ direction: "right", distance: 80, duration: 0.9 })}
            >
              FAIZ <br />
              ZUBAIR
              <span className="text-[#9BC91F]">.</span>
            </h1>
            <p
              className="max-w-xl text-black/70 text-lg md:text-xl leading-relaxed mb-10 md:mb-12 font-medium"
              {...fadeIn({ direction: "up", distance: 80, duration: 0.9 })}
            >
              <strong className="text-black font-black">Software Engineer</strong>{" "}
              at <strong className="text-black font-black">Synup</strong>, a
              local-marketing SaaS. I build full-stack products with Next.js,
              React, FastAPI and Rails — from AI agent tools (MCP) that let
              customers run the product from Claude and ChatGPT, to webhooks,
              public APIs and analytics reports — with a focus on making AI
              features reliable, secure and cost-aware.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <a
                href="#contact"
                className="group shine relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 bg-[#C5F542] text-black rounded-full font-black text-xs uppercase tracking-widest border-2 border-black shadow-[4px_4px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
              >
                <span>Get in touch</span>
                <ArrowUpRight size={16} className="arrow" />
              </a>
              <div className="flex gap-3 border-l-0 sm:border-l-2 border-black/10 pl-0 sm:pl-6">
                <a
                  href="https://github.com/faizvk"
                  aria-label="GitHub profile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white border-2 border-black rounded-full hover:bg-[#C5F542] transition-all shadow-[3px_3px_0_0_#000] hover:shadow-[1px_1px_0_0_#000] hover:translate-x-[2px] hover:translate-y-[2px]"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://linkedin.com/in/faiz-zubair-vadakkayil"
                  aria-label="LinkedIn profile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white border-2 border-black rounded-full hover:bg-[#C5F542] transition-all shadow-[3px_3px_0_0_#000] hover:shadow-[1px_1px_0_0_#000] hover:translate-x-[2px] hover:translate-y-[2px]"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="mailto:faizvk14@gmail.com"
                  aria-label="Send email"
                  className="p-3 bg-white border-2 border-black rounded-full hover:bg-[#C5F542] transition-all shadow-[3px_3px_0_0_#000] hover:shadow-[1px_1px_0_0_#000] hover:translate-x-[2px] hover:translate-y-[2px]"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="anim-fade-in relative flex justify-center lg:justify-end order-2">
            <div
              className="photo-tilt relative w-full max-w-[240px] sm:max-w-[340px] lg:max-w-[460px]"
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 14}deg`);
                e.currentTarget.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -14}deg`);
              }}
              onPointerLeave={(e) => {
                e.currentTarget.style.setProperty("--rx", "0deg");
                e.currentTarget.style.setProperty("--ry", "0deg");
              }}
            >
            <div className="absolute -top-10 -right-6 sm:-right-10 z-20">
              <SpinBadge />
            </div>
            <div className="hidden md:block absolute -bottom-12 -left-24 lg:-left-32 z-20">
              <HeroTerminal />
            </div>
            <div
              className="photo-tilt-card relative w-full max-w-[240px] sm:max-w-[340px] lg:max-w-[460px] aspect-4/5 rounded-[2rem] border-2 border-black bg-[#C5F542] overflow-hidden shadow-[8px_8px_0_0_#000]"
              {...fadeIn({ direction: "left", distance: 80, duration: 0.9 })}
            >
              <img
                src="/profile.jpg"
                alt="Portrait of Faiz Zubair"
                className="w-full h-full object-cover object-top grayscale contrast-110"
              />
            </div>
            </div>
          </div>
        </div>
      </section>

      <TechMarquee />

      {/* EXPERIENCE */}
      <section
        id="work"
        className="py-20 md:py-32 px-6 md:px-12 lg:px-24 bg-[#F0F0EA] border-y-2 border-black"
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 md:mb-16 flex items-end justify-between border-b-2 border-black pb-8">
            <div>
              <span className="inline-block bg-[#C5F542] text-black px-4 py-1.5 rounded-full border-2 border-black text-[11px] font-black uppercase tracking-widest shadow-[3px_3px_0_0_#000] mb-5">
                Experience
              </span>
              <h2
                className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-black"
                {...fadeIn({
                  direction: "right",
                  distance: 80,
                  duration: 0.9,
                })}
              >
                Where I work
              </h2>
            </div>
          </div>

          <div
            className="bg-white border-2 border-black rounded-[1.5rem] md:rounded-[2rem] p-8 md:p-12 shadow-[6px_6px_0_0_#000]"
            {...fadeIn({ direction: "up", distance: 80, duration: 0.9 })}
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 md:gap-12 pb-8 md:pb-10 border-b-2 border-black/10">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4 flex-wrap">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-[#C5F542] border-2 border-black rounded-full">
                    <Briefcase size={20} />
                  </div>
                  <span className="text-[11px] font-black uppercase tracking-[0.3em] text-black/65">
                    Feb 2026 — Present
                  </span>
                </div>
                <h3 className="text-2xl md:text-4xl font-black tracking-tight text-black mb-2">
                  Software Engineer
                </h3>
                <p className="text-lg md:text-xl font-bold text-black/70 mb-6">
                  Synup
                </p>
                <p className="text-sm md:text-base text-black/70 font-medium leading-relaxed max-w-2xl">
                  Working{" "}
                  <strong className="text-black font-black">
                    full-stack across FastAPI services and React frontends
                  </strong>{" "}
                  on AI agent tools and their evaluation, webhooks, public APIs,
                  an analytics report with its lead-gen widget and agency
                  dashboard, plus production support across the platform.
                </p>
              </div>
              <div className="flex md:flex-col gap-2 md:gap-3">
                <span className="text-[11px] font-black uppercase tracking-widest bg-black text-[#C5F542] px-3 py-1.5 rounded-full">
                  Full-time
                </span>
                <span className="text-[11px] font-black uppercase tracking-widest bg-white border-2 border-black px-3 py-1.5 rounded-full">
                  India
                </span>
              </div>
            </div>

            {/* Shipped at Synup — horizontal rail */}
            <div className="mt-8 md:mt-10">
              <h4 className="text-[11px] md:text-xs font-mono uppercase tracking-[0.3em] font-bold text-black/65 mb-6">
                Shipped
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                {[
                  {
                    title: "AI Agent Tools (MCP) for Claude & ChatGPT",
                    problem:
                      "Customers wanted to manage listings, reviews and posts without clicking through dashboards.",
                    built:
                      "Built MCP (Model Context Protocol) tools with OAuth sign-in, permission controls on every action and interactive in-chat cards, so users manage these features just by asking Claude or ChatGPT. Listed the server on 16 AI and developer marketplaces, including Cursor, the MCP Registry, Composio and RapidAPI.",
                    tech: ["MCP", "OAuth", "TypeScript", "GraphQL"],
                  },
                  {
                    title: "AI Agent Evaluation",
                    problem:
                      "An AI agent can look fine in a demo and still be slow, costly or wrong with real use.",
                    built:
                      "Evaluated Synup's AI agent in production for reliability, latency and token cost, tracing runs through logs, LLM usage data and code and benchmarking model routing; logged 150+ verified issues with root causes and fixes.",
                    tech: ["LLM Evals", "Model Routing", "Observability", "SQL"],
                  },
                  {
                    title: "Webhooks & Public REST API",
                    problem:
                      "Customers had to keep polling the API to find out when their data changed.",
                    built:
                      "Built a webhook system so customers are notified the moment their data changes, with HMAC-SHA256 signed payloads and idempotent Kafka delivery with retries. Expanded the public REST API with OpenAPI 3 docs.",
                    tech: ["Kafka", "Rails", "FastAPI", "OpenAPI 3"],
                  },
                  {
                    title: "Business Scan Report",
                    problem:
                      "Businesses had no single place to see how they look online.",
                    built:
                      "Built a report that scores any business's SEO, reviews, social media and listings on one shareable page: a FastAPI + PostgreSQL backend with background workers, LLM-powered analysis and PDF export, and a Next.js frontend.",
                    tech: ["FastAPI", "PostgreSQL", "Next.js", "LLMs"],
                  },
                  {
                    title: "Lead-Gen Widget & Agency Dashboard",
                    problem:
                      "Partners wanted the report on their own websites to capture leads.",
                    built:
                      "Turned the report into a lead-generation tool partners add to any website with a single 1–3 KB script tag, and built the React + GraphQL dashboard to track leads, customize branding and run bulk scans.",
                    tech: ["React", "TypeScript", "GraphQL", "Next.js"],
                  },
                  {
                    title: "Production Support",
                    problem:
                      "Customer workflows broke in ways that were slow to spot and fix.",
                    built:
                      "Fixed bugs across the AI agent platform (Next.js, Supabase, Rust) and the legacy Rails app, and made alerts clearer so issues are caught early.",
                    tech: ["Next.js", "Supabase", "Rust", "Rails"],
                  },
                  {
                    title: "Infrastructure & Automation",
                    problem:
                      "Background workers couldn't keep up with daily checks on directory websites.",
                    built:
                      "Resolved Kubernetes worker bottlenecks, raising daily Google-indexing checks on Synup's directory websites ~4×, and built Airflow DAGs and cron jobs for sitemaps, index checks and listing-change tracking.",
                    tech: ["Kubernetes", "Airflow", "Python", "AWS"],
                  },
                ].map((p, i) => (
                  <article
                    key={i}
                    className="group relative overflow-hidden flex flex-col bg-[#FAFAF7] border-2 border-black rounded-2xl p-5 md:p-6 hover:bg-[#EEFBC9] transition-colors"
                    {...fadeIn({
                      direction: "up",
                      distance: 60,
                      duration: 0.9,
                    })}
                  >
                    <WorkScene index={i} />
                    <h5 className="relative text-base md:text-lg font-black tracking-tight text-black mb-3">
                      {p.title}
                    </h5>
                    <p className="relative text-xs md:text-sm font-semibold text-black/70 mb-3 leading-relaxed">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-black/55 font-black mr-1">
                        Problem ·
                      </span>
                      {p.problem}
                    </p>
                    <p className="relative text-xs md:text-sm text-black/70 mb-4 leading-relaxed font-medium flex-1">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-black/55 font-black mr-1">
                        Built ·
                      </span>
                      {p.built}
                    </p>
                    <div className="relative flex flex-wrap gap-1.5 pt-3 border-t-2 border-black/10">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[11px] font-bold uppercase tracking-widest text-black bg-white border-2 border-black rounded-full px-2.5 py-1"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div
            className="mt-8 bg-white border-2 border-black rounded-[1.5rem] md:rounded-[2rem] p-8 md:p-10 shadow-[4px_4px_0_0_#000]"
            {...fadeIn({ direction: "up", distance: 80, duration: 0.9 })}
          >
            <div className="flex items-start gap-5">
              <div className="inline-flex items-center justify-center w-10 h-10 shrink-0 bg-white border-2 border-black rounded-full">
                <GraduationCap size={18} />
              </div>
              <div className="flex-1">
                <span className="text-[11px] font-black uppercase tracking-[0.3em] text-black/65">
                  2025 — Graduated
                </span>
                <h3 className="text-xl md:text-2xl font-black tracking-tight text-black mt-1">
                  B.Tech, Computer Science & Engineering
                </h3>
                <p className="text-sm md:text-base font-bold text-black/60">
                  Government College of Engineering, Kannur
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-20 md:py-32 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 md:mb-20 flex flex-col md:flex-row items-start md:items-end justify-between border-b-2 border-black pb-10 gap-4">
            <div>
              <span className="inline-block bg-[#C5F542] text-black px-4 py-1.5 rounded-full border-2 border-black text-[11px] font-black uppercase tracking-widest shadow-[3px_3px_0_0_#000] mb-5">
                Selected Work
              </span>
              <h2
                className="text-5xl md:text-8xl font-black tracking-tighter uppercase text-black"
                {...fadeIn({
                  direction: "right",
                  distance: 80,
                  duration: 0.9,
                })}
              >
                Projects
                <span className="text-[#9BC91F]">.</span>
              </h2>
              <p className="text-black/65 font-mono text-xs tracking-widest mt-4 uppercase font-bold">
                Production builds + documentation
              </p>
            </div>
            <span className="bg-white text-black px-4 py-2 rounded-full border-2 border-black text-[11px] font-black uppercase tracking-widest shadow-[3px_3px_0_0_#000]">
              {mainProjects.length} Projects
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {mainProjects.map((project, i) => (
              <Link
                key={i}
                to={`/projects/${project.slug}`}
                aria-label={`Read case study: ${project.title}`}
                className="card-press group bg-white border-2 border-black rounded-[1.5rem] md:rounded-[2rem] overflow-hidden flex flex-col"
                {...fadeIn({
                  direction: "up",
                  distance: 80,
                  duration: 0.9,
                })}
              >
                <div className="aspect-[16/10] relative overflow-hidden border-b-2 border-black bg-[#EEFBC9]">
                  <ProjectScene slug={project.slug} className="img-zoom" />
                  <span className="reveal-badge z-10 absolute bottom-4 left-4 bg-black text-[#C5F542] px-3 py-1.5 rounded-full border-2 border-black text-[11px] font-black uppercase tracking-widest">
                    View Case Study
                  </span>
                  <div className="reveal-badge z-10 absolute top-4 right-4 bg-[#C5F542] text-black p-2 rounded-full border-2 border-black">
                    <ArrowUpRight size={16} />
                  </div>
                </div>
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-black uppercase tracking-widest text-black bg-[#C5F542] border-2 border-black px-2.5 py-1 rounded-full"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black mb-1 text-black">
                    {project.title}
                  </h3>
                  <p className="text-sm font-bold text-black/65 mb-4 uppercase tracking-wider">
                    {project.subtitle}
                  </p>
                  <p className="text-black/70 text-sm md:text-base font-medium leading-relaxed mb-6 flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t-2 border-black/10">
                    <div className="flex flex-wrap gap-3">
                      {project.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-mono text-black/65 font-bold uppercase"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3">
                      <a
                        href={project.github}
                        aria-label={`${project.title} on GitHub`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-center w-10 h-10 rounded-full text-black/65 hover:text-black hover:bg-[#EEFBC9] transition-all"
                      >
                        <Github size={16} />
                      </a>
                      {project.demo && (
                        <a
                          href={project.demo}
                          aria-label={`${project.title} live demo`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center justify-center w-10 h-10 rounded-full text-black/65 hover:text-black hover:bg-[#EEFBC9] transition-all"
                        >
                          <ExternalLink size={16} />
                        </a>
                      )}
                      <span className="text-[11px] font-black uppercase tracking-widest bg-black text-[#C5F542] px-3 py-1.5 rounded-full">
                        Docs →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-24 md:mt-32 mb-8 md:mb-10 flex flex-wrap items-center gap-4 md:gap-6">
            <h2
              className="text-2xl md:text-3xl font-black tracking-tighter uppercase text-black whitespace-nowrap italic bg-[#C5F542] border-2 border-black px-4 py-2 rounded-full shadow-[3px_3px_0_0_#000]"
              {...fadeIn({
                direction: "right",
                distance: 80,
                duration: 0.9,
              })}
            >
              Laboratory
            </h2>
            <div className="h-0.5 flex-1 min-w-[40px] bg-black" />
            <span className="text-[11px] font-black uppercase tracking-widest text-black/65 whitespace-nowrap">
              Smaller builds
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {sideProjects.map((project, i) => (
              <div
                key={i}
                className="bg-white border-2 border-black rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 transition-all duration-300 group shadow-[4px_4px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-[#EEFBC9]"
                {...fadeIn({
                  direction: "up",
                  distance: 80,
                  duration: 0.9,
                })}
              >
                <div className="flex items-start justify-between mb-6 md:mb-8">
                  <div className="icon-spin inline-flex items-center justify-center w-10 h-10 bg-[#C5F542] border-2 border-black rounded-full text-black">
                    {project.icon}
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-black mb-3 text-black">
                  {project.title}
                </h3>
                <p className="text-black/65 text-sm leading-relaxed mb-6 font-medium min-h-[80px]">
                  {project.description}
                </p>
                <div className="flex justify-between items-center pt-5 border-t-2 border-black/10">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono text-black/65 uppercase font-black"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-1">
                    {project.github && (
                      <a
                        href={project.github}
                        aria-label={`${project.title} on GitHub`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-10 h-10 rounded-full text-black/65 hover:text-black hover:bg-[#EEFBC9] transition-all"
                      >
                        <Github size={18} />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        aria-label={`${project.title} live demo`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-10 h-10 rounded-full text-black/65 hover:text-black hover:bg-[#EEFBC9] transition-all"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <a
            href="https://github.com/faizvk?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 bg-black text-[#C5F542] border-2 border-black rounded-full px-5 py-3 text-[11px] font-black uppercase tracking-widest shadow-[3px_3px_0_0_#000] hover:shadow-[1px_1px_0_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
          >
            <Github size={14} /> All repos on GitHub
          </a>
        </div>
      </section>

      {/* GITHUB ACTIVITY */}
      <section
        id="activity"
        className="py-20 md:py-32 px-6 md:px-12 lg:px-24 bg-[#FAFAF7]"
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 md:mb-14 flex flex-col md:flex-row items-start md:items-end justify-between gap-4 border-b-2 border-black pb-8">
            <div>
              <span className="inline-block bg-[#C5F542] text-black px-4 py-1.5 rounded-full border-2 border-black text-[11px] font-black uppercase tracking-widest shadow-[3px_3px_0_0_#000] mb-5">
                GitHub Activity
              </span>
              <h2
                className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-black"
                {...fadeIn({
                  direction: "right",
                  distance: 80,
                  duration: 0.9,
                })}
              >
                Code Pulse
              </h2>
              <p className="text-black/65 font-mono text-xs tracking-widest mt-4 uppercase font-bold">
                Contributions — @faizvk
              </p>
            </div>
            <a
              href="https://github.com/faizvk"
              target="_blank"
              rel="noopener noreferrer"
              className="group shine inline-flex items-center gap-2 bg-black text-[#C5F542] px-5 py-3 rounded-full font-black text-[11px] uppercase tracking-widest border-2 border-black shadow-[4px_4px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
            >
              <Github size={14} className="arrow" /> View Profile
            </a>
          </div>

          <div
            className="bg-white border-2 border-black rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-10 shadow-[6px_6px_0_0_#000]"
            {...fadeIn({ direction: "up", distance: 60, duration: 0.9 })}
          >
            <div className="flex flex-wrap gap-2 mb-6 pb-6 border-b-2 border-black/10">
              {YEARS.map((y) => {
                const active = y === ghYear;
                return (
                  <button
                    key={y}
                    type="button"
                    onClick={() => setGhYear(y)}
                    aria-pressed={active}
                    aria-label={`Show contributions for ${y}`}
                    className={`font-mono text-[11px] md:text-xs font-bold uppercase tracking-widest px-5 py-3 min-h-[44px] rounded-full border-2 border-black transition-all ${
                      active
                        ? "bg-[#C5F542] text-black shadow-[3px_3px_0_0_#000]"
                        : "bg-white text-black/70 hover:text-black hover:bg-[#EEFBC9]"
                    }`}
                  >
                    {y}
                  </button>
                );
              })}
            </div>
            <div className="github-calendar-wrap overflow-x-auto">
              <GitHubCalendar
                key={ghYear}
                username="faizvk"
                year={ghYear}
                throwOnError={false}
                errorMessage="No contributions found for this year."
                colorScheme="light"
                theme={{
                  light: [
                    "#E4E4DE",
                    "#CDE889",
                    "#A8DB2C",
                    "#7DA816",
                    "#52720A",
                  ],
                }}
                blockSize={13}
                blockMargin={4}
                fontSize={13}
                labels={{
                  totalCount: `{{count}} contributions in ${ghYear}`,
                }}
                style={{ color: "#000" }}
                renderBlock={(block, activity) =>
                  React.cloneElement(block, {
                    "data-tooltip-id": "gh-tooltip",
                    "data-tooltip-html": `<strong>${activity.count}</strong> contribution${
                      activity.count === 1 ? "" : "s"
                    } on <span style="opacity:.7">${activity.date}</span>`,
                  })
                }
              />
              <Tooltip
                id="gh-tooltip"
                className="!bg-black !text-[#C5F542] !rounded-md !border-2 !border-black !font-mono !text-[11px] !px-3 !py-2"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="py-20 md:py-32 px-6 md:px-12 lg:px-24 bg-[#F0F0EA] border-y-2 border-black"
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-7">
            <span className="inline-block bg-[#C5F542] text-black px-4 py-1.5 rounded-full border-2 border-black text-[11px] font-black uppercase tracking-widest shadow-[3px_3px_0_0_#000] mb-8">
              About Me
            </span>
            <div className="space-y-6 text-black/75 text-lg md:text-xl font-medium leading-relaxed">
              <p>
                I'm a{" "}
                <strong className="text-black font-black bg-[#C5F542] px-2 py-0.5 rounded border-2 border-black">
                  Software Engineer
                </strong>{" "}
                at Synup, working across the full stack — frontend, backend,
                CI/CD, and cloud infrastructure. I graduated from GCE Kannur
                in 2025 and joined Synup in February 2026.
              </p>
              <p>
                My focus is building software that holds up under real traffic.
                That looks like REST and GraphQL APIs with proper auth, rate
                limiting, and structured logs; React frontends with sane state
                management; Dockerized services orchestrated on Kubernetes;
                deployment pipelines on Jenkins and GitHub Actions; and AWS
                infrastructure fronted by load balancers.
              </p>
              <p>
                Outside Synup I ship side projects — an AI SaaS, a job-hunt
                assistant, and the Solidity e-tendering platform I led as
                final-year team lead. Still solving DSA on LeetCode whenever
                I can.
              </p>
            </div>

            <div className="mt-12 md:mt-16">
              <h3 className="inline-flex items-center gap-2 text-sm md:text-base font-black uppercase tracking-[0.3em] bg-black text-[#C5F542] px-4 py-2 rounded-full mb-8">
                <Code2 size={14} /> Technical Skills
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                {Object.entries(skills).map(([category, list]) => (
                  <div
                    key={category}
                    className="skill-card bg-white border-2 border-black rounded-2xl p-5 shadow-[4px_4px_0_0_#000]"
                  >
                    <h4 className="text-[11px] uppercase tracking-[0.25em] text-black font-black mb-4 border-b-2 border-black pb-2">
                      {category}
                    </h4>
                    <ul className="space-y-2.5">
                      {list.map((skill) => (
                        <li
                          key={skill}
                          className="text-xs md:text-sm text-black/75 flex items-center gap-2.5 font-bold"
                        >
                          <div className="w-1.5 h-1.5 bg-[#C5F542] border border-black rounded-full shrink-0" />
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#C5F542] p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border-2 border-black shadow-[6px_6px_0_0_#000]">
              <h3 className="text-xl md:text-2xl font-black mb-8 flex items-center gap-3 text-black uppercase italic">
                <Trophy size={22} /> Milestones
              </h3>
              <div className="space-y-8">
                <div className="relative pl-6 border-l-4 border-black">
                  <div className="absolute left-[-10px] top-1 w-4 h-4 bg-white rounded-full border-2 border-black" />
                  <p className="text-[11px] text-black/70 uppercase tracking-widest mb-1 font-black">
                    Feb 2026
                  </p>
                  <h4 className="text-base md:text-lg font-black text-black">
                    Joined Synup as Software Engineer
                  </h4>
                  <p className="text-xs md:text-sm text-black/70 mt-1 font-medium">
                    Building AI agent tools, webhooks and analytics products.
                  </p>
                </div>
                <div className="relative pl-6 border-l-4 border-black">
                  <div className="absolute left-[-10px] top-1 w-4 h-4 bg-white rounded-full border-2 border-black" />
                  <p className="text-[11px] text-black/70 uppercase tracking-widest mb-1 font-black">
                    2025
                  </p>
                  <h4 className="text-base md:text-lg font-black text-black">
                    AccioJob MERN Program
                  </h4>
                  <p className="text-xs md:text-sm text-black/70 mt-1 font-medium">
                    NSDC-accredited certification.
                  </p>
                </div>
                <div className="relative pl-6 border-l-4 border-black">
                  <div className="absolute left-[-10px] top-1 w-4 h-4 bg-white rounded-full border-2 border-black" />
                  <p className="text-[11px] text-black/70 uppercase tracking-widest mb-1 font-black">
                    2024
                  </p>
                  <h4 className="text-base md:text-lg font-black text-black">
                    ISTE State-Level Hackathon Winner
                  </h4>
                  <p className="text-xs md:text-sm text-black/70 mt-1 font-medium">
                    For a music recommendation engine.
                  </p>
                </div>
                <div className="relative pl-6 border-l-4 border-black">
                  <div className="absolute left-[-10px] top-1 w-4 h-4 bg-white rounded-full border-2 border-black" />
                  <p className="text-[11px] text-black/70 uppercase tracking-widest mb-1 font-black">
                    Community
                  </p>
                  <h4 className="text-base md:text-lg font-black text-black">
                    React Workshop Lead, GCE Kannur
                  </h4>
                  <p className="text-xs md:text-sm text-black/70 mt-1 font-medium">
                    Ran a hands-on workshop for 50+ undergrads.
                  </p>
                </div>
                <div className="relative pl-6 border-l-4 border-black">
                  <div className="absolute left-[-10px] top-1 w-4 h-4 bg-white rounded-full border-2 border-black" />
                  <p className="text-[11px] text-black/70 uppercase tracking-widest mb-1 font-black">
                    Practice
                  </p>
                  <h4 className="text-base md:text-lg font-black text-black">
                    100+ DSA Problems on LeetCode
                  </h4>
                  <p className="text-xs md:text-sm text-black/70 mt-1 font-medium">
                    Ongoing — focused on graphs, DP, and system-design prep.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-10 md:p-12 rounded-[2.5rem] md:rounded-[3rem] border-2 border-black relative overflow-hidden group shadow-[6px_6px_0_0_#000] hover:scale-[0.99] transition-transform duration-300">

              <div className="relative z-10">
                <h3 className="text-3xl md:text-4xl font-black mb-3 text-black leading-tight uppercase">
                  Resume
                </h3>
                <p className="text-black/65 mb-8 max-w-[240px] text-[11px] leading-relaxed font-black uppercase tracking-[0.2em]">
                  Full Details — {new Date().getFullYear()}
                </p>
                <a
                  href="/FaizZubair.pdf"
                  download="Faiz_Zubair_Resume.pdf"
                  className="group shine inline-flex items-center gap-3 bg-[#C5F542] text-black px-8 py-4 rounded-full font-black border-2 border-black shadow-[4px_4px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all text-xs uppercase tracking-widest"
                >
                  <Download size={16} className="arrow" /> Get PDF
                </a>
              </div>
              <BookOpen
                size={260}
                className="absolute right-[-60px] bottom-[-60px] opacity-[0.06] text-black group-hover:rotate-12 transition-transform duration-1000 hidden md:block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER / CONTACT */}
      <footer
        id="contact"
        className="pt-24 pb-32 md:py-40 px-6 md:px-12 lg:px-24 bg-[#C5F542] text-black relative overflow-hidden border-t-2 border-black"
      >
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <span className="inline-block bg-white text-black px-4 py-1.5 rounded-full border-2 border-black text-[11px] font-black uppercase tracking-widest shadow-[3px_3px_0_0_#000] mb-10">
            Let's Talk
          </span>
          <h2 className="text-[15vw] md:text-[14vw] font-black tracking-tighter mb-12 md:mb-20 leading-none text-black select-none">
            CONTACT
          </h2>
          <p className="text-base md:text-xl font-bold text-black/70 mb-12 md:mb-20 max-w-xl mx-auto">
            Open to interesting projects, collaborations, or a good
            conversation about engineering.
          </p>
          <a
            href="mailto:faizvk14@gmail.com"
            className="inline-block -mt-6 md:-mt-12 mb-12 md:mb-16 text-xl md:text-3xl font-black underline decoration-2 underline-offset-8 hover:decoration-4"
          >
            faizvk14@gmail.com
          </a>

          <div className="flex flex-wrap justify-center gap-5 md:gap-8 mb-24 md:mb-32">
            {[
              { icon: <Mail />, href: "mailto:faizvk14@gmail.com", label: "Email" },
              {
                icon: <Linkedin />,
                href: "https://linkedin.com/in/faiz-zubair-vadakkayil",
                label: "LinkedIn",
              },
              { icon: <Github />, href: "https://github.com/faizvk", label: "GitHub" },
              { icon: <Instagram />, href: "https://instagram.com/faiz.vk", label: "Instagram" },
            ].map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                aria-label={link.label}
                target="_blank"
                rel="noopener noreferrer"
                className="social-tile p-5 md:p-7 bg-white border-2 border-black rounded-2xl md:rounded-3xl shadow-[6px_6px_0_0_#000] hover:shadow-[2px_2px_0_0_#000]"
              >
                {React.cloneElement(link.icon, { size: 26, strokeWidth: 1.75 })}
              </a>
            ))}
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-10 md:pt-16 border-t-2 border-black">
            <p className="text-black/80 font-mono text-[11px] uppercase tracking-[0.25em] md:tracking-[0.5em] font-black">
              Faiz Zubair Vadakkayil / {new Date().getFullYear()}
            </p>
            <div className="flex gap-6 md:gap-12 text-[11px] uppercase font-black text-black/70 tracking-widest">
              <span>Synup</span>
              <span>Kerala, IN</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Home;
