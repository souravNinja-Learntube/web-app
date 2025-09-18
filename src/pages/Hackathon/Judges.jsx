import React from 'react'

const Judges = ({ judgeRef }) => {

  return (
    <div ref={judgeRef} className='w-full md:w-4/5 mx-auto'>
        <h3 className='text-center text-3xl font-bold pb-4 text-yellow-600 uppercase'>Judges</h3>
            <div className='flex flex-col gap-2 md:flex-row text-white justify-center md:justify-between items-center mx-3'>
                <div className='w-full  md:w-[20rem] md:h-[31rem] flex flex-col items-center p-3 rounded-xl border-2 border-yellow-600'>
                    <div className='w-32 mb-2'>
                        <img src="https://assets.learntube.ai/files/Competition/1663935331900.jpg?updatedAt=1683384575330" alt="gargi creator image" className='w-full h-32 object-cover rounded-full border-2 border-yellow-600'/>
                    </div>
                    <h3 className='font-bold text-xl text-center uppercase'>Gargi Ruparelia Ladhani</h3>
                    <p className='text-center font-semibold text-sm'>Head of Marketing & Culture @Learntube by Careerninja</p>
                    <p className='text-center font-semibold text-sm mb-2'>Fasion Entrepreneur</p>
                    <p className='text-justify text-sm leading-relaxed'>Gargi has proven track record of success in the Marketing and Advertising industry. She has a degree in Fashion Media and Industries with a focus on Fashion Management from Lasalle-SIA College of the Arts. She is currently heading Marketing & Partnerships designing best possible outcomes for learners.</p>
                </div>
                <div className='w-full md:w-[20rem] md:h-[31rem] flex flex-col items-center p-3 rounded-xl border-2 border-yellow-600'>
                    <div className='w-32 h-32 mb-2'>
                        <img src="https://assets.learntube.ai/files/Competition/Shronit_Profile3.JPG?updatedAt=1683384555477" alt="shronit creator image" className='w-full h-32 object-cover rounded-full border-2 border-yellow-600'/>
                    </div>
                    <h3 className='font-bold text-xl text-center uppercase'>Shronit Ladhani</h3>
                    <p className='text-center font-semibold text-sm'>Founder of LearnTube by CareerNinja, 2x TedEx speaker</p>
                    <p className='text-center font-semibold text-sm mb-2'>Youngest Angel Investor</p>
                    <p className='text-justify text-sm leading-relaxed'>At the age of 6, he learned how to make candles to add a high-ticket item to the business offerings. He drove a youth organization's annual growth rate up by a whopping 67%, winning five awards in the process, all while still being in College. He also became one of the youngest angel investors by 2020. Shronit is currently building LearnTube - a personalized learning platform that helps young people kickstart their career.</p>
                </div>
                <div className='w-full md:w-[20rem] md:h-[31rem] flex flex-col items-center p-3 rounded-xl border-2 border-yellow-600'>
                    <div className='w-32 h-32 mb-2'>
                        <img src="https://assets.learntube.ai/files/Competition/WhatsApp_Image_2023-05-06_at_21.27.44.jpeg?updatedAt=1683392625032" alt="dulal deb creator image" className='w-full h-32 object-cover rounded-full border-2 border-yellow-600'/>
                    </div>
                    <h3 className='font-bold text-xl text-center uppercase'>Dulal Deb</h3>
                    <p className='text-center font-semibold text-sm mb-2'>UI/UX Designer @ World's Largest Shipping Organisation - Maersk</p>
                    <p className='text-justify text-sm leading-relaxed flex-1'>He helps world's largest shipping organization MAERSK solve complex shipping problems via Design Thinking & Design Sprints. From past 8+ yrs he had helped multiple business domains like Banking, Retail, e-commerce, etc. with UX solutions by creating apps and dashboard design.Mentored more than 500+ students in UX & Web Design and helped them grow in their career guidance and portfolio review</p>
                </div>
            </div> 
            <hr className='mt-6' />  
    </div>
  )
}

export default Judges