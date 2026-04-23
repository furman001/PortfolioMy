"use client";

import Image from "next/image";
import { motion, useMotionValue, useScroll, useTransform } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import Projects from "@/components/Projects";

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=100094056815833",
    icon: (
      <path d="M14 2h-3a5 5 0 0 0-5 5v3H3v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    )
  },
  {
    label: "WhatsApp Business",
    href: "https://wa.me/92308928401",
    icon: (
      <path d="M20.52 3.48A11.77 11.77 0 0 0 12.06 0C5.48 0 .15 5.33.15 11.91c0 2.1.55 4.15 1.6 5.96L0 24l6.31-1.7a11.86 11.86 0 0 0 5.75 1.47h.01c6.58 0 11.91-5.33 11.91-11.91 0-3.18-1.24-6.17-3.46-8.38zm-8.46 18.3h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74 1.01 1-3.65-.24-.37a9.9 9.9 0 0 1-1.52-5.27C2.15 6.43 6.58 2 12.06 2a9.9 9.9 0 0 1 7 2.9 9.85 9.85 0 0 1 2.9 7c0 5.48-4.43 9.88-9.9 9.88zm5.44-7.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.74-1.64-2.04-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.1 3.2 5.08 4.48.71.3 1.26.48 1.69.61.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
    )
  },
  {
    label: "GitHub",
    href: "https://github.com/furman001",
    icon: (
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.77.6-3.35-1.34-3.35-1.34-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.55 2.36 1.1 2.94.84.09-.66.35-1.1.63-1.36-2.21-.25-4.54-1.1-4.54-4.92 0-1.09.39-1.99 1.03-2.69-.1-.26-.45-1.28.1-2.66 0 0 .84-.27 2.75 1.03a9.5 9.5 0 0 1 5 0c1.9-1.3 2.74-1.03 2.74-1.03.56 1.38.21 2.4.1 2.66.64.7 1.03 1.6 1.03 2.69 0 3.83-2.34 4.66-4.57 4.91.36.31.68.93.68 1.88v2.79c0 .26.18.58.69.48A10 10 0 0 0 12 2z" />
    )
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/shopnova_official1?igsh=NjViZWVpd3ljbTV1",
    icon: (
      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm10 2H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm-5 4a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.5-.9a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z" />
    )
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/furman-ali-597a44366",
    icon: (
      <path d="M6.94 6.5A1.94 1.94 0 1 1 7 2.62a1.94 1.94 0 0 1-.06 3.88zM5 21V8h4v13H5zm6 0V8h4v1.78c.55-1 1.73-2.06 3.6-2.06C21.8 7.72 23 9.8 23 13.03V21h-4v-7.1c0-1.7-.03-3.88-2.36-3.88-2.36 0-2.72 1.84-2.72 3.76V21h-4z" />
    )
  }
] as const;

function Icon({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 fill-current"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function useTyping(text: string, speedMs = 24, delayMs = 0) {
  const [out, setOut] = useState("");
  useEffect(() => {
    let i = 0;
    setOut("");
    let intervalId: ReturnType<typeof setInterval> | null = null;
    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        i += 1;
        setOut(text.slice(0, i));
        if (i >= text.length && intervalId) clearInterval(intervalId);
      }, speedMs);
    }, delayMs);
    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, speedMs, delayMs]);
  return out;
}

function Particles() {
  const points = useMemo(() => {
    const n = 26;
    return Array.from({ length: n }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      s: 0.6 + Math.random() * 1.8,
      d: 2 + Math.random() * 4
    }));
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {points.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-white/20"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.s * 2,
            height: p.s * 2
          }}
          animate={{
            y: [0, -14, 0],
            opacity: [0.18, 0.35, 0.18]
          }}
          transition={{
            duration: p.d,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  desc
}: Readonly<{
  eyebrow: string;
  title: React.ReactNode;
  desc: string;
}>) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex flex-col gap-3"
    >
      <p className="text-sm font-semibold tracking-widest text-neon-c/80">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
      <p className="max-w-2xl text-white/70">{desc}</p>
    </motion.div>
  );
}

