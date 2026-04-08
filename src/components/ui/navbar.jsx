import React, { useState } from "react";
import { Menu, X } from "lucide-react";
function Navbar(){
    const [menuOpen, setMenuOpen] = useState(false);
    return(
        <>
            <nav className="w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="flex items-center justify-around h-16 md:h-20">
          
          {/* Left Logo */}
          <div className="flex-shrink-0">
            <h1 className="fontstyle text-4xl sm:text-3xl font-light tracking-wide text-black" >
              Elementum
            </h1>
          </div>

           {/* Tablet and Laptop */}
          <div className="hidden md:flex items-center gap-6 lg:gap-10">
            <a
              href="#"
              className="text-sm lg:text-base text-black hover:text-gray-600 transition duration-300"
            >
              Home
            </a>
            <a
              href="#"
              className="text-sm lg:text-base text-black hover:text-gray-600 transition duration-300"
            >
              Studio
            </a>
            <a
              href="#"
              className="text-sm lg:text-base text-black hover:text-gray-600 transition duration-300"
            >
              Services
            </a>
            <a
              href="#"
              className="text-sm lg:text-base text-black hover:text-gray-600 transition duration-300"
            >
              Contact
            </a>
            <a
              href="#"
              className="text-sm lg:text-base text-black hover:text-gray-600 transition duration-300"
            >
              FAQ's
            </a>
          </div>

          {/* Right Hamburger */}
          <div className="flex items-center">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-md hover:bg-gray-200 transition duration-300"
            >
              {menuOpen ? (
                <X className="w-6 h-6 text-black md:hidden" />
              ) : (
                <Menu className="w-7 h-7 text-black" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            menuOpen ? "max-h-96 py-4" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-4 pb-4">
            <a
              href="#"
              className="text-base text-black hover:text-gray-600 transition duration-300"
            >
              Home
            </a>
            <a
              href="#"
              className="text-base text-black hover:text-gray-600 transition duration-300"
            >
              Studio
            </a>
            <a
              href="#"
              className="text-base text-black hover:text-gray-600 transition duration-300"
            >
              Services
            </a>
            <a
              href="#"
              className="text-base text-black hover:text-gray-600 transition duration-300"
            >
              Contact
            </a>
            <a
              href="#"
              className="text-base text-black hover:text-gray-600 transition duration-300"
            >
              FAQ's
            </a>
          </div>
        </div>
      </div>
    </nav>
        </>
    )
}
export default Navbar