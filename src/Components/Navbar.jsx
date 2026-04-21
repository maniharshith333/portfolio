

import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <nav className="h-14 flex items-center px-6 bg-transparent w-full text-white sm:text-xl">
        {/* Left Side (Portfolio) */}
        <div className="font-bold text-lg">
          <Link to="/" className="p-3.5 border-transparent hover:border-b-2 hover:border-gray-500 transition duration-200">
            Portfolio
          </Link>
        </div>

        {/* Hamburger Icon for Small Screens */}
        <div className="ml-auto sm:hidden">
          <button onClick={toggleMenu} className="focus:outline-none" aria-label="Toggle Menu">
            <div className="flex flex-col space-y-1">
              <div className="w-6 h-1 bg-white"></div>
              <div className="w-6 h-1 bg-white"></div>
              <div className="w-6 h-1 bg-white"></div>
            </div>
          </button>
        </div>

        {/* Right Side (Navigation - Desktop) */}
        <ul className="hidden sm:flex space-x-8 ml-auto font-bold">
          <li className="border-transparent hover:border-b-2 hover:border-gray-500 transition duration-200">
            <Link to="/">Home</Link>
          </li>
          <li className="border-transparent hover:border-b-2 hover:border-gray-500 transition duration-200">
            <Link to="/aboutme">About Me</Link>
          </li>
          <li className="border-transparent hover:border-b-2 hover:border-gray-500 transition duration-200">
            <Link to="/skills">Skills</Link>
          </li>
          <li className="border-transparent hover:border-b-2 hover:border-gray-500 transition duration-200">
            <Link to="/projects">Projects</Link>
          </li>
        </ul>
      </nav>

      {/* Dropdown Menu for Small Screens */}
      {isOpen && (
        <div className="absolute top-14 left-0 w-full bg-gray-800 text-white sm:hidden">
          <ul className="flex flex-col space-y-2 p-4">
            <li>
              <Link to="/" onClick={toggleMenu} className="block py-2">Home</Link>
            </li>
            <li>
              <Link to="/aboutme" onClick={toggleMenu} className="block py-2">About Me</Link>
            </li>
            <li>
              <Link to="/skills" onClick={toggleMenu} className="block py-2">Skills</Link>
            </li>
            <li>
              <Link to="/projects" onClick={toggleMenu} className="block py-2">Projects</Link>
            </li>
          </ul>
        </div>
      )}
    </>
  );
};

export default Navbar;


