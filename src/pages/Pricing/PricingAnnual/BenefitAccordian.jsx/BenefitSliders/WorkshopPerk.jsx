import { Dialog } from '@headlessui/react';
import React, { useState } from 'react'
import ReactPlayer from 'react-player';
import Slider from 'react-slick';
import { webinars } from '../../Data';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
const WorkshopPerk = () => {
  const [modalEnabled , setModalEnabled] = useState({is_show : false , webinar: {webinar_image : "" ,webinar_title: "" ,webinar_description : "" , }});
  const settings = {
    dots: false,
    slidesToShow: 3.5,
    rows: 1,
    speed: 300,
    cssEase: "linear",
    infinite: false,
    dots: false,
    arrows: false,
    swipeToSlide: true,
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
    ],
  };


  return (
      <div className='bg-[#C2F0FF]'>
        <Slider {...settings}>
          {webinars?.length > 0 &&
              webinars?.map((item, index) => (
              <div className="relative  mt-4 flex flex-col mr-2 ml-2 bg-[#C2F0FF] justify-center items-center   font-light md:py-2">
                  <div className='w-full  bg-[#C2F0FF] flex flex-col justify-center items-center py-1 px-1 '>
                    <div className='w-full relative h-[400px] md:h-[350px] flex flex-col justify-start items-center bg-white'>
                    <LazyLoadImage
                        src={item?.webinar_cover_image}
                        alt=""
                        effect="blur"
                        className="w-full"
                        height={window.innerWidth > 758 ? '140px': '135px'}
                        width={'100%'}
                        style={{ display: 'block', objectPosition: 'center', objectFit: 'cover' }}
                        placeholderSrc={'/img/webinar-small.webp'}
                        />
                  {/* <img src={item?.webinar_cover_image} className='w-full rounded-t-lg'></img> */}
                  <div className='px-1'>
                    <div className='text-xs mt-2 font-bold inline-block text-ellipsis overflow-hidden'>{item?.webinar_title}</div>
                      <div className='h-40 md:h-24 w-full overflow-y-scroll text-xs font-medium ' dangerouslySetInnerHTML={{ '__html': item?.webinar_description }}/>
                    </div>
                  <div className='absolute bottom-1 w-11/12 '>
                    <button className='bg-[#13B284] w-full  rounded-lg text-white py-2 text-md mt-2' onClick={(e)=> setModalEnabled((prev)=> ({...prev,is_show : true,webinar : item }))}>View Clip</button>
                    </div>
                  </div>
                  </div>
              </div>
            ))}
            {
        modalEnabled?.is_show &&   <Dialog open={modalEnabled?.is_show} onClose={() => {
          setModalEnabled((prev)=> ({...prev , is_show : false}));
      }}
          as="div"
          style={{ zIndex: '9999999999' }}
          className="fixed inset-0 z-10   flex  flex-col justify-center  items-center md:justify-start ">
          <Dialog.Overlay className="fixed inset-0 bg-black opacity-70 z-10" />
          <Dialog.Title />
          <Dialog.Description />
          <div className='relative top-[20%] flex flex-col justify-center items-center mx-auto  bg-white z-10 md:w-2/3 lg:w-1/3 w-11/12 rounded-xl  py-2 px-2   md:p-4  shadow-2xl'>
          <ReactPlayer
            url={modalEnabled?.webinar?.webinar_link}
            config={{
              file: {
                attributes: {
                  preload: 'auto',
                },
              },
              youtube: {
                playerVars: { modestbranding: 1, rel: 0 },
              },
            }}
            width={"100%"}
            height={
              window.innerWidth > 768
                ? window.innerWidth * (9 / 16) * (5 / 12)
                : window.innerWidth * (9 / 16)
            }
            controls={true}
            playing={false}
            onPlay={(e) => {
              // Mixpanel.track(Constants.Mixpanel.VIDEO_PLAYER_PLAY, {
              //     distinct_id: email
              // });
            }}
            onPause={(e) => {
              // Mixpanel.track(Constants.Mixpanel.VIDEO_PLAYER_PAUSE, {
              //     distinct_id: email
              // });
            }}
            //onError={(e)=> {console.log('videoPlayer' , e); dispatch(markVideoUnplayable(lessonId))}}
          />
            </div>
      </Dialog>
      }
        </Slider>
      </div>
  )
}

export default WorkshopPerk
