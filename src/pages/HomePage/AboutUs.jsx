import React from 'react';
import { useNavigate } from 'react-router-dom';
import './index.css'
const AboutUs = () => {
    const navigate = useNavigate()
  return (
    <div className='w-full flex flex-col mt-5 md:mt-7'>
        <h2 className="text-lg font-bold md:text-2xl mb-3 ml-3 md:ml-0 md:mb-5">
            Meet Our Founder
        </h2>
        <div className='w-[95%] md:w-full mx-auto px-3 py-4 flex flex-col md:flex-row justify-start items-center rounded-xl md:items-start md:py-6 aboutus-box-shadow' >
            <div className='flex flex-col items-center'>
                <div className='w-full h-auto md:w-[18rem] md:h-[12rem] md:pl-3'>
                    <img src="https://assets.learntube.ai/files/About-us/shronit_profile.png?updatedAt=1685422556321" alt="shronit photo" className='w-full h-auto md:h-full object-cover md:object-top rounded-xl'
                    width={'100%'}
                    height="auto"
                    />
                
                </div>
                <div className='text-center mt-3 w-full'>
                    <h2 className='text-2xl font-semibold w-full'>Shronit Ladhani</h2>
                    <p className='text-[#787878] w-full text-base font-medium'>Angel Investor | 30 Under 30 |</p>
                    <p className='text-[#787878] text-base font-medium'>Triathlete | 2x TEDx Speaker</p>
                </div>
            </div>
            <div className='md:mx-14 h-full flex flex-col md:justify-between'>
                <div className='text-left pt-9 md:pt-4 pb-3 px-2 relative'>
                    <p className='font-normal text-lg italic leading-8 tracking-wide text-black'>Shronit Ladhani is a Maharashtra State Topper turned Angel Investor turned Social Entrepreneur and now Ironman Ultra-Triathlete, 2x TedX Speaker and Founder of CareerNinja | LearnTube. He has helped build the careers of 10,00,000+ youth across the world.</p>
                    <img src="https://assets.learntube.ai/files/About-us/Quote_3.svg?updatedAt=1685426930758" alt="about us quote" className='absolute top-0 -left-1 md:-left-9' width={'auto'} height={'auto'}/>
                    <img src="https://assets.learntube.ai/files/About-us/Quote_4.svg?updatedAt=1685426983824" alt="about us quote" className='absolute bottom-1.5 -right-1 md:bottom-0' width={'auto'} height={'auto'} />
                </div>
                <div className='mt-2 md:mt-[9%] md:-ml-6'>
                    <p className='text-lg md:text-xl font-medium'>With Investors Like:</p>
                    <div className='flex justify-start items-center md:gap-1 flex-wrap gap-2 my-3 md:my-2 pb-2'>
                        <div className='w-[28%] md:w-[12%]'>
                            <img src="https://assets.learntube.ai/files/AI_Syllabus_generator/Sequoia_Capital_-_png_0__1_.png?updatedAt=1685427874314" alt="ai syllabus generator company logo" className='w-full h-auto' width={"100%"} height={"auto"}/>
                        </div>
                        <div className='w-[36%] md:w-[18%]'>
                            <img src="https://assets.learntube.ai/files/About-us/logo_1.png?updatedAt=1685423014301" alt="ai syllabus generator company logo" className='w-full h-auto' width={"100%"} height={"auto"}/>
                        </div>
                        <div className='w-[28%] md:w-[17%]'>
                            <img src="https://assets.learntube.ai/files/About-us/Google_-_png_0.png?updatedAt=1685423063995" alt="ai syllabus generator company logo" className='w-full h-auto' width={"100%"} height={"auto"}/>
                        </div>
                        <div className='w-[35%] md:w-[18%]'>
                            <img src="https://assets.learntube.ai/files/About-us/AngelList_Venture_-_png_0.png?updatedAt=1685423104345" alt="ai syllabus generator company logo" className='w-full h-auto' width={"100%"} height={"auto"}/>
                        </div>
                        <div className='w-[35%] md:w-[18%]'>
                            <img src="https://assets.learntube.ai/files/About-us/Wellfound_-_png_0__1_.png?updatedAt=1685423349281" alt="ai syllabus generator company logo" className='w-full h-auto' width={"100%"} height={"auto"}/>
                        </div>
                        <div className='w-[24%] md:w-[12%]'>
                            <img src="https://assets.learntube.ai/files/About-us/Wellfound_-_png_1__1_.png?updatedAt=1685423469853" alt="ai syllabus generator company logo" className='w-full h-auto' width={"100%"} height={"auto"}/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className='bg-[#13B284] w-3/4 md:w-1/3 py-2 mt-6 md:mt-8 rounded-2xl flex justify-center mx-auto items-center cursor-pointer' onClick={()=>{
            navigate('/about-us')
        }}>
            <img src="https://assets.learntube.ai/files/About-us/Team_Moral_1.svg?updatedAt=1685427068324" alt="ai syllabus generator company logo" className='mr-2 w-[40px]' width={40} height={"auto"}/>
            <p className='text-white font-semibold text-base uppercase'>Know more about us</p>
        </div>
    </div>
  )
}

export default AboutUs