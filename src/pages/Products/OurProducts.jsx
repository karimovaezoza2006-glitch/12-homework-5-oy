import React, { useEffect, useState } from "react";
import { products } from "../../data/products";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import likeSvg from "../../img/heart.svg";
import cartSvg from "../../img/cart.svg";
import starSvg from "../../img/star.svg";

import leaf from "../../img/leaf.svg";
import bundle from "../../img/bundle.svg";
import herb from "../../img/herb.svg";
import vegetable from "../../img/vegetable.svg";
import fruit from "../../img/fruit.svg";
import supply from "../../img/supply.svg";
import flower from "../../img/flower.svg";

const filters = [
  { id: "all", title: "ALL", icon: leaf },
  { id: "bundles", title: "BUNDLES", icon: bundle },
  { id: "herbs", title: "HERBS", icon: herb },
  { id: "vegetables", title: "VEGETABLES", icon: vegetable },
  { id: "fruits", title: "FRUITS", icon: fruit },
  { id: "supplies", title: "SUPPLIES", icon: supply },
  { id: "flowers", title: "FLOWERS", icon: flower },
];

const OurProducts = () => {
  const [selected, setSelected] = useState("all");

  useEffect(() => {
    AOS.init({ duration: 700 });
  }, []);

  return (
    <div className="bg-white py-10">

      {/* Container 1400px */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-10">

        <h1 className="text-3xl font-bold mb-6">Our products.</h1>

        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">

          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setSelected(f.id)}
              className={`
                flex items-center justify-between px-7 py-4 rounded-xl border transition-all
                bg-white
                ${selected === f.id ? "border-green-600" : "border-gray-800"}
                hover:border-green-600
              `}
            >
              <img src={f.icon} className="w-5 h-5" />
              <span
                className={`text-sm font-semibold ${
                  selected === f.id ? "text-green-700" : "text-green-800"
                }`}
              >
                {f.title}
              </span>
            </button>
          ))}

        </div>
        {/* ---------- END FILTERS ---------- */}

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products
            .filter((p) =>
              selected === "all" ? true : p.category === selected
            )
            .map((p) => (
              <div
                key={p.id}
                data-aos="fade-up"
                className="bg-white rounded-2xl shadow-md p-4 relative hover:shadow-lg transition"
              >
                {/* Like Icon */}
                <button className="absolute top-4 right-4">
                  <img src={likeSvg} className="w-6" alt="like" />
                </button>

                {/* Product Image */}
                <Link to={`/product/${p.id}`}>
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-56 object-contain mb-4"
                  />
                </Link>

                {/* Rating */}
                <div className="flex items-center gap-1 text-sm mb-2">
                  <img src={starSvg} className="w-4" />
                  <img src={starSvg} className="w-4" />
                  <img src={starSvg} className="w-4" />
                  <img src={starSvg} className="w-4" />
                  <img src={starSvg} className="w-4" />
                  <span className="text-gray-500 ml-1">({p.reviews})</span>
                </div>

                {/* Title */}
                <h2 className="font-medium text-gray-800 h-16">{p.title}</h2>

                {/* Price */}
                <div className="flex items-center justify-between mt-3">
                  <div>
                    <p className="text-xl font-bold text-green-900">${p.price}</p>
                    {p.oldPrice && (
                      <p className="line-through text-gray-500 text-sm">${p.oldPrice}</p>
                    )}
                  </div>

                  {/* Cart Button */}
                  <button className="p-3 bg-green-100 rounded-xl hover:bg-green-200">
                    <img src={cartSvg} className="w-6" alt="cart" />
                  </button>
                </div>
              </div>
            ))}
        </div>

      </div>
    </div>
  );
};

export default OurProducts;
