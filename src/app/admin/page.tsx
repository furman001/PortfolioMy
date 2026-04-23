"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import type { ProjectDoc } from "@/lib/Appwrite";
import {
  createProject,
  deleteProject,
  getCurrentUser,
  listProjects,
  logout,
  updateProject
} from "@/lib/Appwrite";

type FormState = {
  id?: string;
  title: string;
  description: string;
  model?: string;
  tools: string;
  href?: string;
  order?: number;
};

const empty: FormState = {
  title: "",
  description: "",
  model: "",
  tools: "",
  href: "",
  order: 0
};

export default function AdminPage() {
  const [userOk, setUserOk] = useState<boolean | null>(null);
  const [projects, setProjects] = useState<ProjectDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(empty);

  const toolsArr = useMemo(
    () =>
      form.tools
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean),
    [form.tools]
  );

  async function refresh() {
    setLoading(true);
    setErr(null);
    try {
      const list = await listProjects();
      setProjects(list);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Failed to load projects.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    (async () => {
      const u = await getCurrentUser();
      setUserOk(Boolean(u));
      if (u) await refresh();
      else setLoading(false);
    })();
  }, []);

  if (userOk === false) {
    return (
      <div className="container-x py-16">
        <div className="card p-6">
          <div className="text-lg font-semibold">Admin panel is protected</div>
          <p className="mt-2 text-sm text-white/70">
            Configure Appwrite Auth, then sign in to access this page.
          </p>
          <div className="mt-4 text-sm text-white/60">
            Tip: create an email/password user in Appwrite Console, then log in
            from a temporary login UI (or wire a login modal).
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-x py-16">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm font-semibold tracking-widest text-neon-c/80">
            ADMIN
          </div>
          <h1 className="mt-2 text-3xl font-bold">Projects Manager</h1>
          <p className="mt-2 text-sm text-white/70">
            Add/edit projects in Appwrite without touching code.
          </p>
        </div>
        <button
          className="btn-ghost"
          onClick={async () => {
            await logout();
            location.reload();
          }}
        >
          Logout
        </button>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <motion.form
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="card p-6"
          onSubmit={async (e) => {
            e.preventDefault();
            setErr(null);
            try {
              const payload = {
                title: form.title,
                description: form.description,
                model: form.model || undefined,
                tools: toolsArr,
                href: form.href || undefined,
                order: Number.isFinite(form.order) ? form.order : 0
              };
              if (form.id) await updateProject(form.id, payload);
              else await createProject(payload);
              setForm(empty);
              await refresh();
            } catch (e2) {
              setErr(e2 instanceof Error ? e2.message : "Save failed.");
            }
          }}
        >
          <div className="text-lg font-semibold">
            {form.id ? "Edit Project" : "Create Project"}
          </div>
          <div className="mt-5 grid gap-4">
            <label className="grid gap-2">
              <span className="text-sm text-white/70">Title</span>
              <input
                required
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-neon-c/40 focus:shadow-glow"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm text-white/70">Model / Subtitle</span>
              <input
                value={form.model}
                onChange={(e) => setForm((p) => ({ ...p, model: e.target.value }))}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-neon-c/40 focus:shadow-glow"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm text-white/70">Tools (comma separated)</span>
              <input
                value={form.tools}
                onChange={(e) => setForm((p) => ({ ...p, tools: e.target.value }))}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-neon-c/40 focus:shadow-glow"
                placeholder="LangChain, Pinecone, Next.js"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm text-white/70">Link (optional)</span>
              <input
                value={form.href}
                onChange={(e) => setForm((p) => ({ ...p, href: e.target.value }))}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-neon-c/40 focus:shadow-glow"
                placeholder="https://..."
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm text-white/70">Order</span>
              <input
                type="number"
                value={form.order ?? 0}
                onChange={(e) =>
                  setForm((p) => ({ ...p, order: Number(e.target.value) }))
                }
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-neon-c/40 focus:shadow-glow"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm text-white/70">Description</span>
              <textarea
                required
                rows={6}
                value={form.description}
                onChange={(e) =>
                  setForm((p) => ({ ...p, description: e.target.value }))
                }
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-neon-c/40 focus:shadow-glow"
              />
            </label>

            {err ? <div className="text-sm text-neon-r/90">{err}</div> : null}

            <div className="flex flex-wrap gap-3">
              <button className="btn-neon" type="submit">
                {form.id ? "Update" : "Create"}
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => setForm(empty)}
              >
                Clear
              </button>
              <button type="button" className="btn-ghost" onClick={refresh}>
                Refresh
              </button>
            </div>
          </div>
        </motion.form>

        <div className="card p-6">
          <div className="flex items-center justify-between gap-3">
            <div className="text-lg font-semibold">Saved Projects</div>
            <div className="text-sm text-white/60">
              {loading ? "Loading…" : `${projects.length} items`}
            </div>
          </div>

          <div className="mt-4 grid gap-3">
            {projects.map((p) => (
              <div
                key={p.$id}
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="truncate font-semibold">{p.title}</div>
                    <div className="mt-1 text-xs text-white/60">
                      {p.model ?? p.subtitle ?? "—"}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      className="btn-ghost px-3 py-2 text-xs"
                      onClick={() =>
                        setForm({
                          id: p.$id,
                          title: p.title,
                          description: p.description,
                          model: p.model ?? "",
                          tools: (p.tools ?? []).join(", "),
                          href: p.href ?? "",
                          order: p.order ?? 0
                        })
                      }
                    >
                      Edit
                    </button>
                    <button
                      className="btn-ghost px-3 py-2 text-xs"
                      onClick={async () => {
                        if (!confirm("Delete this project?")) return;
                        await deleteProject(p.$id);
                        await refresh();
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>

                {p.tools?.length ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tools.slice(0, 8).map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

