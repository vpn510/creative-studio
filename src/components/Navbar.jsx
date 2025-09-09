import React, { useState, useEffect } from 'react';
import { Link as ScrollLink } from 'react-scroll';

const Navbar = () => {
   const [darkMode, setDarkMode] = useState(false);
   const [menuOpen, setMenuOpen] = useState(false);

   useEffect(() => {
      const root = window.document.documentElement;
      if (darkMode) {
         root.classList.add('dark');
      } else {
         root.classList.remove('dark');
      }
   }, [darkMode]);

   const baseLinkClass =
      "cursor-pointer px-3 py-1 rounded-md text-black dark:text-white dark:hover:bg-red-600 transition";

   const activeClass =
      "bg-red-500 text-white font-semibold pt-2 pb-2"
   const linkProps = {
      smooth: true,
      duration: 200,
      spy: true,
      offset: -70,
   };

   const navItems = [
      { name: 'Home', id: 'home' },
      { name: 'About', id: 'about' },
      { name: 'Services', id: 'services' },
      { name: 'Contact', id: 'contact' },
      { name: 'Add', id: null },
   ];

   return (
      <nav className="fixed w-full z-20 top-0 bg-white text-black dark:text-white dark:bg-black  px-6 py-4 shadow-md">
         <div className="flex justify-between items-center">
            <ScrollLink to="home" className='hover:cursor-pointer' {...linkProps}>
               <div className="text-2xl font-bold text-red-600">CreativeStudio</div>
            </ScrollLink>

            {/* Desktop Menu */}
            <ul className="hidden md:flex space-x-6 font-medium">
               {navItems.map((item) => (
                  <ScrollLink
                     key={item.name}
                     to={item.id}
                     // to={item.path}
                     {...linkProps}
                     activeClass={activeClass}
                     className={baseLinkClass}
                  >
                     {item.name}
                  </ScrollLink>
               ))}
            </ul>

            {/* Emoji Toggle */}
            <button
               onClick={() => setDarkMode(!darkMode)}
               className="ml-4 text-2xl focus:outline-none"
            >
               {darkMode ? '🌞' : '🌙'}
            </button>

            {/* Hamburger Icon */}
            <button
               onClick={() => setMenuOpen(!menuOpen)}
               className="md:hidden ml-4 text-gray-900 dark:text-white text-2xl focus:outline-none"
            >
               ☰
            </button>
         </div>

         {/* Mobile Menu */}
         {menuOpen && (
            <ul className="mt-4 flex flex-col space-y-2 md:hidden font-medium text-center">
               {navItems.map((item) => (
                  <ScrollLink
                     key={item.name}
                     to={item.id}
                     {...linkProps}
                     activeClass={activeClass}
                     className={baseLinkClass}
                     onClick={() => setMenuOpen(false)}
                  >
                     {item.name}
                  </ScrollLink>
               ))}
            </ul>
         )}
      </nav>
   );
};

export default Navbar;
