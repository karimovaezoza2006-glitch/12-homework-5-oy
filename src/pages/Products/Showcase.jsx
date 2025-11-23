import React from 'react'
import show from "../../img/showcase.png"
import show1 from "../../img/showcase1.png"

const Showcase = () => {
  return (
    <div>
      <section className="max-w-[1400px] mx-auto px-3 md:px-6 py-5">
        <div className="flex flex-col gap-6">

          {/* First image */}
          <img
            src={show}
            data-aos="fade-up"
            className="w-full max-w-[1400px] rounded-lg shadow-md"
            alt="showcase"
          />

          {/* Second image */}
          <img
            src={show1}
            data-aos="fade-up"
            data-aos-delay="200"
            className="w-full max-w-[1400px] rounded-lg shadow-md"
            alt="showcase 1"
          />

        </div>
      </section>
    </div>
  )
}

export default Showcase
