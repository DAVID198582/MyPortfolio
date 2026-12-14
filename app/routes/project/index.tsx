import { Link } from 'react-router';
import Navbar from '../layout/navbar';
import Footer from '../layout/footer';

const projects = [
  {
    id: 'johps',
    title: 'JOH Property Solutions',
    category: 'Business Website',
    description:
      'A professional real estate website for a property solutions company, designed to showcase listings and services in a clean, modern layout.',
    status: ['Live', 'Client'],
    tech: ['React', 'TailwindCSS', 'Python(Django)'],
    image: '/public/johps.png',
    href: 'https://johps.com',
  },
  {
    id: 'crypto-dash',
    title: 'Crypto Dash',
    category: 'Crypto Dashboard',
    description:
      'A cryptocurrency dashboard that displays real-time coin data, market trends, and detailed information for individual cryptocurrencies.',
    status: ['Live', 'Personal'],
    tech: ['React', 'API', 'Tailwind CSS'],
    image: '/public/crypto-dash.png',
    href: 'https://crypto-dash-pearl-omega.vercel.app/',
  },
  {
    id: 'flixx',
    title: 'Flixx',
    category: 'Movie App',
    description:
      'A modern movie and TV show discovery app. Browse now playing titles, popular movies, search content, and view ratings powered by the TMDB API.',
    status: ['Live', 'Personal'],
    tech: ['JavaScript', 'TMDB API', 'CSS'],
    image: '/public/flixx.png',
    href: 'https://flix-movie-app-by-david.netlify.app/',
  },
  {
    id: 'chuck-norris',
    title: 'Chuck Norris Jokes',
    category: 'Fun API Project',
    description:
      'A lightweight app that fetches and displays random Chuck Norris jokes from an external API with a simple one-click refresh.',
    status: ['Live', 'Personal'],
    tech: ['JavaScript', 'API', 'CSS'],
    image: '/public/chuck-norris.png',
    href: 'https://chuck-norris-jokes-by-david.netlify.app/',
  },
  {
    id: 'shopping-list',
    title: 'Shopping List',
    category: 'Utility App',
    description:
      'A clean and simple shopping list application that lets users add items, manage their list, and clear everything with one click.',
    status: ['Live', 'Personal'],
    tech: ['JavaScript', 'HTML', 'CSS'],
    image: '/public/shopping-list.png',
    href: 'https://shoppinglist78.netlify.app/',
  },
  {
    id: 'keycodes',
    title: 'Event KeyCodes',
    category: 'Utility App',
    description:
      'A simple interactive tool that displays the key code, key value, and code property when any key is pressed on the keyboard.',
    status: ['Live', 'Personal'],
    tech: ['JavaScript', 'HTML', 'CSS'],
    image: '/public/keycode.png',
    href: 'https://keycodesbydavid.netlify.app/',
  },
];

const ProjectIndex = () => {
  return (
    <div className='min-h-screen bg-white text-zinc-900 antialiased'>
      <main className='px-4 sm:px-6'>
        <div className='mx-auto max-w-5xl'>
          {/* Header */}
          <section className='py-16 sm:py-20'>
            <p className='mb-3 text-sm font-medium text-zinc-500'>
              Independent software
            </p>
            <h1 className='mb-4 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl'>
              Projects
            </h1>
            <p className='max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg'>
              Developer tools, experiments, open-source projects, and products I
              built. Some are live, some are personal, and some are just for fun.
            </p>
          </section>

          {/* Projects Grid */}
          <section className='pb-20 sm:pb-28'>
            <div className='grid gap-6 sm:grid-cols-2'>
              {projects.map((project) => (
                <a
                  key={project.id}
                  href={project.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='group block overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all hover:border-zinc-300 hover:shadow-sm'
                >
                  {/* Project Image */}
                  <div className='overflow-hidden border-b border-zinc-100'>
                    <img
                      src={project.image}
                      alt={project.title}
                      className='w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]'
                    />
                  </div>

                  {/* Content */}
                  <div className='p-5 sm:p-6'>
                    <div className='mb-3 flex items-center justify-between gap-3'>
                      <span className='text-sm font-medium text-zinc-500'>
                        {project.category}
                      </span>
                      <div className='flex gap-2'>
                        {project.status.map((s) => (
                          <span
                            key={s}
                            className='rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700'
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <h3 className='mb-2 text-xl font-semibold group-hover:text-black'>
                      {project.title}
                    </h3>

                    <p className='mb-5 text-sm leading-relaxed text-zinc-600'>
                      {project.description}
                    </p>

                    <div className='flex flex-wrap gap-2'>
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className='rounded-md bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-600'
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
        </div>
      </main>
    </div>
  );
};

export default ProjectIndex;
