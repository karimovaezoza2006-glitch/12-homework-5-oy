import React, { useEffect } from 'react';
import AOS from "aos";
import "aos/dist/aos.css";

import help from "../../img/help.png";

const Helps = () => {

  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <div className="bg-white py-10">
      <section className="max-w-[1400px] mx-auto px-4 sm:px-10">

        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">

          {/* LEFT TEXT SIDE */}
          <div data-aos="fade-right" className="w-full lg:w-1/2">
            <h2 className="font-semibold text-3xl sm:text-4xl leading-snug text-[#1f2533] py-3">
              Seedra helps to grow fast and<br /> efficient
            </h2>

            <p className="font-light text-base leading-[1.75] text-[#1f2533] py-3">
              SEEDRA Spinach Seeds - contains 600 seeds in 2 Packs and
              professional instructions created by PhD Helga George
            </p>

            <p className="font-light text-base leading-[1.75] text-[#1f2533] py-3">
              Be sure of our quality - the freshest batches of this season. Non-GMO,
              Heirloom - our seeds were tested and have the best germination ratings.
              Your easy growing experience is our guarantee. Spinach common culinary 
              uses: salads, soups, smoothies, lasagne, pizza, pies, risotto, and more.
            </p>

            <p className="font-light text-base leading-[1.75] text-[#1f2533] py-3">
              SEEDRA Spinach Seeds - contains 600 seeds in 2 Packs and
              professional instructions created by PhD Helga George
            </p>
          </div>

          {/* RIGHT IMAGE SIDE */}
          <div data-aos="fade-left" className="w-full lg:w-1/2 flex justify-center">
            <img 
              src={help} 
              className="w-full max-w-[500px] object-contain"
              alt="help section"
            />
          </div>

        </div>

      </section>
    </div>
  );
};

export default Helps;
