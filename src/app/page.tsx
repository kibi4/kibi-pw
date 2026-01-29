import OrbBackground from "./components/OrbBackground";
export default function Home() {
  const links = {
    linkedin: "https://www.linkedin.com/in/kibipaskaran/",
    github: "https://github.com/kibi4",
    email: "mailto:kpaskara@uwo.ca",
  };

  const projects = [
    {
      title: "PeakStrength",
      desc: "Fitness tracking app for planning workouts, logging exercises, and monitoring progress with a clean UI and real-time stats.",
      tech: ["C++", "Qt", "OOP"],
      href: "https://github.com/kibi4/PeakStrength",
    },
    {
      title: "B-Spellin",
      desc: "Fast-paced spelling bee game to test and improve vocabulary with increasing difficulty and a timed format.",
      tech: ["Java", "Swing"],
      href: "https://github.com/kibi4/B-Spellin",
    },
    {
      title: "Minesweeper",
      desc: "Classic Minesweeper game: uncover tiles, avoid mines, and clear the board using strategy and deduction.",
      tech: ["C++", "Qt"],
      href: "https://github.com/kibi4/Minesweeper",
    },
    {
      title: "CanadianSpendAnalysis",
      desc: "Machine learning project analyzing and predicting Canadian household spending patterns across categories and demographics.",
      tech: ["Python", "Jupyter", "ML"],
      href: "https://github.com/kibi4/CanadianSpendAnalysis",
    },
    {
      title: "KBR",
      desc: "Custom-built responsive website for KBR Developments showcasing services, projects, and a responsive image gallery.",
      tech: ["HTML", "CSS"],
      href: "https://github.com/kibi4/KBR",
    },
  ];

  const experience = [
    {
      role: "Web Developer — KBR Developments Inc.",
      time: "May 2024 – Aug 2024",
      bullets: [
        "Built and deployed a responsive multi-page website using HTML/CSS.",
        "Improved mobile usability and SEO structure.",
        "Worked directly with stakeholders on design/branding iterations.",
      ],
    },
    {
      role: "Sales Associate — Joe Fresh",
      time: "Sep 2021 – Present",
      bullets: [
        "Trained new team members on POS and inventory systems.",
        "Handled high-volume customer flow with efficient checkout operations.",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="pointer-events-none fixed inset-0 z-0">
        <OrbBackground />
      </div>

      {/* soft glow */}
      <div className="pointer-events-none fixed inset-0 opacity-40">
        <div className="absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-400 blur-[120px]" />
        <div className="absolute top-72 right-24 h-80 w-80 rounded-full bg-rose-400 blur-[120px]" />
      </div>
      <header className="sticky top-0 z-50 border-b border-white/5 bg-black/30 backdrop-blur-md">
        <nav className="flex items-center justify-between py-4 px-6">
          {/* Left side: logo */}
          <a href="#top" className="flex items-center">
            <img
              src="/output-onlinepngtools.png"
              alt="Logo"
              className="h-10 w-10 rounded-md object-contain"
            />
          </a>

          {/* Right side: navigation links */}
          <div className="flex items-center gap-6 mr-4">
            <a className="hover:text-white text-sm text-zinc-300" href="#about">
              About
            </a>
            <a
              className="hover:text-white text-sm text-zinc-300"
              href="#projects"
            >
              Projects
            </a>
            <a
              className="hover:text-white text-sm text-zinc-300"
              href="#experience"
            >
              Experience
            </a>
            <a
              className="hover:text-white text-sm text-zinc-300"
              href="#contact"
            >
              Contact
            </a>
          </div>
        </nav>
      </header>

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        {/* nav */}

        {/* hero */}
        <section
          id="top"
          className="min-h-screen flex flex-col items-center justify-center text-center -translate-y-16 sm:-translate-y-20"
        >
          {/* pill */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-white/5 px-4 py-2 text-xs text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Open to Summer Internships
          </div>

          {/* name */}
          <h1 className="text-6xl sm:text-8xl lg:text-9xl font-bold tracking-tight leading-[0.95]">
            <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
              Kibi Paskaran
            </span>
          </h1>

          {/* subtitle */}
          <p className="mt-4 text-base sm:text-lg md:text-xl font-medium uppercase tracking-wide text-zinc-400">
            CS Student <span className="mx-2 text-zinc-600">•</span> Developer
          </p>

          {/* icons */}
          <div className="mt-8 flex items-center justify-center gap-4">
            {/* LinkedIn */}
            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="relative group inline-flex items-center justify-center rounded-2xl border border-violet-500/20 bg-white/5 p-3 transition hover:bg-white/10"
              aria-label="LinkedIn"
            >
              <img
                src="/linkedin.png"
                alt="LinkedIn"
                className="h-7 w-7 opacity-90 transition group-hover:opacity-100"
              />
              <span className="pointer-events-none absolute h-12 w-12 rounded-full opacity-0 blur-2xl transition group-hover:opacity-100 group-hover:bg-rose-400" />
            </a>

            {/* GitHub */}
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className="relative group inline-flex items-center justify-center rounded-2xl border border-violet-500/20 bg-white/5 p-3 transition hover:bg-white/10"
              aria-label="GitHub"
            >
              <img
                src="/github.png"
                alt="GitHub"
                className="h-7 w-7 opacity-90 transition group-hover:opacity-100"
              />
              <span className="pointer-events-none absolute h-12 w-12 rounded-full opacity-0 blur-2xl transition group-hover:opacity-100 group-hover:bg-violet-500/20" />
            </a>
          </div>
        </section>

        {/* about */}
        <section
          id="about"
          className="border-t border-white/5 min-h-screen py-16 md:py-20"
        >
          <div className="flex min-h-screen flex-col items-center justify-center -translate-y-10 md:-translate-y-12">
            {/* section title */}
            <h2 className="mb-12 text-center text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-white via-violet-200 to-rose-300 bg-clip-text text-transparent">
                Who is Kibi???
              </span>
            </h2>

            {/* centered cluster */}
            <div className="flex justify-center">
              <div className="grid max-w-4xl items-center gap-6 md:grid-cols-[auto_1fr] md:gap-10">
                {/* Left: glowing profile image */}
                <div className="flex justify-center">
                  <div className="relative">
                    {/* glow halo */}
                    <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-violet-400/50 to-rose-400/50 blur-xl opacity-70" />

                    {/* gradient ring */}
                    <div className="relative rounded-full p-[2px] bg-gradient-to-tr from-violet-400 to-rose-400">
                      <img
                        src="/me.png"
                        alt="Kibi Paskaran"
                        className="h-48 w-48 md:h-56 md:w-56 rounded-full object-cover bg-zinc-950"
                      />
                    </div>
                  </div>
                </div>

                {/* Right: text card (no title) */}
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8 md:max-w-xl">
                  <p className="leading-relaxed text-zinc-300">
                    Do people even read these? Anyway — hey, I’m{" "}
                    <span className="font-medium text-zinc-100">Kibi</span>, a
                    computer science student at Western University who’s been
                    writing code since high school. I love solving problems,
                    learning new tech, and building things that actually make an
                    impact.
                  </p>

                  <p className="mt-4 leading-relaxed text-zinc-300">
                    I’ve worked on projects across systems programming, web
                    development, and applied machine learning. From structuring
                    clean backend logic to building user facing applications. I
                    care a lot about clean code, smart automation, and
                    constantly pushing myself to grow as a developer.
                  </p>

                  <p className="mt-4 leading-relaxed text-zinc-300">
                    When I’m not coding, you’ll probably find me in the gym or
                    working on my business Scent North.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* projects */}
        <section
          id="projects"
          className="border-t border-white/5 min-h-screen py-24 flex flex-col justify-center"
        >
          <h2 className="mb-12 text-center text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-white via-violet-200 to-rose-300 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {projects.map((p) => (
              <a
                key={p.title}
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl border border-violet-500/20 bg-white/5 p-6 transition hover:bg-white/10"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <span className="text-xs text-zinc-400 group-hover:text-white">
                    Open →
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {p.desc}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-violet-500/20 bg-black/30 px-3 py-1 text-xs text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* experience */}
        <section
          id="experience"
          className="border-t border-white/5 min-h-screen py-24 flex flex-col justify-center"
        >
          {/* section title */}
          <h2 className="mb-12 text-center text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-white via-violet-200 to-rose-300 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>

          {/* experience cards */}
          <div className="mx-auto max-w-3xl grid gap-6">
            {experience.map((e) => (
              <div
                key={e.role}
                className="rounded-2xl border border-violet-500/20 bg-white/5 p-6 md:p-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg md:text-xl font-semibold text-zinc-100">
                    {e.role}
                  </h3>
                  <span className="text-sm text-zinc-400">{e.time}</span>
                </div>

                <ul className="mt-4 space-y-2 text-sm md:text-base text-zinc-300">
                  {e.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-violet-400" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* contact */}
        <section
          id="contact"
          className="border-t border-white/5 min-h-screen py-24 flex flex-col justify-center"
        >
          {/* section title */}
          <h2 className="mb-6 text-center text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-white via-violet-200 to-rose-300 bg-clip-text text-transparent">
              Contact
            </span>
          </h2>

          <p className="mx-auto max-w-xl text-center text-zinc-300 text-base sm:text-lg">
            Want to chat about internships, projects, or collabs? Hit me up —
            I’m pretty quick to reply.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {/* Email (primary) */}
            <a
              className="rounded-full bg-white px-6 py-3 text-sm sm:text-base font-semibold text-zinc-950 hover:opacity-90 transition"
              href={links.email}
            >
              Email me
            </a>

            {/* LinkedIn */}
            <a
              className="rounded-full border border-violet-500/20 bg-white/5 px-6 py-3 text-sm sm:text-base text-zinc-100 hover:bg-white/10 transition"
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

            {/* GitHub */}
            <a
              className="rounded-full border border-violet-500/20 bg-white/5 px-6 py-3 text-sm sm:text-base text-zinc-100 hover:bg-white/10 transition"
              href={links.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>

          {/* footer */}
  <footer className="mt-14 text-center text-xs text-zinc-500">
    © {new Date().getFullYear()} Kibi Paskaran — built with Next.js
  </footer>
</section>
      </div>
    </div>
  );
}
