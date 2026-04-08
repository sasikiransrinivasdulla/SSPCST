import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-background pt-12 pb-10 mb-10 z-50 transition-all duration-300">
      <div className="w-full flex justify-center">
        <Link to="/" className="group inline-flex items-center hover:opacity-75 transition-opacity duration-300 ease-out">
          <h1 className="text-[13px] font-medium tracking-[0.25em] text-[#a0a0a0] group-hover:text-white transition-colors duration-300 uppercase font-sans">
            System Programming
          </h1>
        </Link>
      </div>
    </header>
  );
};

export default Header;
