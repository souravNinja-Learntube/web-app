import React from 'react'

const FeedBackBot = () => {
  return (

    <div className='bg-[#C2F0FF] rounded-b-lg px-2 py-2 md:py-4 flex flex-row justify-center items-center'>
        <div className='flex flex-col px-2 w-1/2 md:w-1/4 md:mr-10 md:justify-center items-center text-pricing_blue '>
            <div className='text-sm md:text-xl'>Get unlimited doubt solving and live interview feedback anytime with Ninja bot.</div>
            <div className='text-sm md:text-base px-4 shadow-lg py-2 w-full text-center mt-4 rounded-2xl bg-white'>Try NinjaBot Now!</div>
        </div>
        <div className='w-1/2 md:w-1/3'>
          <img src={'https://assets.learntube.ai/files/AI_Syllabus_generator/ezgif.com-optimize.gif?updatedAt=1686638228154'} alt="demo chatbot" width={100} height={100} className='object-fill w-full h-full rounded-xl'/>
        </div>
      
    </div>
  )
}

export default FeedBackBot
