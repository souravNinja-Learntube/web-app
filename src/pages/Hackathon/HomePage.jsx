import React from 'react'

const HomePage = ({regRef}) => {
  return (
    <div className='text-white flex flex-col justify-center items-center text-center'>
        <h1 className='md:text-7xl text-3xl title_text uppercase w-min tracking-wide m-auto font-black'>Battle of the Best Designers</h1>
        <h2 className='md:text-3xl text-xl mx-3 md:mx-24 text-[#FFFFE0] font-semibold my-3'>Redesign LearnTube’s mobile app! Revamp the mobile app showcasing the brand's products and services while improving user experience!</h2>
        <h2 className='text-white text-2xl bg-[#fd7e14] px-6 py-2 rounded-3xl font-black cursor-pointer' onClick={() => regRef.current.scrollIntoView({behavior:'smooth'})}>Sign Up for Free now!</h2>
        <div className='my-4'>
          <p className='text-white text-xl font-black'>20th May 2023</p>
          <p className='text-white text-lg font-black'>Time: 4:00pm to 7:00pm</p>
        </div>
        <p className='text-lg font-semibold px-2 mb-2'>Candidates with 0 to 3 years of experience in UI/UX or Graphic Design can participate.</p>
        <div className='grid md:grid-cols-2 grid-cols-1 gap-2'>
          <div className='w-[20rem] border-2 border-[#fd7e14] p-2 rounded-2xl'>
            <h3 className='text-xl text-[#fd7e14] font-bold uppercase'>Rewards</h3>
              <p className='text-sm p-2 font-semibold'>Top 3 winners get a chance to interview for the role of Graphic Designer with the Head of  Marketing & Culture @LearnTube by CareerNinja, <span className='text-[#fd7e14] font-bold'>Gargi Ruparelia Ladhani</span>
              </p>
          </div>
          <div className='w-[20rem] border-2 border-[#fd7e14] flex justify-center items-center flex-col rounded-2xl shadow-lg p-2'>
            <h3 className='text-xl text-[#fd7e14] font-bold uppercase'>Entry Fees</h3>
            <p className='text-sm p-2 font-semibold'>Zero Entry Free for 1st 100 Candidates!</p>
          </div>
          <div className='w-[20rem] border-2 border-[#fd7e14] flex justify-center items-center flex-col rounded-2xl shadow-lg p-2'>
            <h3 className='text-xl text-[#fd7e14] font-bold uppercase'>How will you get your reward</h3>
            <p className='text-sm p-2 font-semibold'>Results will be announced within 7 days of your competition by email to all participants. Winners will be contacted by Team LearnTube to schedule a 1:1 Interview for the role of Graphic designer with the Head of Marketing & Culture @LearnTube by CareerNinja</p>
          </div>
          <div className='w-[20rem] border-2 border-[#fd7e14] flex justify-center items-center flex-col rounded-2xl shadow-lg p-2'>
            <h3 className='text-xl text-[#fd7e14] font-bold uppercase'>Reference material</h3>
            <p className='text-sm p-2 font-semibold'>Here’s the link to the app you are to redesign</p>
            <a target='_blank' href="https://play.google.com/store/search?q=learntube&c=apps" className='my-2'>
              <img src="https://assets.learntube.ai/files/banner/googleplayButton.svg?updatedAt=1660911650301" alt="google play button" />
            </a>
          </div>
        </div>
    </div>
  )
}

export default HomePage