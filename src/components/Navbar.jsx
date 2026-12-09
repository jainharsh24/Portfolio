import { useState } from 'react';
import { FaBars, FaXmark } from 'react-icons/fa6';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <nav className='fixed top-0 left-0 w-full z-50 bg-dark-100/95 backdrop-blur-md border-b border-dark-300/60 py-3.5 px-5 sm:px-8 shadow-lg'>
      <div className='container mx-auto flex justify-between items-center'>
        <a href="#home" className='inline-flex items-center text-2xl sm:text-3xl font-bold text-white tracking-tight'>
          Harsh&nbsp;<span className='text-purple'>Jain</span>
          <span className='w-2.5 h-2.5 bg-purple rounded-full ml-1.5 mt-1'></span>
        </a>

        {/* Desktop menu */}
        <div className='hidden md:flex space-x-8 lg:space-x-10'>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className='relative text-white/80 transition duration-300 hover:text-purple group'
            >
              <span>{link.label}</span>
              <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
            </a>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          type='button'
          aria-label={showMenu ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={showMenu}
          onClick={() => setShowMenu((prev) => !prev)}
          className='md:hidden p-2 rounded-lg text-white hover:bg-dark-300 transition duration-200 cursor-pointer'
        >
          {showMenu ? <FaXmark className='text-xl' /> : <FaBars className='text-xl' />}
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {showMenu && (
        <div className='md:hidden absolute top-full left-0 w-full bg-dark-200/95 backdrop-blur-md border-b border-dark-400 px-5 py-4 flex flex-col space-y-1 shadow-2xl'>
          {navLinks.map((link) => (
            <a
              key={link.href}
              onClick={() => setShowMenu(false)}
              href={link.href}
              className='block py-2.5 px-4 rounded-xl text-base font-medium text-white/90 hover:bg-dark-300 hover:text-purple transition duration-200'
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