export default function Page() {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [lightbox, setLightbox] = useState<{
    src: string;
    alt: string;
  } | null>(null);
  const [pdfLightbox, setPdfLightbox] = useState<{
    src: string;
    title: string;
  } | null>(null);

  const nameTyped = useTyping("Furman Ali", 70, 200);
  const taglineTyped = useTyping(
    "Building AI Agents, Automations & Intelligent Systems: Expert in LangChain, LangGraph and RAG‑Driven Workflows.",
    18,
    600
  );
  const summaryTyped = useTyping(
    "I am a Generative AI Automation Engineer specializing in building AI agents, intelligent workflows, and automation systems using LLMs. I design RAG pipelines, LangChain agents, and production-ready AI solutions. My expertise includes Generative AI, Computer Vision, NLP, and intelligent automation for real-world applications.",
    10,
    1400
  );

  useEffect(() => {
    if (!lightbox && !pdfLightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightbox(null);
        setPdfLightbox(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox, pdfLightbox]);

  return (
    <div className="min-h-screen bg-bg-0">
      {/* Certificate Lightbox */}
      {lightbox ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Certificate preview"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.98, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-bg-0/70 shadow-[0_0_60px_rgba(34,211,238,0.18)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute right-3 top-3 z-10 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-white/80 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
              aria-label="Close preview"
            >
              Close ✕
            </button>
            <div className="relative h-[70vh] w-full">
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                fill
                className="object-contain"
                priority
              />
            </div>
          </motion.div>
        </motion.div>
      ) : null}

      {/* Instagram QR PDF Lightbox (renders like an image preview) */}
      {pdfLightbox ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setPdfLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Instagram QR code preview"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.98, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-bg-0/70 shadow-[0_0_60px_rgba(34,211,238,0.18)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-bg-0/40 px-4 py-3">
              <div className="text-sm font-semibold text-white/85">
                {pdfLightbox.title}
              </div>
              <button
                onClick={() => setPdfLightbox(null)}
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-white/80 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
                aria-label="Close preview"
              >
                Close ✕
              </button>
            </div>
            <div className="relative h-[75vh] w-full bg-black/20">
              <iframe
                title={pdfLightbox.title}
                src={`${pdfLightbox.src}#view=FitH`}
                className="h-full w-full"
              />
            </div>
          </motion.div>
        </motion.div>
      ) : null}

      {/* Top Bar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-bg-0/70 backdrop-blur-xl">
        <div className="container-x flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-white/10 bg-white/5">
              <Image
                src="/logo.jpg"
                alt="SMART AI Logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-extrabold tracking-wider">
                SMART <span className="text-grad">AI</span>
              </div>
              <div className="text-[11px] text-white/55">
                Futuristic Robotics & AI
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-white/70 md:flex">
            {[
              ["About", "#about"],
              ["Path", "#path"],
              ["Skills", "#skills"],
              ["Projects", "#projects"],
              ["Experience", "#experience"],
              ["Certificates", "#certificates"],
              ["Contact", "#contact"]
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="transition hover:text-white"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section
        ref={heroRef}
        className="relative isolate overflow-hidden"
        onPointerMove={(e) => {
          const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
          mouseX.set(((e.clientX - r.left) / r.width) * 100);
          mouseY.set(((e.clientY - r.top) / r.height) * 100);
        }}
      >
        {/* Animated Full Hero Banner Background */}
        <Image
          src="/Herobanner.jpg"
          alt="Hero Banner"
          fill
          className="object-cover scale-105"
          priority
          style={{
            objectPosition: 'center'
          }}
        />
        <motion.div 
          className="absolute inset-0"
          animate={{ scale: 1.05 }}
          transition={{ duration: 1 }}
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black/80" />

        <div className="absolute inset-0 bg-hero-grad" />
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(800px circle at var(--mx) var(--my), rgba(34,211,238,.18), rgba(167,139,250,.10) 30%, rgba(0,0,0,0) 60%)"
          }}
        />
        <motion.div
          className="absolute inset-0"
          style={
            {
              ["--mx" as never]: `${mouseX.get()}%`,
              ["--my" as never]: `${mouseY.get()}%`
            } as React.CSSProperties
          }
        />
        <div className="absolute inset-0 bg-grid-fade [background-size:28px_28px] [mask-image:radial-gradient(60%_60%_at_50%_30%,black,transparent)]" />
        <Particles />

        <motion.div style={{ y, opacity }} className="relative">
          <div className="container-x grid min-h-[calc(100vh-64px)] items-center gap-10 py-14 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-7"
            >
              <h1 className="mt-6 text-4xl font-extrabold leading-tight sm:text-6xl">
                <span className="text-grad">{nameTyped}</span>
                <span className="ml-1 inline-block w-[10px] animate-pulse rounded bg-neon-c/70 align-middle">
                  &nbsp;
                </span>
              </h1>

              <p className="mt-5 min-h-[52px] text-base text-white/75 sm:text-lg">
                <span className="font-semibold text-white">{taglineTyped}</span>
                <span className="ml-1 inline-block w-[10px] animate-pulse rounded bg-neon-c/70 align-middle">
                  &nbsp;
                </span>
              </p>

              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
                {summaryTyped}
                <span className="ml-1 inline-block w-[10px] animate-pulse rounded bg-neon-m/50 align-middle">
                  &nbsp;
                </span>
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a className="btn-neon" href="/Furman-Ali-CV.pdf" download>
                  <span>Download CV</span>
                  <span className="text-white/70">↓</span>
                </a>
                <a className="btn-ghost" href="#projects">
                  View Projects →
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/70 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
                  >
                    <span className="text-neon-c/90 transition group-hover:text-neon-c">
                      <Icon>{s.icon}</Icon>
                    </span>
                    {s.label}
                  </a>
                ))}
              </div>
            </motion.div>

            </div>
          </motion.div>
        </section>

        {/* Circular Profile Picture - Left Top Hero */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute top-20 left-8 hidden lg:block z-10"
          whileHover={{ scale: 1.05, y: -8 }}
          transition={{ duration: 0.4 }}
        >
          <div className="relative overflow-hidden rounded-full border-4 border-white/20 bg-black/50 shadow-2xl w-32 h-32 ring-4 ring-neon-c/30">
            <Image
              src="/profile.jpg"
              alt="Furman Ali"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent" />
          </div>
        </motion.div>

      {/* ABOUT */}
      <section id="about" className="container-x py-20">
        <SectionHeading
          eyebrow="ABOUT"
          title={
            <>
              A reliable builder of{" "}
              <span className="text-grad">AI + Robotics</span> solutions
            </>
          }
          desc="Flexible, reliable, and possess excellent time‑management skills. An enthusiastic, self‑motivated, and hardworking individual aiming to contribute to AI/Robotics."
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
          className="mt-10 grid gap-5 lg:grid-cols-3"
        >
          {[
            ["AI Agents", "LangChain / LangGraph, tool use, automation pipelines."],
            ["RAG Systems", "Vector databases, chunking, retrieval and grounding."],
            ["Applied ML", "Computer vision, NLP, deep learning in real projects."]
          ].map(([t, d]) => (
            <div key={t} className="card p-6">
              <div className="text-lg font-semibold">{t}</div>
              <p className="mt-2 text-sm text-white/70">{d}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* PATH */}
      <section id="path" className="container-x py-20">
        <SectionHeading
          eyebrow="PATH"
          title={
            <>
              Education & growth in{" "}
              <span className="text-grad">AI engineering</span>
            </>
          }
          desc="A focused learning path combining software engineering fundamentals and AI specialization."
        />

        <div className="relative mt-10 grid gap-5 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="card p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-lg font-semibold">
                  BS in Software Engineering
                </div>
                <div className="mt-1 text-sm text-white/65">
                  2025 – Present • Virtual University of Pakistan
                </div>
              </div>
              <motion.div
                className="h-10 w-10 rounded-2xl border border-neon-c/25 bg-neon-c/10 shadow-glow"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
            <p className="mt-4 text-sm text-white/70">
              Strong foundations in engineering practices, scalable systems, and
              full‑stack development.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="card p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-lg font-semibold">
                  BS Associate in Artificial Intelligence
                </div>
                <div className="mt-1 text-sm text-white/65">
                  2023 – 2025 • University of Haripur
                </div>
              </div>
              <motion.div
                className="h-10 w-10 rounded-2xl border border-neon-m/25 bg-neon-m/10 shadow-[0_0_24px_rgba(167,139,250,0.35)]"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
            <p className="mt-4 text-sm text-white/70">
              Specialized in AI/ML, deep learning, NLP, and computer vision with
              practical projects.
            </p>
          </motion.div>

          {/* Floating AI icons */}
          {["⚙", "∑", "⌁", "⟡", "⎔", "⟂"].map((glyph, i) => (
            <motion.div
              key={`${glyph}-${i}`}
              className="pointer-events-none absolute hidden select-none text-2xl text-white/10 lg:block"
              style={{
                left: `${10 + i * 14}%`,
                top: `${18 + (i % 3) * 22}%`
              }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
            >
              {glyph}
            </motion.div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="container-x py-20">
        <SectionHeading
          eyebrow="SKILLS SET"
          title={
            <>
              Tools for building{" "}
              <span className="text-grad">intelligent systems</span>
            </>
          }
          desc="A balanced stack across AI engineering, automation, and full-stack delivery."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="card p-6"
          >
            <div className="text-lg font-semibold">Hard Skills</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "Python",
                "OpenCV",
                "PyTorch",
                "TensorFlow",
                "LLMs",
                "NLP",
                "Computer Vision",
                "Deep Learning",
                "Machine Learning",
                "ML Techniques",
                "Automation Engineering",
                "OpenAI API",
                "Groq API",
                "HuggingFace",
                "Vector Databases",
                "Pinecone",
                "ChromaDB",
                "FAISS",
                "Web Development"
              ].map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70 transition hover:border-neon-c/30 hover:bg-neon-c/10 hover:text-white"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
            className="card p-6"
          >
            <div className="text-lg font-semibold">Soft Skills</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "Problem‑Solving",
                "Presentation",
                "Leadership",
                "Adaptability",
                "Empathy"
              ].map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70 transition hover:border-neon-m/30 hover:bg-neon-m/10 hover:text-white"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROJECTS */}
      <Projects />

      {/* EXPERIENCE + TOOLS */}
      <section id="experience" className="container-x py-20">
        <SectionHeading
          eyebrow="EXPERIENCE"
          title={
            <>
              Applied AI work with{" "}
              <span className="text-grad">real‑world impact</span>
            </>
          }
          desc="Hands-on development of AI automation systems, LLM agents, and computer vision solutions."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="card p-6"
          >
            <div className="text-lg font-semibold">
              AI Engineer (Machine Learning & Robotics Enthusiast)
            </div>
            <div className="mt-1 text-sm text-white/65">
              Arfa Karim Technology Incubator • 2024 – 2025
            </div>
            <p className="mt-4 text-sm text-white/70">
              Focus: Applied AI/ML to real-world problems and improved
              intelligent decision-making.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {[
                "AI agents",
                "RAG systems",
                "Automation pipelines",
                "Computer vision models",
                "LLM applications"
              ].map((x) => (
                <li key={x} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-neon-c/80" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
            className="card p-6"
          >
            <div className="text-lg font-semibold">Tools & Technologies</div>
            <p className="mt-2 text-sm text-white/70">
              Animated icon grid (hover glow). Replace icons later if desired.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                "Python",
                "LangChain",
                "LangGraph",
                "OpenAI",
                "Groq",
                "HuggingFace",
                "Pinecone",
                "ChromaDB",
                "FAISS",
                "TensorFlow",
                "PyTorch",
                "OpenCV",
                "Docker",
                "GitHub",
                "VS Code"
              ].map((t, i) => (
                <motion.div
                  key={t}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: 0.02 * i }}
                  whileHover={{ scale: 1.03 }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-white/75 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.02)] transition hover:border-neon-c/30 hover:bg-neon-c/10 hover:text-white"
                >
                  {t}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CERTIFICATES */}
      <section id="certificates" className="container-x py-20">
        <SectionHeading
          eyebrow="CERTIFICATES"
          title={
            <>
              Proof of progress in{" "}
              <span className="text-grad">Generative AI</span>
            </>
          }
          desc="Designed certificate cards with logos and subtle motion."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {[
            {
              title: "Generative AI Certification",
              org: "Arfa Karim Technology Incubator",
              city: "Rawalpindi",
              duration: "4 Months",
              img: "/certificate-1.jpg"
            },
            {
              title: "Artificial Intelligence, Machine Learning & Data Science",
              org: "COMSATS University Islamabad",
              city: "Islamabad",
              duration: "4 Months",
              img: "/certificate-2.jpg"
            }
          ].map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.05 * i }}
              whileHover={{ y: -6 }}
              className="card p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-lg font-semibold">{c.title}</div>
                  <div className="mt-1 text-sm text-white/65">
                    {c.org} • {c.city} • {c.duration}
                  </div>
                </div>
                <div className="rounded-xl border border-neon-g/25 bg-neon-g/10 px-3 py-1 text-[11px] font-semibold text-neon-g/90">
                  Verified
                </div>
              </div>
              <div className="mt-4 relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                <button
                  type="button"
                  className="group absolute inset-0"
                  onClick={() => setLightbox({ src: c.img, alt: c.title })}
                  aria-label={`Open ${c.title} in full screen`}
                >
                  <Image
                    src={c.img}
                    alt={c.title}
                    fill
                    className="object-cover transition duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-0/60 via-transparent to-transparent opacity-70 transition group-hover:opacity-40" />
                  <div className="absolute bottom-3 right-3 rounded-xl border border-white/10 bg-bg-0/50 px-3 py-2 text-xs font-semibold text-white/80 backdrop-blur transition group-hover:border-neon-c/25 group-hover:text-white">
                    Click to view full screen
                  </div>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="container-x py-20">
        <SectionHeading
          eyebrow="CONTACT & DOWNLOAD"
          title={
            <>
              Let’s build something{" "}
              <span className="text-grad">intelligent</span>
            </>
          }
          desc="Bridging the gap between “vibe” and production. Let’s connect to build your next intelligent web platform or AI‑driven automation pipeline."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="card p-6"
          >
            <div className="text-lg font-semibold">Direct</div>
            <div className="mt-4">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-semibold text-white/85">
                  What I can help you build
                </div>
                <div className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold text-white/70 sm:block">
                  From idea → production
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    k: "01",
                    t: "Generative AI & LLM Integration",
                    d: "RAG pipeline and fine‑tuning for model.",
                    a: "from-neon-c/25 via-neon-m/10 to-transparent",
                    ring: "group-hover:border-neon-c/35"
                  },
                  {
                    k: "02",
                    t: "Agentic Workflows & Automation",
                    d: "Building autonomous multi‑agent system using n8n, Cursor AI, Google Antigravity.",
                    a: "from-neon-m/25 via-neon-c/10 to-transparent",
                    ring: "group-hover:border-neon-m/35"
                  },
                  {
                    k: "03",
                    t: "Full‑stack AI Applications",
                    d: "Developing end‑to‑end intelligent platforms with Node.js/FastAPI/Python backends and React frontends.",
                    a: "from-neon-g/25 via-neon-c/10 to-transparent",
                    ring: "group-hover:border-neon-g/35"
                  },
                  {
                    k: "04",
                    t: "Machine Learning & Deep Learning Models",
                    d: "From experimentation to deployment‑ready pipelines.",
                    a: "from-neon-r/25 via-neon-m/10 to-transparent",
                    ring: "group-hover:border-neon-r/35"
                  },
                  {
                    k: "05",
                    t: "Full Stack Web Development (Vibe Coding)",
                    d: "Rapidly shipping production‑grade Next.js apps. Frontend: HTML, CSS, JavaScript. Backend: Node.js (Express.js, NestJS), Python (Django, FastAPI, Flask), Java (Spring Boot).",
                    a: "from-neon-c/25 via-neon-g/10 to-transparent",
                    ring: "group-hover:border-neon-c/35"
                  }
                ].map((x, i) => (
                  <motion.div
                    key={x.k}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: 0.04 * i }}
                    whileHover={{ y: -4, scale: 1.01 }}
                    className={[
                      "group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/70 transition",
                      x.ring
                    ].join(" ")}
                  >
                    <div
                      className={[
                        "pointer-events-none absolute inset-0 opacity-80",
                        "bg-gradient-to-br",
                        x.a
                      ].join(" ")}
                    />
                    <div className="relative flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="rounded-full border border-white/10 bg-bg-0/40 px-2 py-1 text-[11px] font-extrabold tracking-widest text-white/70">
                            {x.k}
                          </span>
                          <span className="h-1.5 w-1.5 rounded-full bg-neon-c/70 shadow-glow" />
                        </div>
                        <div className="mt-2 font-semibold text-white/90">
                          {x.t}
                        </div>
                        <div className="mt-2 text-white/65">{x.d}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="mt-4 space-y-3 text-sm text-white/70">
              <div>
                <span className="text-white/80 font-semibold">Name:</span> Furman
                Ali
              </div>
              <div>
                <span className="text-white/80 font-semibold">Email:</span>{" "}
                <a className="text-neon-c/90 hover:text-neon-c" href="mailto:smarta16119@gmail.com">
                  smarta16119@gmail.com
                </a>
              </div>
              <div>
                <span className="text-white/80 font-semibold">Phone:</span>{" "}
                <a className="text-neon-c/90 hover:text-neon-c" href="tel:+923470095932">
                  +92 3470095932
                </a>
              </div>
              <div>
                <span className="text-white/80 font-semibold">WhatsApp Business:</span>{" "}
                <span>0308928401</span>
              </div>
              <div className="pt-4">
                <a className="btn-neon" href="/Furman-Ali-CV.pdf" download>
                  Download CV ↓
                </a>
              </div>
            </div>

            <div className="mt-6">
              <div className="text-sm font-semibold text-white/80">
                Instagram QR Code
              </div>
              <p className="mt-1 text-xs text-white/60">
                Tap the QR preview to open it full screen.
              </p>

              <button
                type="button"
                className="group mt-4 w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-left transition hover:border-neon-c/25 hover:bg-white/10"
                onClick={() =>
                  setPdfLightbox({
                    src: "/instagram-qr.pdf",
                    title: "Instagram QR Code"
                  })
                }
                aria-label="Open Instagram QR code full screen"
              >
                <div className="relative aspect-[16/10] w-full bg-black/20">
                  <iframe
                    title="Instagram QR Code preview"
                    src="/instagram-qr.pdf#view=FitH"
                    className="pointer-events-none h-full w-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-0/60 via-transparent to-transparent opacity-80 transition group-hover:opacity-50" />
                  <div className="absolute bottom-3 right-3 rounded-xl border border-white/10 bg-bg-0/50 px-3 py-2 text-xs font-semibold text-white/80 backdrop-blur transition group-hover:border-neon-c/25 group-hover:text-white">
                    Click to view full screen
                  </div>
                </div>
              </button>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="card p-6"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Message sent (demo). Wire this to an API route later.");
            }}
          >
            <div className="text-lg font-semibold">Send a message</div>
            <div className="mt-5 grid gap-4">
              <label className="grid gap-2">
                <span className="text-sm text-white/70">Name</span>
                <input
                  required
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-neon-c/40 focus:shadow-glow"
                  placeholder="Your name"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm text-white/70">Email</span>
                <input
                  required
                  type="email"
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-neon-c/40 focus:shadow-glow"
                  placeholder="you@example.com"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm text-white/70">Message</span>
                <textarea
                  required
                  rows={5}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-neon-c/40 focus:shadow-glow"
                  placeholder="Tell me about your project..."
                />
              </label>
              <button className="btn-neon w-full" type="submit">
                Send
              </button>
            </div>
          </motion.form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-bg-0/60">
        <div className="container-x flex flex-col gap-2 py-10 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <div>
            © SMART AI • 2026 Furman Ali • Generative AI Automation Engineer
          </div>
          <div className="text-white/50">
            Scroll reveal • Hover glow • Motion transitions
          </div>
        </div>
      </footer>
    </div>
  );
}

