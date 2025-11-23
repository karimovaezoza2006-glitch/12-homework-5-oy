import React from "react";

import instagram from "../img/instagram.svg";
import facebook from "../img/facebook.svg";
import logo from "../img/logo.svg";

export default function Footer() {
  return (
    <footer className="border-t border-green-200 bg-white">

      {/* Upper part: menus + logo */}
      <div className="container max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between py-3 px-3 md:px-0 text-sm text-gray-600">

        {/* Left menu */}
        <ul className="flex flex-wrap items-center text-green-600 font-semibold text-xs md:text-sm">
          <li>
            <a href="/products" className="hover:underline px-2 md:px-4">
              ALL PRODUCTS
            </a>
          </li>
          <li className="hidden md:block border-l border-green-300 h-4 mx-2"></li>
          <li>
            <a href="/about" className="hover:underline text-gray-600 font-normal px-2 md:px-4">
              ABOUT SEEDRA
            </a>
          </li>
          <li className="hidden md:block border-l border-green-300 h-4 mx-2"></li>
          <li>
            <a href="/ourblog" className="hover:underline text-gray-600 font-normal px-2 md:px-4">
              OUR BLOG
            </a>
          </li>
        </ul>

        {/* Center logo */}
        <div className="mx-8 mb-4 md:mb-0">
          <img src={logo} alt="Seedra Logo" className="h-6 md:h-8" />
        </div>

        {/* Right menu */}
        <ul className="flex flex-wrap items-center text-gray-600 text-xs md:text-sm">
          <li>
            <a href="/terms" className="hover:underline px-2 md:px-4">
              Terms&Conditions
            </a>
          </li>
          <li className="hidden md:block border-l border-green-300 h-4 mx-2"></li>
          <li>
            <a href="/privacy" className="hover:underline px-2 md:px-4">
              Privacy Policy
            </a>
          </li>
        </ul>
      </div>

      {/* Bottom part: social icons + copyright */}
      <div className="container max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between px-4 md:px-0 pb-3">

        {/* Social icons centered */}
        <div className="flex justify-center space-x-6 py-3 md:py-0">
          <a href="#" aria-label="Instagram" className="hover:opacity-75 transition-opacity">
            <img src={instagram} alt="Instagram" className="h-6 w-6" />
          </a>
          <a href="#" aria-label="Facebook" className="hover:opacity-75 transition-opacity">
            <img src={facebook} alt="Facebook" className="h-6 w-6" />
          </a>
        </div>

        {/* Rights reserved */}
        <div className="text-center md:text-right text-xs text-gray-400 mt-2 md:mt-0">
          All rights reserved
        </div>
      </div>

    </footer>
  );
}
