import Nav from "@/components/Nav";
import NetworkGraphic from "@/components/NetworkGraphic";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import {
  experience,
  research,
  projects,
  skills,
  leadership,
  education,
  contact,
} from "@/lib/data";

export default function Home() {
  return (
    <div id="top" className="min-h-screen">
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage:
              "radial-gradient(var(--line) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 0%, black 40%, transparent 100%)",
          }}
        />
        <div className="relative mx-auto max-w-3xl px-6 pb-16 pt-14 sm:pt-20">
          <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-[1.3fr_1fr]">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                  Software Engineer · Kuala Lumpur
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-accent-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" style={{ animation: "node-pulse 2s ease-in-out infinite" }} />
                  Open to work
                </span>
              </div>
              <h1 className="font-display text-4xl font-medium leading-[1.08] text-ink sm:text-5xl">
                I build systems that hold up — and design privacy into how
                they learn.
              </h1>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
                Software Engineering (Honours) graduate from Monash University
                Malaysia. Hands-on research in federated learning, anomaly
                detection, and privacy-preserving ML — proficient in Python,
                statistical modeling, and full-stack development.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#work"
                  className="focus-ring rounded-full bg-ink px-5 py-2.5 font-mono text-xs uppercase tracking-wide text-paper transition-opacity hover:opacity-85"
                >
                  See my work
                </a>
                <a
                  href={contact.github}
                  className="focus-ring rounded-full border border-line px-5 py-2.5 font-mono text-xs uppercase tracking-wide text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  GitHub
                </a>
              </div>
            </div>
            <div className="hidden h-56 sm:block">
              <NetworkGraphic />
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-3xl px-6">
        {/* Experience */}
        <section id="work" className="scroll-mt-20 py-4">
          <SectionHeading eyebrow="Experience" title="Where I've worked" />
          <div className="space-y-10 border-l border-line pl-6">
            {experience.map((job, i) => (
              <Reveal key={job.role + job.org} delayMs={i * 60} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-paper" />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-lg font-medium text-ink">
                    {job.role}{" "}
                    <span className="font-body text-base font-normal text-muted">
                      · {job.org}
                    </span>
                  </h3>
                  <span className="font-mono text-xs text-muted">
                    {job.date}
                  </span>
                </div>
                <p className="mb-3 font-mono text-xs text-muted">
                  {job.place}
                </p>
                <ul className="space-y-1.5">
                  {job.points.map((p, i) => (
                    <li
                      key={i}
                      className="flex gap-2.5 text-[15px] leading-relaxed text-ink/85"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Research */}
        <section id="research" className="scroll-mt-20 py-4">
          <SectionHeading eyebrow="Research" title="Final year project" />
          <Reveal className="rounded-2xl border border-line bg-accent-soft/50 p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h3 className="font-display text-xl font-medium text-ink">
                {research.title}
              </h3>
              <span className="rounded-full border border-accent/30 bg-paper px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-accent-ink">
                {research.award}
              </span>
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-ink/85">
              {research.summary}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {research.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl bg-paper px-3 py-3 text-center"
                >
                  <p className="font-display text-lg font-medium text-accent-ink sm:text-xl">
                    {s.value}
                  </p>
                  <p className="mt-1 font-mono text-[10px] leading-tight text-muted">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wide text-accent">
                  The problem
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/80">
                  {research.problem}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wide text-accent">
                  What I did
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/80">
                  {research.approach}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wide text-accent">
                  Outcome
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/80">
                  {research.outcome}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {research.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-paper px-3 py-1 font-mono text-[11px] text-ink/70"
                >
                  {t}
                </span>
              ))}
              <a
                href={research.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring ml-auto font-mono text-xs text-muted transition-colors hover:text-accent"
              >
                Repo ↗
              </a>
            </div>
          </Reveal>
        </section>
        <section id="projects" className="scroll-mt-20 py-4">
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-t border-line pt-6">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                Projects
              </span>
              <h2 className="font-display text-2xl font-medium text-ink sm:text-[1.75rem]">
                Things I&apos;ve built
              </h2>
            </div>
            <a
              href={contact.github}
              className="focus-ring font-mono text-xs uppercase tracking-wide text-muted transition-colors hover:text-accent"
            >
              Browse repos ↗
            </a>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {projects.map((proj, i) => (
              <Reveal key={proj.name} delayMs={i * 80}>
                <ProjectCard project={proj} index={i} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-20 py-4">
          <SectionHeading eyebrow="Skills" title="Toolbox" />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <h3 className="mb-3 font-mono text-xs uppercase tracking-wide text-muted">
                  {group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-line px-3 py-1 text-sm text-ink/80"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="scroll-mt-20 py-4">
          <SectionHeading eyebrow="Education" title="Background" />
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-display text-lg font-medium text-ink">
              {education.degree}{" "}
              <span className="font-body text-base font-normal text-muted">
                · {education.school}
              </span>
            </h3>
            <span className="font-mono text-xs text-muted">
              {education.date}
            </span>
          </div>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink/85">
            {education.description}
          </p>
        </section>

        {/* Leadership */}
        <section className="scroll-mt-20 py-4">
          <SectionHeading eyebrow="Leadership" title="Beyond the codebase" />
          <div className="space-y-6">
            {leadership.map((l) => (
              <div key={l.role}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-base font-medium text-ink">
                    {l.role}{" "}
                    <span className="font-body text-sm font-normal text-muted">
                      · {l.org}
                    </span>
                  </h3>
                  <span className="font-mono text-xs text-muted">
                    {l.date}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {l.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20 py-16">
          <div className="rounded-2xl border border-line px-6 py-12 text-center sm:px-12">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              Contact
            </p>
            <h2 className="mt-4 font-display text-2xl font-medium text-ink sm:text-3xl">
              Let&apos;s get in touch.
            </h2>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${contact.email}`}
                className="focus-ring rounded-full bg-ink px-5 py-2.5 font-mono text-xs uppercase tracking-wide text-paper transition-opacity hover:opacity-85"
              >
                {contact.email}
              </a>
              <a
                href={contact.linkedin}
                className="focus-ring rounded-full border border-line px-5 py-2.5 font-mono text-xs uppercase tracking-wide text-ink transition-colors hover:border-accent hover:text-accent"
              >
                LinkedIn
              </a>
              <a
                href={contact.github}
                className="focus-ring rounded-full border border-line px-5 py-2.5 font-mono text-xs uppercase tracking-wide text-ink transition-colors hover:border-accent hover:text-accent"
              >
                GitHub
              </a>
            </div>
            <p className="mt-4 font-mono text-xs text-muted">
              {contact.phone}
            </p>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-3xl px-6 pb-10">
        <div className="border-t border-line pt-6 font-mono text-xs text-muted">
          © {new Date().getFullYear()} Hansikaa Aggarwal
        </div>
      </footer>
    </div>
  );
}
