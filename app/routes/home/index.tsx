import { Link } from "react-router";

const projects = [
  {
    id: "johps",
    title: "JOH Property Solutions",
    category: "Business Website",
    description:
      "A professional real estate website for a property solutions company, designed to showcase listings and services in a clean, modern layout.",
    status: ["Live", "Client"],
    tech: ["React", "TailwindCSS", "Python(Django)"],
    image: "/public/johps.png",
    href: "https://johps.com",
  },
  {
    id: "crypto-dash",
    title: "Crypto Dash",
    category: "Crypto Dashboard",
    description:
      "A cryptocurrency dashboard that displays real-time coin data, market trends, and detailed information for individual cryptocurrencies.",
    status: ["Live", "Personal"],
    tech: ["React", "API", "Tailwind CSS"],
    image: "/public/crypto-dash.png",
    href: "https://crypto-dash-pearl-omega.vercel.app/",
  },
  {
    id: "flixx",
    title: "Flixx",
    category: "Movie App",
    description:
      "A modern movie and TV show discovery app. Browse now playing titles, popular movies, search content, and view ratings powered by the TMDB API.",
    status: ["Live", "Personal"],
    tech: ["JavaScript", "TMDB API", "CSS"],
    image: "/public/flixx.png",
    href: "https://flix-movie-app-by-david.netlify.app/",
  },
  {
    id: "chuck-norris",
    title: "Chuck Norris Jokes",
    category: "Fun API Project",
    description:
      "A lightweight app that fetches and displays random Chuck Norris jokes from an external API with a simple one-click refresh.",
    status: ["Live", "Personal"],
    tech: ["JavaScript", "API", "CSS"],
    image: "/public/chuck-norris.png",
    href: "https://chuck-norris-jokes-by-david.netlify.app/",
  },
];

const socials = [
  { name: "GitHub", href: "https://github.com/DAVID198582" },
  { name: "Twitter / X", href: "https://x.com/OnwuakpaD50/" },
  { name: "Whatsapp", href: "https://wa.me/2347061730078" },
  { name: "Instagram", href: "https://www.instagram.com/deotech_001" },
];

const Home = () => {
  return (
    <div className="min-h-screen bg-white text-zinc-900 antialiased">
      <main className="px-4 sm:px-6">
        <div className="mx-auto max-w-5xl">
          {/* ===== HERO ===== */}
          <section className="py-16 sm:py-24">
            <p className="mb-4 text-sm font-medium text-zinc-500">
              Developer. Product builder.
            </p>

            <h1 className="mb-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              I create practical <span className="italic">software</span>
              <br />
              and build products.
            </h1>

            <p className="max-w-2xl text-lg leading-relaxed text-zinc-600 sm:text-xl">
              I'm David Onwuakpa — I design & code modern websites and web
              applications.
            </p>
          </section>

          {/* ===== PROJECTS ===== */}
          <section className="py-12 sm:py-16">
            <div className="mb-10 flex flex-col gap-4 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-3 text-sm font-medium text-zinc-500">
                  Selected work
                </p>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Recent <span className="italic">Projects</span>
                </h2>
                <p className="mt-3 max-w-xl text-base text-zinc-600">
                  A selection of personal and client projects I’ve built.
                </p>
              </div>

              <Link
                to="/project"
                className="text-sm font-medium hover:underline sm:mb-1"
              >
                View all projects →
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {projects.map((project) => (
                <a
                  key={project.id}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all hover:border-zinc-300 hover:shadow-sm"
                >
                  {/* Project Image */}
                  <div className="overflow-hidden border-b border-zinc-100">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-5 sm:p-6">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-zinc-500">
                        {project.category}
                      </span>
                      <div className="flex gap-2">
                        {project.status.map((s) => (
                          <span
                            key={s}
                            className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <h3 className="mb-2 text-xl font-semibold group-hover:text-black">
                      {project.title}
                    </h3>

                    <p className="mb-5 text-sm leading-relaxed text-zinc-600">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-600"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* ===== ABOUT ===== */}
          <section id="about" className="py-16 sm:py-20">
            <p className="mb-3 text-sm font-medium text-zinc-500">About</p>
            <h2 className="mb-6 text-2xl font-semibold tracking-tight sm:text-3xl">
              Built through experience.
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              I'm a full-stack developer focused on building clean, modern, and
              practical web applications. I enjoy turning ideas into real
              products and continuously improving my craft.
            </p>
          </section>

          {/* ===== CONNECT ===== */}
          <section id="connect" className="py-16 sm:py-20">
            <p className="mb-3 text-sm font-medium text-zinc-500">Connect</p>
            <h2 className="mb-4 text-2xl font-semibold tracking-tight sm:text-3xl">
              Find me <span className="italic">online.</span>
            </h2>
            <p className="mb-8 max-w-xl text-base text-zinc-600">
              Follow my work, projects, and updates across these platforms.
            </p>

            <div className="flex flex-wrap gap-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-zinc-200 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-zinc-50"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </section>

          {/* ===== CTA ===== */}
          <section className="py-16 sm:py-24">
            <div className="rounded-3xl border border-zinc-200 bg-zinc-50 px-6 py-12 sm:px-12 sm:py-16">
              <h2 className="mb-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                Have a project or idea worth building?
              </h2>
              <p className="mb-8 max-w-xl text-base text-zinc-600">
                I’m open to freelance work, collaborations, and interesting
                frontend and backend projects.
              </p>
              <a
                href="https://wa.me/2347061730078"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
              >
                Let's talk
              </a>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Home;