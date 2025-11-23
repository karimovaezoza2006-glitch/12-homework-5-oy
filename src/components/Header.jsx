import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import logo from "../img/logo.svg";
import instagram from "../img/instagram.svg";
import facebook from "../img/facebook.svg";
import searchIcon from "../img/search.svg";
import heart from "../img/heart.svg";
import cart from "../img/cart.svg";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 600 });
  }, []);

  return (
    <header
      className="w-full bg-white shadow-sm py-4 px-4 sticky top-0 z-50"
      data-aos="fade-down"
    >
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">

        {/* LOGO */}
        <img src={logo} alt="logo" className="w-28" />

        {/* NAV — DESKTOP */}
        <nav className="hidden lg:flex items-center gap-6 text-[15px] font-medium text-gray-700">

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-green-600 font-semibold" : ""
            }
          >
            ALL PRODUCTS
          </NavLink>

          <div className="h-5 w-px bg-gray-300"></div>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "text-green-600 font-semibold" : ""
            }
          >
            ABOUT SEEDRA
          </NavLink>

          <div className="h-5 w-px bg-gray-300"></div>

          <NavLink
            to="/blog"
            className={({ isActive }) =>
              isActive ? "text-green-600 font-semibold" : ""
            }
          >
            OUR BLOG
          </NavLink>

          <div className="h-5 w-px bg-gray-300"></div>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "text-green-600 font-semibold" : ""
            }
          >
            CONTACTS
          </NavLink>
        </nav>

        {/* RIGHT — DESKTOP */}
        <div className="hidden lg:flex items-center gap-4">

          {/* INSTAGRAM */}
          <img src={instagram} className=" cursor-pointer opacity-80" />

          {/* FACEBOOK */}
          <img src={facebook} className="cursor-pointer opacity-80" />

          {/* SEARCH BAR */}
          <div className="relative w-64">
            <img
              src={searchIcon}
              className="w-4 absolute left-4 top-3 opacity-60"
            />
            <input
              placeholder="Search"
              className="w-full border rounded-full py-2 pl-10 pr-3 text-sm bg-white"
            />
          </div>

          {/* HEART */}
          <img src={heart} className="w-6 cursor-pointer" />

          {/* CART */}
          <img src={cart} className="w-6 cursor-pointer" />
        </div>

        {/* MOBILE MENU BUTTON */}
        <button className="lg:hidden" onClick={() => setOpen(true)}>
          <svg
            className="w-8 h-8 text-gray-700"
            fill="none"
            strokeWidth="2"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="fixed inset-0 bg-black/40 z-50 lg:hidden">
          <div className="w-3/4 h-full bg-white p-6 relative">

            {/* CLOSE BTN */}
            <button
              className="absolute top-5 right-5"
              onClick={() => setOpen(false)}
            >
              <svg
                className="w-8 h-8 text-gray-700"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" d="M6 6l12 12M6 18L18 6" />
              </svg>
            </button>

            {/* MOBILE NAV */}
            <nav className="flex flex-col gap-6 mt-12 text-gray-800 text-lg font-medium">

              <NavLink to="/" onClick={() => setOpen(false)}>ALL PRODUCTS</NavLink>
              <NavLink to="/about" onClick={() => setOpen(false)}>ABOUT SEEDRA</NavLink>
              <NavLink to="/blog" onClick={() => setOpen(false)}>OUR BLOG</NavLink>
              <NavLink to="/contact" onClick={() => setOpen(false)}>CONTACTS</NavLink>

            </nav>

            {/* ICONS */}
            <div className="flex gap-4 mt-10">
              <img src={instagram} className="w-6" />
              <img src={facebook} className="w-6" />
              <img src={heart} className="w-6" />
              <img src={cart} className="w-6" />
            </div>

            {/* MOBILE SEARCH */}
            <div className="relative mt-8">
              <img
                src={searchIcon}
                className="w-4 absolute left-3 top-2.5 opacity-60"
              />
              <input
                placeholder="Search"
                className="w-full border rounded-full py-2 pl-10 pr-3"
              />
            </div>

          </div>
        </div>
      )}
    </header>
  );
}
