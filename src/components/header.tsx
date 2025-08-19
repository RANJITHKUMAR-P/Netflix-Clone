import React, { useEffect, useState } from 'react';
import netflixLogo from "../assets/Netflix-Brand-Logo.png";
import { NavLink, Link, useLocation } from 'react-router-dom';
import { BellIcon } from "@heroicons/react/24/outline";
import ProfileMenu from './profile-menu';
import SearchBar from './search-bar';

export default function Header() {
  const location = useLocation();
  const [fixed, setFixed] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  function isActiveLink({ isActive }: { isActive: boolean }) {
    return isActive ? "font-semibold text-white" : "text-gray-300 hover:text-white";
  }

  const onWindowScroll = () => {
    if (window.scrollY > 10) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }

    if (window.scrollY > 200) {
      setFixed(true);
    } else {
      setFixed(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", onWindowScroll);
    return () => window.removeEventListener("scroll", onWindowScroll);
  }, []);

  // Don't show header on login page
  if (location.pathname === "/login") {
    return null;
  }

  return (
    <header className={`relative z-50 w-full py-2 ${fixed ? "fixed top-0 bg-black" : "absolute"} ${scrolled ? "bg-black" : "bg-gradient-to-b from-black/80 to-transparent"} transition-all duration-300 ease-in`}>
      <nav className="grid grid-cols-[200px_auto_200px] gap-4 container mx-auto px-4">
        <section className="h-12">
          <Link to="/browse">
            <img 
              className="h-full w-full object-contain" 
              src={netflixLogo} 
              alt="Netflix logo" 
            />
          </Link>
        </section>
        
        <section className="flex items-center text-sm font-thin">
          <ul className="flex gap-4">
            <li>
              <NavLink className={isActiveLink} to="/browse">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink className={isActiveLink} to="/browse/genre">
                TV Shows
              </NavLink>
            </li>
            <li>
              <NavLink className={isActiveLink} to="/browse/genre/movies">
                Movies
              </NavLink>
            </li>
            <li>
              <NavLink className={isActiveLink} to="/latest">
                New & Popular
              </NavLink>
            </li>
          </ul>
        </section>
        
        <section className="flex items-center justify-end gap-4">
          <SearchBar />
          <BellIcon className="h-6 w-6 text-white cursor-pointer hover:text-gray-300" />
          <ProfileMenu />
        </section>
      </nav>
    </header>
  );
}