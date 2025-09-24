import React from "react";
import { IoSearch } from "react-icons/io5";
import { IoHeart } from "react-icons/io5";
import { FaCartArrowDown } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Header = () => {
  const linkClasses = ({ isActive }) =>
    `text-gray-600 text-md font-semibold hover:text-orange-500 ${
      isActive ? "text-orange-500" : ""
    }`;

  return (
    <header className="w-full h-[15vh]">
      <nav className="flex justify-between items-center container mx-auto p-5">
        {/* Logo */}
        <NavLink to="/" className="text-2xl font-bold">
          Gr<span className="text-orange-500 uppercase">o</span>cary
        </NavLink>

        {/* Navigation links */}
        <ul className="flex justify-center items-center gap-x-5">
          <li>
            <NavLink to="/" className={linkClasses}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={linkClasses}>
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink to="/process" className={linkClasses}>
              Process
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={linkClasses}>
              Contact Us
            </NavLink>
          </li>
        </ul>

        {/* Search bar */}
        <div className="flex gap-x-2 items-center border border-gray-300 rounded-full px-2">
          <input
            type="text"
            placeholder="search..."
            className="focus:outline-none p-2 rounded-full"
          />
          <button className="p-2 bg-gradient-to-r from-orange-300 to-orange-500 rounded-full">
            <IoSearch />
          </button>
        </div>

        {/* Icons */}
        <div className="flex gap-x-5">
          <IoHeart className="h-6 w-6" />
          <FaCartArrowDown className="w-6 h-6" />
        </div>
      </nav>
    </header>
  );
};

export default Header;
