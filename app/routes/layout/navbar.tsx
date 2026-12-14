import { useState } from 'react';
import { NavLink } from 'react-router';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    // { name: 'Content', href: '/#content' },
    { name: 'Projects', href: '/project' },
    // { name: 'Writing', href: '/#writing' },
    { name: 'About', href: '/#about' },
    { name: 'Connect', href: '/#connect' },
    // { name: 'Devlog', href: '#' },
  ];

  const socials = [
    { name: 'GitHub', href: 'https://github.com/DAVID198582', icon: 'fa-brands fa-github' },
    { name: 'X', href: 'https://x.com/OnwuakpaD50/', icon: 'fa-brands fa-x-twitter' },
    {
      name: 'Whatsapp',
      href: 'https://wa.me/2347061730078',
      icon: 'fa-brands fa-whatsapp',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/deotech_001',
      icon: 'fa-brands fa-instagram',
    },
  ];

  return (
    <header className='sticky top-0 z-50 bg-zinc-950 text-zinc-300'>
      <div className='mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6'>
        {/* Logo */}
        <NavLink
          to='/'
          className='text-sm font-semibold tracking-widest text-white uppercase'
        >
          David Onwuakpa
        </NavLink>

        {/* Desktop Navigation */}
        <nav className='hidden items-center gap-6 md:flex'>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className='text-sm text-zinc-400 transition-colors hover:text-white'
            >
              {link.name}
            </a>
          ))}

          <span className='h-4 w-px bg-zinc-700' />

          <div className='flex items-center gap-4'>
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target='_blank'
                rel='noopener noreferrer'
                className='text-zinc-400 transition-colors hover:text-white'
                aria-label={social.name}
              >
                <i className={`${social.icon} text-sm`}></i>
              </a>
            ))}
          </div>
        </nav>

        {/* Mobile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className='md:hidden p-2 text-zinc-400 hover:text-white'
          aria-label='Toggle menu'
        >
          <i
            className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'} text-lg`}
          ></i>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className='border-t border-zinc-800 md:hidden'>
          <nav className='flex flex-col px-4 py-6'>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className='py-3 text-base text-zinc-300 hover:text-white'
              >
                {link.name}
              </a>
            ))}

            <div className='mt-6 flex items-center gap-5 border-t border-zinc-800 pt-6'>
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-zinc-400 hover:text-white'
                  aria-label={social.name}
                >
                  <i className={`${social.icon} text-lg`}></i>
                </a>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
