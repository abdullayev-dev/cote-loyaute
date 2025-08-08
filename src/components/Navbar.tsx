'use client';

import Link from "next/link";
import { useState } from "react";
import NavIcons from "./NavIcon";
import { Menu, X } from "lucide-react";

type NavbarProps = {
  settings: any; // yoki aniq typeni bilsangiz: settings: SettingsType;
};


const Navbar = ({settings}: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link href="/">
          <span className="text-xl font-bold text-gray-800">PerfumeShop</span>
        </Link>

        {/* Desktop Icons */}
        <NavIcons className="hidden md:flex" />

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-800"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-2 space-y-2">
          <Link href="/search" className="block text-gray-700 hover:text-black">
            Search
          </Link>
          <Link href="/cart" className="block text-gray-700 hover:text-black">
            Cart
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
