"use client";

import SectionReveal from "./SectionReveal";
import { personalInfo, education } from "@/data/portfolio";

export default function About() {
  return (
    <SectionReveal id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-2 tracking-tight">
          About <span className="gradient-text">Me</span>
        </h2>
        <div className="w-12 h-0.5 bg-[var(--accent)] mb-8" />

        <div className="grid md:grid-cols-[1fr_auto] gap-12">
          <div>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-4 text-base">
              I work at the intersection of large language models and production engineering.
              At Quantiphi, I work as a Forward Deployed Engineer on client projects: I took one
              client&apos;s core AI module from 15% to over 90% accuracy in 10 days, and helped a 6-person
              team deliver a project scoped for 15. I also build and run our Claude Code platform and
              LLM gateway, where I fixed a caching bug leaking over $1,000 a week and cut inference cost by 37%.
            </p>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-6 text-base">
              Outside work, I ship open source — my tool{" "}
              <a href="https://github.com/SaiNarayana-B/patchwork" target="_blank" rel="noopener noreferrer" className="text-[var(--accent-light)] hover:underline">patchwork-conventions</a>{" "}
              is published on PyPI and MCP Registry, and integrates with Claude Code, Cursor, and GitHub Copilot.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1.5 text-xs rounded-md bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-secondary)]">
                📍 {personalInfo.location}
              </span>
              <span className="px-3 py-1.5 text-xs rounded-md bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-secondary)]">
                🎓 {education.degree} · {education.institution}
              </span>
              <span className="px-3 py-1.5 text-xs rounded-md bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-secondary)]">
                📊 CGPA: {education.cgpa}
              </span>
              <span className="px-3 py-1.5 text-xs rounded-md bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-secondary)]">
                📅 {education.period}
              </span>
            </div>
          </div>

          {/* Quick stats */}
          <div className="flex md:flex-col gap-6 md:gap-4 md:pl-8 md:border-l md:border-[var(--border)]">
            <div>
              <p className="text-2xl font-bold text-[var(--accent-light)]">~2</p>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">Years Experience</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--accent-light)]">95%</p>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">Runtime Reduction</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--accent-light)]">15% → 90%</p>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">Module Accuracy in 10 Days</p>
            </div>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}
