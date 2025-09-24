

import React, { useState, useEffect } from 'react';
import { MdMenu, MdClose } from "react-icons/md";

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleToggleMenu = () => {
    setMenuOpen(prev => !prev);
  };

  // Optional: Prevent background scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [menuOpen]);

  return (
    <>
      <nav className='bg-black'>
        <div className='flex items-center justify-between p-4'>

          {/* Logo */}
          <div>
            <h1 className='text-white text-xl font-bold'>Avneesh</h1>
          </div>

          {/* Desktop Nav Links */}
          <div className='text-white flex items-center gap-6 cursor-pointer max-sm:hidden'>
            <h1>Home</h1>
            <h1>Contact</h1>
            <h1>About</h1>
            <h1>Policy</h1>
            <h1>T and C</h1>
          </div>

          {/* Hamburger Menu (Mobile Only) */}
          <div
            onClick={handleToggleMenu}
            className='sm:hidden flex items-center cursor-pointer text-white text-3xl'
          >
            {menuOpen ? <MdClose /> : <MdMenu />}
          </div>
        </div>

        {/* Mobile Menu Slide-In */}
        <div
          className={`fixed top-0 left-0 h-full w-2/3 bg-gray-800 text-white p-6 z-50 transform transition-transform duration-300 ease-in-out ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
          <div className='flex flex-col items-start gap-6 text-lg'>
            <h1 className='cursor-pointer' onClick={handleToggleMenu}>Home</h1>
            <h1 className='cursor-pointer' onClick={handleToggleMenu}>Contact</h1>
            <h1 className='cursor-pointer' onClick={handleToggleMenu}>About</h1>
            <h1 className='cursor-pointer' onClick={handleToggleMenu}>Policy</h1>
            <h1 className='cursor-pointer' onClick={handleToggleMenu}>T and C</h1>
          </div>
        </div>

        {/* Optional: Dim background when menu is open */}
        {menuOpen && (
          <div
            className="fixed inset-0 bg-black opacity-40 z-40"
            onClick={handleToggleMenu}
          ></div>
        )}
      </nav>
    </>
  );
};

export default App;
