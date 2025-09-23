import React, { useState, useEffect } from 'react';
import github from '../../assets/github.png';
import linkedin from '../../assets/linkedin.png';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); // 50px scroll threshold
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 flex items-center h-[14vh] p-4 transition-colors duration-500 ${
        scrolled ? 'bg-gray-900 bg-opacity-95 shadow-md backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="sm:ml-auto w-full sm:w-3/5 flex flex-row justify-between items-center">
        
        {/* Email */}
        <div className="hidden sm:flex items-center hover:bg-gray-700 duration-300 px-3 py-1 rounded-md">
          <a
            href="mailto:rohitritthe11@gmail.com"
            className="text-white"
          >
            rohitritthe11@gmail.com
          </a>
        </div>

        {/* Navigation Links */}
        <div className="flex-grow flex justify-around text-white font-medium">
          <a
            href="#Home"
            className="hover:bg-gray-700 duration-300 px-3 py-1 rounded-md"
          >
            Home
          </a>
          <a
            href="#Projects"
            className="hover:bg-gray-700 duration-300 px-3 py-1 rounded-md"
          >
            Projects
          </a>
          <a
            href="#Contact"
            className="hover:bg-gray-700 duration-300 px-3 py-1 rounded-md"
          >
            Contact
          </a>
        </div>

        {/* Social Icons */}
        <div className="w-1/5 hidden sm:flex justify-around">
          <a
            href="https://github.com/Ritthe28"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              className="w-[35px] h-[35px] rounded-full hover:scale-110 duration-300"
              src={github}
              alt="GitHub Profile"
            />
          </a>
          <a
            href="https://www.linkedin.com/in/rohit-ritthe-332043245/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              className="w-[35px] h-[35px] rounded-full hover:scale-110 duration-300"
              src={linkedin}
              alt="LinkedIn Profile"
            />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
