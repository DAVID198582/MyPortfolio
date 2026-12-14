import { Link, useParams } from "react-router";
import Navbar from "../layout/navbar";
import Footer from "../layout/footer";

const projects = [
  {
    id: "devsheets",
    title: "DevSheets",
    category: "Developer resource",
    description:
      "A clean reference layer for the syntax, configuration, commands, and patterns developers look up every day. The catalog stays public, dense, and validated against current documentation.",
    longDescription:
      "DevSheets was built to solve a simple problem: developers constantly look up the same syntax, config options, and commands. Instead of jumping between docs, this tool keeps the most useful references in one place — fast, clean, and always up to date.",
    status: ["Live", "Free"],
    tech: ["Prisma", "Postgres", "Vercel", "TypeScript"],
    year: "2025",
    links: {
      live: "#",
      github: "#",
    },
  },
  {
    id: "apimocker",
    title: "ApiMocker",
    category: "Developer platform",
    description:
      "The free API handles reads, writes, pagination, filtering, search, relationships, delays, and failure states.",
    longDescription:
      "ApiMocker gives developers a realistic API they can use while building frontends. It supports the full range of common operations and even lets you simulate slow responses or errors — perfect for testing loading and error states.",
    status: ["Live", "Free"],
    tech: ["Astro", "Express", "Prisma", "PostgreSQL"],
    year: "2025",
    links: {
      live: "#",
      github: "#",
    },
  },
  {
    id: "portdoc",
    title: "PortDoc",
    category: "Desktop utility",
    description:
      "A local control panel that shows running dev servers, port conflicts, project ownership, useful URLs, and stale processes.",
    longDescription:
      "PortDoc helps you keep track of everything running on your machine during development. See which projects are using which ports, kill stale processes, and quickly jump to local URLs.",
    status: ["Live", "Free"],
    tech: ["Rust", "Axum", "React", "TypeScript"],
    year: "2024",
    links: {
      live: "#",
      github: "#",
    },
  },
  {
    id: "webutils",
    title: "WebUtils",
    category: "Developer utilities",
    description:
      "A collection of focused tools that process code, files, images, text, and data locally in the browser.",
    longDescription:
      "WebUtils is a set of small, focused browser-based tools. Everything runs locally so your data never leaves your machine. Useful for quick transformations, formatting, and conversions.",
    status: ["Live", "Free"],
    tech: ["React", "Tailwind CSS", "Vercel"],
    year: "2024",
    links: {
      live: "#",
      github: "#",
    },
  },
];

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen bg-white text-zinc-900">
        <main className="px-4 py-24 text-center sm:px-6">
          <h1 className="text-2xl font-semibold">Project not found</h1>
          <Link to="/project" className="mt-6 inline-block text-sm font-medium hover:underline">
            ← Back to projects
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-zinc-900 antialiased">
      <main className="px-4 sm:px-6">
        <div className="mx-auto max-w-3xl">
          {/* Back link */}
          <div className="pt-10 sm:pt-14">
            <Link
              to="/project"
              className="text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors"
            >
              ← All projects
            </Link>
          </div>

          {/* Header */}
          <section className="py-10 sm:py-14">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="text-sm font-medium text-zinc-500">
                {project.category}
              </span>
              <span className="text-zinc-300">·</span>
              <span className="text-sm text-zinc-500">{project.year}</span>
            </div>

            <h1 className="mb-6 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>

            <p className="text-lg leading-relaxed text-zinc-600 sm:text-xl">
              {project.description}
            </p>

            {/* Status badges */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.status.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>

          {/* Long description */}
          <section className="pb-12">
            <p className="text-base leading-relaxed text-zinc-600 sm:text-lg">
              {project.longDescription}
            </p>
          </section>

          {/* Tech stack */}
          <section className="border-t border-zinc-100 py-10">
            <h2 className="mb-4 text-sm font-medium text-zinc-500">
              Built with
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-zinc-50 px-3 py-1.5 text-sm font-medium text-zinc-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Links */}
          <section className="border-t border-zinc-100 py-10">
            <div className="flex flex-wrap gap-4">
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
              >
                View Live
              </a>
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-zinc-200 px-5 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
              >
                View Code
              </a>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default ProjectDetail;