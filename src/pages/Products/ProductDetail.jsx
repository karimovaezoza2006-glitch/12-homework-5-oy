import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { products } from "../../data/products";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id == id);

  const [qty, setQty] = useState(1);
  const [selectedSize, setSelectedSize] = useState("2 pack");

  if (!product) return <div className="p-10 text-xl">Product not found</div>;

  return (
    <div className="w-full py-10 px-4 sm:px-10 bg-[#eef3eb]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* LEFT SIDE – MAIN IMAGE + GALLERY */}
        <div>
          <img
            src={product.img}
            className="w-full rounded-xl shadow-md"
          />

          {/* Small gallery (demo like screenshot) */}
          <div className="flex gap-3 mt-4">
            {[product.img, product.img2, product.img3, product.img4]
              .filter(Boolean)
              .map((i, index) => (
                <img
                  key={index}
                  src={i}
                  className="w-20 h-20 object-cover rounded-lg border hover:border-green-600 cursor-pointer"
                />
              ))}
          </div>
        </div>

        {/* RIGHT SIDE – DETAILS */}
        <div>
          <h1 className="text-3xl font-bold mb-3">{product.title}</h1>

          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
              AVAILABLE
            </span>
            <span className="px-3 py-1 bg-yellow-200 text-yellow-900 rounded-full text-sm font-semibold">
              VEGETABLES
            </span>
          </div>

          {/* SIZE OPTIONS */}
          <div className="mb-6">
            <p className="font-semibold mb-2 text-lg">Size</p>

            <div className="space-y-2">
              {["1 pack", "2 pack", "3 pack", "4 pack", "5 pack"].map((size) => (
                <label
                  key={size}
                  className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:border-green-600 ${
                    selectedSize === size ? "border-green-600 bg-white" : "border-gray-300"
                  }`}
                  onClick={() => setSelectedSize(size)}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      checked={selectedSize === size}
                      onChange={() => setSelectedSize(size)}
                    />
                    {size}
                  </div>

                  <span className="text-gray-600 text-sm">start from ${product.price}</span>
                </label>
              ))}
            </div>
          </div>

          {/* PRICE */}
          <p className="text-3xl font-bold text-green-800 mb-4">
            ${product.price}
            {product.oldPrice && (
              <span className="text-gray-500 line-through ml-3 text-xl">
                ${product.oldPrice}
              </span>
            )}
          </p>

          {/* QUANTITY + ADD TO CART */}
          <div className="flex items-center gap-4 mt-4">
            <div className="flex items-center bg-white border rounded-xl px-3 py-2">
              <button
                className="px-2 text-xl"
                onClick={() => qty > 1 && setQty(qty - 1)}
              >
                –
              </button>
              <span className="px-4">{qty}</span>
              <button
                className="px-2 text-xl"
                onClick={() => setQty(qty + 1)}
              >
                +
              </button>
            </div>

            <button className="px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700">
              Add to cart
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetail;
