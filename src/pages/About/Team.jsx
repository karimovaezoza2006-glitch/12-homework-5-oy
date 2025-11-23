import React from 'react'
import team1 from "../../img/team1.png"
import team2 from "../../img/team2.png"
import team3 from "../../img/team3.png"
import team4 from "../../img/team4.png"
const Team = () => {
  return (
    <div>
        <section className="max-w-[1400px] mx-auto px-3 md:px-6 py-5">
            <h3 className='font-semibold text-4xl leading-normal -tracking-wider text-[#1f2533] text-center py-5'>Meet our team</h3>
            <div className='flex items-center justify-between'>
                <div>
                    <img src={team1}/>
                    <h2 className='font-semibold text-[22px] text-center leading-[1.54545] -tracking-wider text-[#1f2533] py-3'>Leslie Alexander</h2>
                    <p className='font-light text-base leading-[1.75] text-center text-[#1f2533]'>Nursing Assistant</p>
                </div>
                <div>
                     <img src={team2}/>
                     <h2 className='font-semibold text-[22px] text-center leading-[1.54545] -tracking-wider text-[#1f2533] py-3'>Robert Fox</h2>
                     <p className='font-light text-base leading-[1.75] text-center text-[#1f2533]'>Dog Trainer</p>
                </div>
                <div>
                     <img src={team3}/>
                     <h2 className='font-semibold text-[22px] text-center leading-[1.54545] -tracking-wider text-[#1f2533] py-3'>Floyd Miles</h2>
                     <p className='font-light text-base leading-[1.75] text-center text-[#1f2533]'>Web Designer</p>
                </div>
                <div>
                     <img src={team4}/>
                     <h2 className='font-semibold text-[22px] text-center leading-[1.54545] -tracking-wider text-[#1f2533] py-3'>Wade Warren</h2>
                     <p className='font-light text-base leading-[1.75] text-center text-[#1f2533]'>Medical Assistant</p>
                </div>
            </div>
        </section>
    </div>
  )
}

export default Team
