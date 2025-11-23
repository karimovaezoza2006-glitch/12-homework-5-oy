import React from 'react'
import show from "../../img/blog.png"

const Showcaseblog = () => {
  return (
    <div>
      <section className="max-w-[1500px] mx-auto px-3 md:px-6 py-5">
        <div className="flex flex-col gap-6">

          {/* First image */}
          <img
            src={show}
            data-aos="fade-up"
            className="w-full max-w-[1400px] rounded-lg shadow-md"
            alt="showcase"
          />

         
        </div>
      </section>
    </div>
  )
}

export default Showcaseblog
