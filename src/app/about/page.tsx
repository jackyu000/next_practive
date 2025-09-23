import Image from "next/image";

const timeline = [
  {
    period: "2024 — Present",
    title: "Computer Engineering Journey",
    description:
      "Blending low-level hardware knowledge with modern web technologies to build thoughtful, end-to-end experiences.",
  },
  {
    period: "2022 — 2024",
    title: "Embedded Systems & IoT",
    description:
      "Designed sensor-driven projects and microcontroller prototypes that made data feel tangible and useful in the real world.",
  },
  {
    period: "2019 — 2022",
    title: "Curious Builder",
    description:
      "From web experiments to robotics competitions, I explored how software and hardware talk to each other and tell meaningful stories.",
  },
];

const focusAreas = [
  {
    title: "Embedded Intelligence",
    description:
      "Building responsive systems that bridge firmware with cloud dashboards and modern UI patterns.",
  },
  {
    title: "Accessible Web",
    description:
      "Crafting smooth, inclusive interfaces that highlight content while feeling quietly delightful to use.",
  },
  {
    title: "Human Stories",
    description:
      "Transforming technical breakthroughs into narratives people can learn from, experiment with, and enjoy.",
  },
];

const curiosities = [
  "Analog synthesizers and generative soundscapes",
  "Trail photography that captures quiet, in-between moments",
  "Cooking as a playground for iterative design",
  "Mentoring new builders stepping into code and circuitry",
];

