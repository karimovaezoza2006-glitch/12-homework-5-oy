import React from "react";

// IMPORT IMAGES
import strawberry from "../../img/strawberry.png";
import womanSmall from "../../img/woman-small.png";
import cactusGirl from "../../img/cactus-girl.png";
import grapes from "../../img/grapes.png";
import happyGirl from "../../img/happy-girl.png";

const Card2 = () => {
  return (
    <div className="w-full bg-white py-12">
      <div className="max-w-[1400px] mx-auto px-4">
        
        {/* TOP LARGE ROW */}
        <div className="grid md:grid-cols-3 grid-cols-1 gap-6 mb-8">

          {/* LEFT LARGE CARD */}
          <div
            className="md:col-span-2 bg-[#eaf1eb] p-6 rounded-2xl shadow-md"
            data-aos="fade-up"
          >
            <div className="flex md:flex-row flex-col items-center justify-between gap-4">
              <div>
                <p className="text-gray-400 text-sm mb-1 flex items-center gap-2">
                  <span>●</span> 12.09.2021
                </p>

                <h2 className="font-semibold text-2xl leading-[1.3125] tracking-[-0.02em] text-[#1f2533] py-3">
                  How to plant spinach correctly<br /> in winter
                </h2>

                <p className="font-normal text-sm leading-[1.78187] text-[#70737c] py-3">
                  In most areas, successive sowing can be done from early<br />
                  spring until early winter, but more often during hotter<br /> months...
                </p>

                <button className="px-6 py-2 bg-green-100 text-green-600 rounded-full font-medium mb-5">
                  Read
                </button>
              </div>

              <div className="flex justify-center">
                <img
                  src={strawberry}
                  alt="card"
                  className="w-[260px] md:w-[320px] object-contain"
                />
              </div>
            </div>
          </div>

          {/* RIGHT SMALL CARD */}
          <div
            className="bg-[#eaf1eb] p-6 rounded-2xl shadow-md"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <p className="text-gray-400 text-sm mb-1 flex items-center gap-2">
              <span>●</span> 12.09.2021
            </p>

            <h2 className="text-xl font-semibold mb-3 leading-snug">
              How to plant spinach<br /> correctly in winter
            </h2>

            <button className="px-6 py-2 bg-green-100 text-green-600 rounded-full font-medium mb-4">
              Read
            </button>

            <img
              src={womanSmall}
              alt="card"
              className="w-full h-40 object-contain rounded-xl"
            />
          </div>

        </div>

        {/* SECOND ROW */}
        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">

          {/* CARD 1 */}
          <div
            className="bg-[#eaf1eb] p-6 rounded-2xl shadow-md"
            data-aos="fade-up"
          >
            <p className="text-gray-400 text-sm mb-1 flex items-center gap-2">
              <span>●</span> 12.09.2021
            </p>
            <h2 className="font-semibold text-2xl leading-[1.3125] tracking-[-0.02em] text-[#1f2533]">
              How to plant spinach <br />correctly in winter
            </h2>
            <p className="font-normal text-sm leading-[1.78187] text-[#70737c] py-2">
              In most areas, successive sowing can be<br />
              done from early spring until early winter, but<br />
              more often during hotter months...
            </p>
            <button className="px-6 py-2 bg-green-100 text-green-600 rounded-full font-medium mb-5">
              Read
            </button>
            <img src={cactusGirl} alt="card" className="w-full object-contain" />
          </div>

          {/* CARD 2 */}
          <div
            className="bg-[#eff2f8] p-6 rounded-2xl shadow-md"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <p className="text-gray-400 text-sm mb-1 flex items-center gap-2">
              <span>●</span> 12.09.2021
            </p>
            <h2 className="font-semibold text-2xl leading-[1.3125] tracking-[-0.02em] text-[#1f2533]">
              How to plant spinach<br /> correctly in winter
            </h2>
            <p className="font-normal text-sm leading-[1.78187] text-[#70737c] py-2">
              In most areas, successive sowing can be<br />
              done from early spring until early winter, but<br />
              more often during hotter months...
            </p>
            <button className="px-6 py-2 bg-green-100 text-green-600 rounded-full font-medium mb-5">
              Read
            </button>
            <img src={grapes} alt="card" className="w-full object-contain" />
          </div>

          {/* CARD 3 */}
          <div
            className="bg-[#eaf1eb] p-6 rounded-2xl shadow-md"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <p className="text-gray-400 text-sm mb-1 flex items-center gap-2">
              <span>●</span> 12.09.2021
            </p>
            <h2 className="font-semibold text-2xl leading-[1.3125] tracking-[-0.02em] text-[#1f2533]">
              How to plant spinach<br /> correctly in winter
            </h2>
            <p className="font-normal text-sm leading-[1.78187] text-[#70737c] py-2">
              In most areas, successive sowing can be<br />
              done from early spring until early winter, but<br />
              more often during hotter months...
            </p>
            <button className="px-6 py-2 bg-green-100 text-green-600 rounded-full font-medium mb-5">
              Read
            </button>
            <img src={happyGirl} alt="card" className="w-full object-contain" />
          </div>

        </div>

      </div>
    </div>
  );
};

export default Card2;
