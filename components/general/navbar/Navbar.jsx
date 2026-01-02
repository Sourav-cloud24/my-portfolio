"use client";

import React, { useEffect, useState } from "react";
import Logo from "./Logo";
import Link from "next/link";
import MobileView from "./MobileView";
import { RxHamburgerMenu } from "react-icons/rx";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleIsOpen = () => {
    setIsOpen((prev) => !prev);
  };

  const changeNavbarColor = () => {
    console.log("SCROLL-->", window.scrollY)
    if (window.scrollY >= 50) {
      setScrolled(true);
    }
    else {
      setScrolled(false);
    }
  }

  const navLink = [
    { url: "#home", label: "Home" },
    { url: "#services", label: "Services" },
    { url: "#resume", label: "Resume" },
    { url: "#skills", label: "Skills" },
    { url: "#projects", label: "Projects" },
    { url: "#contact", label: "Contact" },
  ];

  useEffect(() => {
    window.addEventListener("scroll", changeNavbarColor)

    return () => {
      window.removeEventListener('scroll', changeNavbarColor)
    }
  }, [])


  return (
    <>
      <nav className={`h-16 sticky top-0 z-50 ${scrolled ? "bg-gray-900 ": "bg-black"}  text-white flex items-center justify-between px-6 md:px-8 transition-all duration-500 ease-in-out`}>
        <Logo />

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center space-x-6">
          {navLink.map((nav) => (
            <li key={nav.url}>
              <Link href={nav.url} className="hover:text-gray-400 transition">
                {nav.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button onClick={handleIsOpen} className="md:hidden text-2xl">
          <RxHamburgerMenu />
        </button>
      </nav>

      {/* Mobile Sidebar (ALWAYS rendered) */}
      <MobileView isOpen={isOpen} onClose={handleIsOpen} navLink={navLink} />
    </>
  );
};

export default Navbar;
