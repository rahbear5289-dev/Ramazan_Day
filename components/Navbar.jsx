import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SignedIn, SignedOut, UserButton } from '@clerk/clerk-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  // Animation variants for the links
  const navLinkVariants = {
    hover: {
      scale: 1.1,
      z: 50,
      y: -5,
      transition: { type: "spring", stiffness: 400, damping: 10 }
    },
    tap: { scale: 0.95 }
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Doc', path: '/doc' },
    { name: 'Download', path: '/download' }
  ];

  return (
    <nav className="bg-emerald-700 text-white shadow-[0_10px_20px_rgba(0,0,0,0.3)] sticky top-0 z-50 border-b-4 border-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">

          {/* 3D Logo Animation */}
          <Link to="/">
            <motion.div
              whileHover={{ rotateY: 20, rotateX: 10, scale: 1.1 }}
              className="flex-shrink-0 cursor-pointer"
            >
              <span className="text-3xl font-extrabold tracking-tighter drop-shadow-[2px_4px_0px_rgba(0,0,0,0.3)]">
                Ramazan
              </span>
            </motion.div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `text-lg font-bold capitalize tracking-wide drop-shadow-md transition-colors ${isActive ? 'text-emerald-200' : 'text-white hover:text-emerald-200'
                  }`
                }
              >
                {({ isActive }) => (
                  <motion.span
                    variants={navLinkVariants}
                    whileHover="hover"
                    whileTap="tap"
                  >
                    {item.name}
                  </motion.span>
                )}
              </NavLink>
            ))}

            {/* Auth Buttons */}
            <SignedOut>
              <motion.button
                onClick={() => navigate('/login')}
                whileHover={{
                  scale: 1.1,
                  boxShadow: "0px 10px 20px rgba(0,0,0,0.4)",
                  y: -3
                }}
                whileTap={{ scale: 0.9 }}
                className="bg-white text-emerald-800 px-8 py-2 rounded-xl font-black uppercase shadow-[0_5px_0px_#14532d] active:shadow-none active:translate-y-[5px] transition-all"
              >
                Login
              </motion.button>
            </SignedOut>

            <SignedIn>
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: "w-10 h-10 border-2 border-white shadow-lg"
                  }
                }}
              />
            </SignedIn>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <SignedIn>
              <UserButton />
            </SignedIn>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              <div className={`w-6 h-1 bg-white mb-1 transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
              <div className={`w-6 h-1 bg-white mb-1 ${isOpen ? 'opacity-0' : ''}`}></div>
              <div className={`w-6 h-1 bg-white ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-emerald-800 border-t-2 border-emerald-900 p-4 space-y-4 font-bold"
        >
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="block hover:translate-x-2 transition-transform"
            >
              {item.name}
            </Link>
          ))}

          <SignedOut>
            <button
              onClick={() => {
                setIsOpen(false);
                navigate('/login');
              }}
              className="w-full bg-white text-emerald-800 py-2 rounded-lg font-bold"
            >
              Login
            </button>
          </SignedOut>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
