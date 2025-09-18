import React from 'react'

const WithoutSection = ({activeCard}) => {

   
  return (
    <div className='w-full bg-white md:w-7/12 flex flex-col justify-center items-center mt-10'>
       <h1 className=" w-full bg-[#C2F0FF] py-2 text-center text-[20px]  md:text-[32px] font-semibold text-[#086788]">
        Without {activeCard?.plan_name}
      </h1>
      <div className='flex w-11/12 mt-10 flex-col items-center text-center font-medium justify-center px-2 py-2 border-2 text-[16px] md:text-md rounded-xl'>
        <div className='border-2 rounded-xl py-2 w-full'><span className='text-[#E06064]'>3-4 Years</span> to Get Your Dream Job</div>
        <div className='border-2 rounded-xl py-2 w-full mt-1'>Highest Package of <span className='text-[#E06064]'>8 LPA</span></div>
        <div className='border-2 rounded-xl py-2 w-full mt-1'><span className='text-[#E06064]'>Less Than 30</span> Hiring Connections</div>
      </div>
    </div>
  )
}

export default WithoutSection
