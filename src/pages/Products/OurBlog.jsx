import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import verticalPng from "../../img/vertical-card.png";
import horizontalPng from "../../img/horizontal-card.png";
import smallSvg1 from "../../img/small-1.svg";
import smallSvg2 from "../../img/small-1.svg";

export default function OurBlog() {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <div className="max-w-[1400px] mx-auto  sm:px-10 bg-white">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">Our blog.</h1>
        <button className="px-6 py-2 bg-green-100 text-green-600 rounded-xl font-medium hover:bg-green-200 transition-all text-lg">
          Go to our blog
        </button>
      </div>

      {/* GRID SYSTEM */}
      <div className="grid lg:grid-cols-3 grid-rows-3 gap-6">
        {/* LEFT — TALL VERTICAL CARD (row-span-3) */}
        <div
          data-aos="fade-right"
          className="bg-gray-100 rounded-2xl p-5 flex items-start flex-col justify-between relative overflow-hidden row-span-3"
        >
          <p className="flex items-start gap-2 text-gray-500 text-sm mb-2">
            <span className="w-2.5 h-2.5 bg-gray-400 rounded-full"></span>12.09.2021
          </p>

          <h2 className="font-semibold text-2xl leading-[1.3125] tracking-[-0.02em] text-[#1f2533]">
            How to plant spinach correctly in winter
          </h2>

          <p className="font-normal text-sm leading-[1.78187] text-[#70737c]">
            In most areas, successive sowing can be done from early spring until early winter, but more often during hotter months...
          </p>

          <button className="px-6 py-2 bg-white shadow text-green-600 rounded-xl font-semibold hover:bg-gray-100 transition-all text-base w-fit">
            Read
          </button>

          <img src={verticalPng} className="absolute bottom-0 right-0 w-[294px] h-[300px] md:w-48" />
        </div>

        {/* RIGHT — WIDE HORIZONTAL CARD (col-span-2 row-span-2, TOP RIGHT) */}
        <div
          data-aos="fade-left"
          className="bg-green-50 rounded-2xl p-5 flex flex-col md:flex-row justify-between items-center relative overflow-hidden col-span-2 row-span-2"
        >
          <div className="max-w-md">
            <p className="flex items-center gap-2 text-gray-500 text-sm mb-2">
              <span className="w-2.5 h-2.5 bg-gray-400 rounded-full"></span>12.09.2021
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-3 leading-snug">
              How to plant spinach correctly in winter
            </h2>

            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              Successive sowing can be done from early spring until winter…
            </p>

            <button className="px-6 py-2 bg-white shadow text-green-600 rounded-xl font-semibold hover:bg-gray-100 transition-all text-base w-fit">
              Read
            </button>
          </div>

          <img src={horizontalPng} className="w-52 md:w-72 mt-6 md:mt-0" />
        </div>

        {/* SMALL CARD 1 */}
        <div
          data-aos="fade-up"
          className="bg-gray-100 rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden"
        >
          <p className="flex items-center gap-2 text-gray-500 text-sm mb-2">
            <span className="w-2.5 h-2.5 bg-gray-400 rounded-full"></span>12.09.2021
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mb-3">
            How to plant spinach correctly in winter
          </h2>

          <button className="px-6 py-2 bg-white shadow text-green-600 rounded-xl font-semibold hover:bg-gray-100 transition-all text-base w-fit">
            Read
          </button>

          <img src={smallSvg1} className="absolute bottom-0 right-0 w-24" />
        </div>

        {/* SMALL CARD 2 */}
        <div
          data-aos="fade-up"
          className="bg-gray-100 rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden"
        >
          <p className="flex items-center gap-2 text-gray-500 text-sm mb-2">
            <span className="w-2.5 h-2.5 bg-gray-400 rounded-full"></span>12.09.2021
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mb-3">
            How to plant spinach correctly in winter
          </h2>

          <button className="px-6 py-2 bg-white shadow text-green-600 rounded-xl font-semibold hover:bg-gray-100 transition-all text-base w-fit">
            Read
          </button>

          <img src={smallSvg2} className="absolute bottom-0 right-0 w-24" />
        </div>
      </div>
    </div>
  );
}
