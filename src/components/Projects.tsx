"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import type { ProjectDoc } from "@/lib/Appwrite";
import { listProjects } from "@/lib/Appwrite";

type ProjectCard = {
  title: string;
  model?: string;
  libraries?: string[];
  tools?: string[];
  description: string;
  href?: string;
};

const seedProjects: ProjectCard[] = [
  {
    title: "Keyword Extraction",
    model: "TF‑IDF",
    libraries: [
      "Pandas",
      "NumPy",
      "TfidfTransformer",
      "Scikit‑learn",
      "CountVectorizer"
    ],
    tools: ["Python 3.12", "VS Code", "Anaconda"],
    description:
      "Keyword extraction pipeline for NLP preprocessing using TF‑IDF representations and vectorization."
  },
  {
    title: "Brain Tumor Detection",
    model: "VGG16 (Transfer Learning)",
    libraries: ["scikit‑learn", "TensorFlow", "NumPy", "Pandas", "matplotlib"],
    tools: ["Python 3.11", "VS Code", "Anaconda"],
    description:
      "Medical imaging classifier built with transfer learning to detect brain tumors with strong training + evaluation workflow."
  },
  {
    title: "AI Voice Assistant",
    model: "Groq API (LLM), LLaMA 3 (8B/70B), Stable Diffusion 3",
    libraries: ["SpeechRecognition", "pyttsx3", "pyaudio"],
    tools: ["Python 3.10", "VS Code", "Anaconda"],
    description:
      "Voice assistant combining low‑latency LLM responses, speech I/O, and image generation for multimodal interactions."
  },
  {
    title: "Healthcare Customer Support App",
    model: "T5ForConditionalGeneration, T5Tokenizer",
    libraries: ["transformers", "torch", "sentencepiece", "Flask", "JSON"],
    tools: ["Python 3.7", "VS Code", "Anaconda", "HTML", "CSS", "JavaScript"],
    description:
      "Healthcare support assistant app built around T5 generation, exposed via Flask with a simple web UI."
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.08 * i, ease: "easeOut" }
  })
};

function mapDocToCard(d: ProjectDoc): ProjectCard {
  return {
    title: d.title,
    model: d.model ?? d.subtitle,
    libraries: d.tags ?? [],
    tools: d.tools ?? [],
    description: d.description,
    href: d.href
  };
}

export default function Projects() {
  const [remote, setRemote] = useState<ProjectCard[] | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    listProjects()
      .then((docs) => {
        if (!mounted) return;
        setRemote(docs.map(mapDocToCard));
      })
      .catch((e: unknown) => {
        if (!mounted) return;
        setErr(
          e instanceof Error
            ? e.message
            : "Failed to load projects from Appwrite."
        );
      });
    return () => {
      mounted = false;
    };
  }, []);

  const projects = useMemo(() => remote ?? seedProjects, [remote]);

  return (
    <section id="projects" className="container-x py-20">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-col gap-3"
      >
        <p className="text-sm font-semibold tracking-widest text-neon-c/80">
          PROJECT GALLERY
        </p>
        <h2 className="text-3xl font-bold sm:text-4xl">
          High‑impact builds with <span className="text-grad">AI systems</span>
        </h2>
        <p className="max-w-2xl text-white/70">
          A curated set of AI/ML projects with clear tech details and
          production-focused execution.
        </p>
{true && (
          <p className="text-sm text-neon-g/80">
            Using demo projects (Appwrite setup pending)
          </p>
        )}
      </motion.div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.article
            key={`${p.title}-${i}`}
            className="card group p-5"
            custom={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -6, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            onPointerMove={(e) => {
              const el = e.currentTarget;
              const r = el.getBoundingClientRect();
              const x = ((e.clientX - r.left) / r.width) * 100;
              const y = ((e.clientY - r.top) / r.height) * 100;
              el.style.setProperty("--x", `${x}%`);
              el.style.setProperty("--y", `${y}%`);
            }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="truncate text-lg font-semibold">{p.title}</h3>
                {p.model ? (
                  <p className="mt-1 text-xs text-white/60">{p.model}</p>
                ) : null}
              </div>
              <div className="rounded-xl border border-neon-c/25 bg-neon-c/10 px-2 py-1 text-[11px] font-semibold text-neon-c/90">
                AI
              </div>
            </div>

            <p className="mt-4 line-clamp-4 text-sm text-white/70">
              {p.description}
            </p>

            <div className="mt-4 grid gap-3">
              {p.model ? (
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="text-[11px] font-semibold tracking-widest text-white/60">
                    MODEL
                  </div>
                  <div className="mt-1 text-sm text-white/80">{p.model}</div>
                </div>
              ) : null}

              {p.libraries?.length ? (
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="text-[11px] font-semibold tracking-widest text-white/60">
                    LIBRARIES
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {p.libraries.slice(0, 8).map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-bg-0/30 px-2.5 py-1 text-[11px] text-white/70 transition group-hover:border-white/15"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}

              {p.tools?.length ? (
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="text-[11px] font-semibold tracking-widest text-white/60">
                    TOOLS
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {p.tools.slice(0, 8).map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-neon-c/20 bg-neon-c/10 px-2.5 py-1 text-[11px] text-white/75 transition group-hover:border-neon-c/35"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="mt-5 flex items-center justify-between">
              <span className="text-xs text-white/50" />
              {p.href ? (
                <a
                  className="text-sm font-semibold text-neon-c/90 transition hover:text-neon-c"
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  View →
                </a>
              ) : (
                <span className="text-sm font-semibold text-white/40">
                  Coming soon →
                </span>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

