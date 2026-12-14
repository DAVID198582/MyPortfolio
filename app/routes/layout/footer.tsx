const Footer = () => {
  return (
    <footer className="border-t border-zinc-100 mt-20 sm:mt-28">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} David Onwuakpa.
          </p>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-500">
            <a
              href="https://github.com/DAVID198582"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://x.com/OnwuakpaD50/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black transition-colors"
            >
              Twitter
            </a>
            <a
              href="https://www.instagram.com/deotech_001"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;