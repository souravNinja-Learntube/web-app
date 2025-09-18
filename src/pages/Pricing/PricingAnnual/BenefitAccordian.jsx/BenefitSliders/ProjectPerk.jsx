import { Dialog } from '@headlessui/react';
import React, { useState } from 'react'
import Slider from 'react-slick';
import { projects } from '../../Data';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDownload } from '@fortawesome/free-solid-svg-icons';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';

const ProjectPerk = () => {

    const [modalEnabled , setModalEnabled] = useState({is_show : false , project: {project_thumbnail : "" ,title: "" ,description : "" , }});
    const settings = {
        dots: false,
        slidesToShow: 3.8,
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
              slidesToShow: 2,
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
        {projects?.length > 0 &&
            projects?.map((item, index) => (
            <div className="relative mt-4 flex flex-col mr-2 ml-2 bg-[#C2F0FF] justify-center items-center   font-light md:py-2">
                <div className='w-full bg-[#C2F0FF] rounded-lg flex flex-col justify-center items-center py-1 px-1'>
                  <div className='w-full md:w-full flex flex-col  rounded-lg items-center relative h-[320px] md:h-[350px] bg-white'>
                  <LazyLoadImage
                    src={item?.['project_thumbnail']}
                    alt=""
                    effect="blur"
                    className="w-full rounded-t-lg"

                    height={window.innerWidth > 758 ? '130px': '100px'}
                    width={'100%'}
                    style={{ display: 'block', objectPosition: 'center', objectFit: 'cover' }}
                    placeholderSrc={'/img/webinar-small.webp'}
                    />
                <div className='w-full px-1'>
                <div className='text-xs mt-2 font-bold inline-block  text-ellipsis overflow-hidden'>{item?.title}</div>
                 <div className='h-20 md:h-24 mt-1 w-full overflow-y-scroll  text-xs font-medium ' dangerouslySetInnerHTML={{ '__html': item?.description }}/>
                 </div>
                 <div className='absolute bottom-1 md:bottom-2 w-11/12 '>
                <button className='bg-[#13B284] w-full rounded-lg text-white py-2 text-md mt-2' onClick={(e)=> setModalEnabled((prev)=> ({...prev,is_show : true,project : item }))}>View Project</button>
                </div>
                </div>
                </div>
            </div>
          ))}
      </Slider>
      {
        modalEnabled?.is_show &&   <Dialog open={modalEnabled?.is_show} onClose={() => {
          setModalEnabled((prev)=> ({...prev , is_show : false}));
      }}
          as="div"
          style={{ zIndex: '9999999999' }}
          className="fixed inset-0 z-10 overflow-y-auto flex md:justify-start md:mt-20 -mt-10 justify-center flex-col items-center">
          <Dialog.Overlay className="fixed inset-0 bg-black opacity-70 z-10" />
          <Dialog.Title />
          <Dialog.Description />
          <div className='relative bg-white z-10 md:w-2/3 overflow-y-auto lg:w-1/3 h-4/5 md:h-4/5 w-5/6 rounded-xl flex flex-col justify-start  items-center py-4  md:p-4  shadow-2xl'>
          <div className='w-full flex flex-col justify-center items-center rounded-lg px-2 '>
                <div className='text-xl mt-2 font-bold inline-block text-ellipsis text-center overflow-hidden'>{modalEnabled?.project?.title}</div>
                <img src={modalEnabled?.project?.['project_thumbnail']} className='w-full mt-2  rounded-lg' alt="project thumbnail"></img>
                <div className='flex flex-row self-start justify-center items-center rounded-xl my-4 px-2 py-2 bg-[#D4F4FF]'>
                  <img src={modalEnabled?.project?.domain_icon} className='w-6 mr-1' alt="domain icon"></img>
                  <div className='text-sm ml-1'>{modalEnabled?.project?.domain}</div>
                </div>
                <div className='w-full flex flex-col'>
                  <div className='text-md font-medium text-pricing_blue self-start '>About this Project</div>
                  <div className='w-full mt-1 border-[1px]'/>
                 <div className='h-auto mt-2 w-full overflow-y-scroll text-xs md:text-sm text-start font-medium ' dangerouslySetInnerHTML={{ '__html': modalEnabled?.project?.description }}/>
                 </div>
                 <div className='w-full flex flex-col mt-2'>
                    <div className='text-md mt-4 font-medium text-pricing_blue self-start '>Skills Showcase</div>
                    <div className='w-full mt-1 border-[1px]'/>
                    <div className='w-full mt-2'>
                      {
                        modalEnabled?.project?.['skills_showcase']?.map((item)=> <div className='text-xs text-start md:text-sm font-medium'>{item}</div>)
                      }
                    </div>
                 </div>
                 <div className='w-full flex flex-col mt-2'>
                    <div className='text-md mt-4 font-medium text-pricing_blue self-start '>Tools Used</div>
                    <div className='w-full mt-1 border-[1px]'/>
                    <div className='w-full mt-4 flex flex-wrap justify-start items-center'>
                      {
                        modalEnabled?.project?.['tools_showcase']?.map((item)=> <img className='w-20 my-1 mx-1 md:mx-2 md:my-2 md:w-24' src={item} alt="project toolcase images"/>)
                      }
                    </div>
                 </div>
                 <div className='w-full flex flex-col mt-2'>
                    <div className='text-md mt-4 font-medium text-pricing_blue self-start '>Companies Who Loved This Project</div>
                    <div className='w-full mt-1 border-[1px]'/>
                    <div className='w-full mt-4 flex flex-wrap justify-start items-center'>
                      {
                        modalEnabled?.project?.['companies_showcase']?.map((item)=> <img className='w-20 my-1 mx-1 md:mx-2 md:my-2 md:w-24 ' alt="project company showcase images" src={item}/>)
                      }
                    </div>
                 </div>
                </div>
                <div className='flex flex-row justify-center items-center self-end my-6 font-bold mr-2'>
                  <FontAwesomeIcon icon={faDownload} size="sm" className='bg-[#4ABC96] rounded-full px-2 py-2 text-white mr-1'/>
                  <div className='text-sm md:text-md text-pricing_blue ml-1 cursor-pointer' onClick={(e)=>window.open(modalEnabled?.project?.['download_link'],'_blank')}>Download Project</div>
                </div>
            </div>
      </Dialog>
      }
    </div>
  )
}

export default ProjectPerk
