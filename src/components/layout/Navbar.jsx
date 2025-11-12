// src/components/layout/Navbar.jsx
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import LanguageToggle from "../common/LanguageToggle";
import { Search, UserCircle, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import logo from "../../assets/logo.png";

const Navbar = () => {
  const { user } = useAuth();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const inputRef = useRef(null);

  // Focus input when search opens
  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isSearchOpen]);

  // Close search on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (!e.target.closest(".search-container")) {
        setIsSearchOpen(false);
      }
    };
    if (isSearchOpen) {
      document.addEventListener("click", handleOutsideClick);
    }
    return () => document.removeEventListener("click", handleOutsideClick);
  }, [isSearchOpen]);

  // Toggle search (works on mobile & desktop)
  const toggleSearch = (e) => {
    e.stopPropagation();
    setIsSearchOpen((prev) => !prev);
  };

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700&family=Inter:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

<nav className="bg-white/95 backdrop-blur-2xl border-b border-amber-100 shadow-md sticky top-0 z-50">
  <div className="max-w-7xl mx-auto flex items-center justify-between h-[90px] px-2">
    {/* Left: Logo */}
    <Link
      to="/home"
      className="flex-shrink-0 z-10 flex items-center justify-center"
    >
      <img
        src={logo}
        alt="Pragya Verse"
        className="h-[90px] w-auto object-contain drop-shadow-sm m-0 p-0"
      />
    </Link>

    {/* Center: Title */}
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
      <Link to="/home" className="block">
        <h1
          className="text-2xl md:text-3xl font-bold tracking-wider leading-tight"
          style={{ fontFamily: "'Cinzel', serif" }}
        >
          <span className="bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-700 bg-clip-text text-transparent drop-shadow-md">
            Pragya Verse
          </span>
        </h1>
        <p className="text-[9px] md:text-xs tracking-widest text-blue-700/70 mt-0.5 font-bold leading-none">
          From Devotion to Transformation — The Journey Through Music
        </p>
            </Link>
          </div>

          {/* Right: Icons */}
          <div className="flex items-center gap-3 md:gap-5 flex-shrink-0 z-10">
            {/* Perfect Search: Centered ONLY when closed */}
            <div className="search-container relative">
              <div
                className={`relative flex items-center bg-gray-50/95 backdrop-blur-md border ${
                  isSearchOpen
                    ? "border-amber-300 shadow-xl"
                    : "border-amber-200 shadow-lg"
                } rounded-full transition-all duration-500 ease-out overflow-visible`}
                style={{
                  width: isSearchOpen
                    ? window.innerWidth < 768
                      ? "170px"
                      : "240px"
                    : "30px",
                  height: "30px",
                }}
              >
                {/* Input */}
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search divine songs..."
                  className={`absolute inset-0 pl-14 pr-12 py-2.5 text-sm bg-transparent outline-none transition-all duration-500 placeholder-amber-600/60
        ${isSearchOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={(e) => e.stopPropagation()}
                />

                {/* Search Icon - Centered ONLY when closed, slides left when open */}
                <Search
                  size={20}
                  className="absolute top-1/2 -translate-y-1/2 text-amber-700 pointer-events-none z-10 transition-all duration-500 ease-out"
                  style={{
                    left: isSearchOpen ? "18px" : "50%",
                    transform: isSearchOpen
                      ? "translateY(-50%)"
                      : "translateX(-50%) translateY(-50%)",
                    opacity: isSearchOpen ? 0.75 : 1,
                  }}
                />

                {/* Close Button (Right Side) */}
                {isSearchOpen && (
                  <button
                    onClick={toggleSearch}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full hover:bg-amber-100/80 transition-all z-20 group"
                    aria-label="Close search"
                  >
                    <X
                      size={19}
                      className="text-amber-700 group-hover:text-amber-900"
                    />
                  </button>
                )}

                {/* Full Circle Click Area (when closed) */}
                {!isSearchOpen && (
                  <button
                    onClick={toggleSearch}
                    className="absolute inset-0 rounded-full z-20 cursor-pointer group"
                    aria-label="Open search"
                  >
                    {/* Custom Tooltip */}
                    <span className="absolute left-1/2 -bottom-10 -translate-x-1/2 whitespace-nowrap bg-amber-700 text-white text-xs font-medium px-3 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none shadow-md">
                      Click to open search box
                    </span>
                  </button>
                )}
              </div>
            </div>
            {/* Language Toggle - Desktop */}
            {/* <div className="hidden sm:block">
              <LanguageToggle />
            </div> */}

            {/* Profile / Sign In */}
            {user ? (
              <Link
                to="/profile"
                className="relative p-2 rounded-full hover:bg-amber-50 transition group mr-3"
              >
                <UserCircle
                  size={30}
                  className="text-amber-700 group-hover:text-amber-900 transition"
                />
                {/* <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full border-2 border-white shadow-lg animate-pulse"></span> */}
              </Link>
            ) : (
              <Link
                to="/signin"
                className="px-5 py-2.5 text-sm font-bold bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300 whitespace-nowrap"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Language Toggle */}
        <div className="sm:hidden flex justify-center pt-1 pb-2">
          <LanguageToggle />
        </div>
      </nav>
    </>
  );
};

export default Navbar;
