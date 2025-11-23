import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { Autoplay } from "swiper/modules";      

// Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// Images (replace with real paths)
import user1 from "../../img/user.svg";


export default function TestimonialsSwiper() {
  const slides = [
    {
      img: user1,
      name: "Carla Sammontes-Diego",
      date: "12.09.2021",
      text:
        "SEEDRA Spinach Seeds – contains 600 seeds in 2 Packs and professional instructions created by PhD Helga George. Be sure of our quality – the freshest batches of this season.",
    },
    {
      img: user1,
      name: "Alex Johnson",
      date: "05.03.2022",
      text:
        "Non-GMO, Heirloom – our seeds were tested and have the best germination ratings.",
    },
    {
      img: user1,
      name: "Maria Lopez",
      date: "21.06.2022",
      text:
        "SEEDRA provides the highest quality gardening seeds for beginners and professionals.",
    },
  ];

  return (
    <div className="w-full py-10">
      <h2 className="text-center text-3xl font-semibold mb-10">
        What our clients say
      </h2>

      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        spaceBetween={30}
        slidesPerView={1}
        loop={true}
        className="max-w-4xl mx-auto"
      >
        {slides.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="bg-white p-6 rounded-2xl shadow-md border max-w-xl mx-auto">
              <div className="flex gap-4 items-center mb-4">
                <img
                  src={item.img}
                  alt="avatar"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="text-sm text-gray-400">{item.date}</p>
                </div>
              </div>

              <div className="flex text-yellow-500 mb-3">⭐⭐⭐⭐⭐</div>

              <p className="text-gray-600 text-sm leading-relaxed">{item.text}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
