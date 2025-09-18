import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Dialog } from '@headlessui/react';
import { IKImage } from 'imagekitio-react';
import React, { useState } from 'react'
import Slider from 'react-slick'
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';


const settings = {
  dots: false,
  slidesToShow: 3,
  rows: 1,
  speed: 1000,
  autoplay: true,
  autoplaySpeed: 3000,
  easing: 'linear',
  cssEase: "linear",
  infinite: true,
  arrows: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1.5,
          infinite: false,
          dots: false,
          arrows: false,
          swipeToSlide: true,
        },
      },
    ]}
const AchievementSection = ({achievements}) => {
    
  

        const [modalEnabled , setModalEnabled] = useState({is_show : false , achievement:{achievement_title: "",achievement_description:"" , achievement_image: "" ,name : "" , user_role: 2 , profile_image: "" , linkedin_url:"" , enrolled_skill:[]}});


        function getMappedRole(user_role){
          if(user_role === 1)
          return 'LearnTube Max';
          else if(user_role === 2)
          return 'LearnTube Pro';
          else if(user_role === 3)
          return 'LearnTube Pro+';
          else if(user_role === 4)
          return 'LearnTube X';
          else if(user_role === 6)
          return 'LearnTube Max';
          else if(user_role === 7)
          return 'LearnTubeX'
        }
        
  return (
    <div className='w-full md:w-7/12'>
    <h1 className="mt-10 w-full bg-[#C2F0FF] py-2 text-center text-[20px] md:text-[32px] font-semibold text-[#086788]">
        Join Our Achievers
      </h1>
      <div className='flex flex-col justify-center mt-10'>
        <h2 className='self-center text-[18px] md:text-[24px]  text-pricing_blue font-medium'>Success Stories from LearnTube</h2>
      </div>
      <div className=" w-full mt-2">
        <Slider {...settings}>
        {achievements?.length > 0 &&
            achievements?.map((item, index) => (
            <div className="relative mt-2 ml-2 md:ml-0  flex h-full flex-col items-center justify-center font-light cursor-pointer md:py-2" onClick={(e)=> setModalEnabled((prev)=> ({...prev , is_show : true , achievement : item}))}>
              <div className='flex flex-col justify-center items-center md:px-0 md:py-0 '>
                <img src={item?.achievement_image?.url} alt="user achievement url" className='w-[97%] md:h-80' width={'97%'} height={'320px'} loading='lazy'></img>
                <div className='flex flex-col justify-start w-[97%] absolute bottom-5 px-4 items-start'>
                    <div className='font-bold text-[24px] md:text-[24px] text-white leading-tight md:leading-7'>{item?.achievement_title}</div>
                    <div className='text-[16px] md:text-[16px] text-[#C2F0FF] mt-1 font-medium leading-tight md:leading-7'>Learn More<FontAwesomeIcon icon={faArrowRight} className='ml-1'/></div>
                </div>
                </div>
            </div>
            ))}
        </Slider>
    </div>
    {
        modalEnabled?.is_show &&   <Dialog open={modalEnabled?.is_show} onClose={() => {
          setModalEnabled((prev)=> ({...prev , is_show : false}));
      }}
          as="div"
          style={{ zIndex: '9999999999' }}
          className="fixed inset-0 z-10  flex md:justify-start md:my-4 -mt-10 justify-center flex-col items-center">
          <Dialog.Overlay className="fixed inset-0 bg-black opacity-70 z-10" />
          <Dialog.Title />
          <Dialog.Description />
          <div className='relative bg-white  overflow-y-hidden h-4/5 md:h-auto  z-10 md:w-2/3 lg:w-1/3  w-11/12 rounded-xl flex flex-col justify-center  items-center  shadow-2xl pb-4'>
            <div className='relative w-full'>
              <div className='relative '>
                <img className='w-full h-[300px] object-cover rounded-t-lg' alt="user achivement url" width={"100%"} height={300} src={modalEnabled?.achievement?.achievement_image?.url}></img>
                <div class="absolute inset-0 bg-black bg-opacity-50"></div>
              </div>
                <div className='flex flex-row justify-center items-start absolute bottom-3 px-4'>
                    <div className='relative cursor-pointer ' onClick={(e)=> { 
                      if(modalEnabled?.achievement?.linkedin_url!=="")
                    window.open(modalEnabled?.achievement?.linkedin_url,'_blank')}}>
                        <img src={modalEnabled?.achievement?.profile_image} alt="user profile image" className='rounded-full w-[45px] h-[43px]' width={45} height={43}></img>
                        {/* <img src='https://assets.learntube.ai/files/Content_player/linkedinIcon.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1657788903033' className="h-5 w-5 absolute right-0 bottom-0 text-black"></img> */}
                        {modalEnabled?.achievement?.linkedin_url!=="" && <img
                            urlEndpoint="https://assets.learntube.ai/files/"
                            src={`https://assets.learntube.ai/files/Content_player/LinkdIn.png?updatedAt=1681563676400`}
                            className="h-5 w-5 absolute right-0 bottom-0 md:-bottom-1 text-black"
                            transformation={[
                                {
                                height: "60",
                                width: "60",
                                },
                            ]}
                            />}

                    </div>
                    <div className='flex flex-col justify-center items-start text-white ml-2'>
                        <div className='text-[18px] font-medium'>{modalEnabled?.achievement?.name}</div>
                        <div className='flex flex-row justify-start items-center text-xs '>
                          { <img
                              urlEndpoint="https://assets.learntube.ai/files/"
                              src={`https://assets.learntube.ai/files/skill_page/pro.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1660918183860`}
                              className="h-4 w-4 mr-2 rounded-full"
                              transformation={[
                                  {
                                  height: "60",
                                  width: "60",
                                  },
                              ]}
                              />}
                            <div className='font-light text-[14px] '>{getMappedRole(modalEnabled?.achievement?.user_role)} User</div>
                        </div>

                    </div>

                </div>
            </div>
            <div className='mt-2 px-4 overflow-y-scroll'>
                <div className='text-[24px] leading-tight md:text-2xl font-bold inline-block text-ellipsis overflow-hidden'>{modalEnabled?.achievement?.achievement_title}</div>
                <div className='font-normal text-[14px] md:text-base mt-2'>{modalEnabled?.achievement?.achievement_description}</div>
                  {modalEnabled?.achievement?.['enrolled_skills']?.length > 0 && <><div className='text-[14px] md:text-lg font-medium mt-4'>Enrolled Skills</div>
                  <div className='flex flex-wrap gap-2 mt-2 h-auto'>
                      {
                          modalEnabled?.achievement?.['enrolled_skills']?.map((subItem,index)=> <div className={`px-2 h-8 md:h-10 py-2 text-[11px] md:text-sm font-medium rounded-lg mr-1 ${index % 3 == 0 ? 'bg-[#B0AEFF] text-[#40258D]' : index % 2 == 0 ? 'bg-[#FFF7AE] text-[#7F8D25]' : index%5 ===0 ?'bg-[#AEFFD2] text-[#258D54]' : 'bg-[#AEDDFF] text-[#255B8D]'}`}>{subItem?.['skill-name']}</div>)
                      }
                  </div>
                </>
}
            </div>
            </div>
      </Dialog>
      }
    </div>
  )
}

export default AchievementSection