export default function AboutPage() {
  return (
    <main className="container py-16 space-y-24">
      <section className="relative overflow-hidden rounded-3xl border border-primary/10 bg-gradient-to-br from-background via-secondary/40 to-background/20 px-8 py-12 lg:px-12 lg:py-16">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
          <div
            className="absolute -bottom-16 -left-10 h-56 w-56 rounded-full blur-3xl opacity-30"
            style={{ backgroundColor: "var(--color-highlight)" }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.06),_transparent_60%)]" />
        </div>

        <div className="relative">
          <div className="space-y-8 lg:space-y-10 animate-slide-in-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-background/80 px-4 py-1 text-sm text-primary shadow-sm ring-1 ring-primary/10">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse-subtle" />
              Meet Jack Yu
            </span>
            <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-12">
              <div className="space-y-8 lg:flex-1 lg:max-w-2xl">
                <div className="space-y-5">
                  <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
                    Systems-minded builder, writer, and curious explorer of technology.
                  </h1>
                  <p className="text-lg text-muted max-w-xl">
                    I thrive where hardware signals meet human stories—designing products that feel warm, thoughtful, and quietly powerful.
                    This blog is my sandbox for sharing lessons, experiments, and the occasional late-night breakthrough.
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-primary/10 bg-background/80 p-5 shadow-sm backdrop-blur-sm transition-colors hover:border-primary/30">
                    <h3 className="text-sm font-medium text-primary uppercase tracking-wide">Craft</h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">
                      Full-stack Next.js builds, embedded prototypes, and dashboards that feel grounded yet graceful.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-primary/10 bg-background/80 p-5 shadow-sm backdrop-blur-sm transition-colors hover:border-primary/30">
                    <h3 className="text-sm font-medium text-primary uppercase tracking-wide">Philosophy</h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">
                      Start with people, stay curious, and ship work that invites others to learn alongside me.
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative flex items-start justify-center lg:justify-end animate-scale-in">
                <div className="relative max-w-xs sm:max-w-sm lg:max-w-md lg:self-start space-y-6">
                  <div className="absolute -top-8 -left-6 h-20 w-20 rounded-full border border-primary/20 bg-primary/10 blur-xl" />
                  <div
                    className="absolute -bottom-8 -right-4 h-24 w-24 rounded-full blur-xl border opacity-40"
                    style={{
                      backgroundColor: "var(--color-highlight)",
                      borderColor: "var(--color-highlight)",
                    }}
                  />
                  <div className="relative overflow-hidden rounded-3xl border border-primary/15 shadow-xl">
                    <Image
                      src="/FaceShot.png"
                      alt="Portrait of Jack Yu"
                      width={480}
                      height={640}
                      priority
                      className="w-full object-cover"
                    />
                  </div>
                  <div className="relative z-10 w-full">
                    <div className="rounded-2xl border border-primary/15 bg-background/90 px-5 py-4 shadow-lg backdrop-blur-md text-sm text-muted">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="font-medium text-foreground">Always building</p>
                          <p className="text-xs">Hardware tinkerer • Product storyteller</p>
                        </div>
                        <span className="inline-flex items-center gap-2 text-xs text-primary whitespace-nowrap">
                          <span className="w-2 h-2 rounded-full bg-primary animate-pulse-subtle" />
                          Exploring new interfaces
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-primary/10 bg-background/70 px-6 py-4 shadow-sm backdrop-blur-sm">
              <p className="text-sm font-semibold text-primary uppercase tracking-wide">Quick Snapshot</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-3 text-sm text-muted">
                <div>
                  <p className="font-medium text-foreground">Based in</p>
                  <p>Bay Area, CA</p>
                </div>
                <div>
                  <p className="font-medium text-foreground">In the lab</p>
                  <p>Embedded UX experiments</p>
                </div>
                <div>
                  <p className="font-medium text-foreground">Listening to</p>
                  <p>Ambient tape loops</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="card shadow-none border border-primary/10 hover:border-primary/30 transition-all hover-lift animate-fade-in">
          <p className="text-4xl font-semibold text-primary">20+</p>
          <p className="text-sm text-muted">Prototypes spanning firmware, web, and creative coding experiments.</p>
        </div>
        <div className="card shadow-none border border-primary/10 hover:border-primary/30 transition-all hover-lift animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <p className="text-4xl font-semibold text-primary">6</p>
          <p className="text-sm text-muted">Teams collaborated with to deliver resilient systems and friendly tooling.</p>
        </div>
        <div className="card shadow-none border border-primary/10 hover:border-primary/30 transition-all hover-lift animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <p className="text-4xl font-semibold text-primary">∞</p>
          <p className="text-sm text-muted">Curiosity for the intersection of silicon, software, and the humans who use it.</p>
        </div>
      </section>

      <section className="card border border-primary/10 animate-fade-in">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          <div className="md:max-w-sm space-y-2">
            <h2 className="text-2xl font-semibold">The Journey</h2>
            <p className="text-muted">
              A handful of moments that shaped how I approach building thoughtful, resilient systems.
            </p>
          </div>
          <div className="space-y-6 flex-1">
            {timeline.map((item) => (
              <div key={item.title} className="flex gap-6">
                <div className="w-28 shrink-0 text-sm font-semibold text-primary/80 uppercase tracking-wide">
                  {item.period}
                </div>
                <div
                  className="flex-1 rounded-lg border border-primary/10 p-5 hover:border-primary/30 transition-all"
                  style={{ backgroundColor: "var(--color-secondary)" }}
                >
                  <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {focusAreas.map((item) => (
          <div
            key={item.title}
            className="card shadow-none border border-primary/10 hover:border-primary/30 transition-all hover-lift animate-fade-in"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-primary text-lg"
                style={{ backgroundColor: "var(--color-highlight)" }}
              >
                •
              </div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
            </div>
            <p className="mt-4 text-sm text-muted leading-relaxed">{item.description}</p>
          </div>
        ))}
      </section>

      <section className="card border border-primary/10 animate-fade-in">
        <div className="grid gap-8 md:grid-cols-[1fr,1.2fr]">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Beyond the Screen</h2>
            <p className="text-muted">
              The projects here are shaped by the hobbies, communities, and questions I explore when I step away from a compiler.
            </p>
          </div>
          <ul className="grid gap-3">
            {curiosities.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-lg border border-primary/10 px-4 py-3 text-sm text-muted hover:border-primary/30 transition-colors"
                style={{ backgroundColor: "var(--color-secondary)" }}
              >
                <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-primary" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="card border border-primary/10 text-center space-y-4 animate-scale-in">
        <h2 className="text-2xl font-semibold">Let&apos;s build something thoughtful</h2>
        <p className="text-muted">
          I&apos;m always up for conversations about embedded design, resilient UX, and bridging physical-digital experiences. Feel free to reach out or drop into the comments on the blog.
        </p>
        <a
          href="mailto:contact@example.com"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-medium text-foreground transition-transform hover:-translate-y-0.5 hover:bg-accent hover-glow"
        >
          Start a conversation
        </a>
      </section>
    </main>
  );
}
