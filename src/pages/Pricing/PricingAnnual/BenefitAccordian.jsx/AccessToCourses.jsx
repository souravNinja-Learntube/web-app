import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Slider from 'react-slick';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';

const AccessToCourses = ({courses}) => {
    const [slicedCourses, setSlicedCourses] = useState([]);
   
    const navigate = useNavigate();
    const settings = {
        dots: false,
        slidesToShow: 4.5,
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
              slidesToShow: 3,
              infinite: false,
              dots: false,
              arrows: false,
              swipeToSlide: true,
            },
          },
        ],
      };

      useEffect(() => {
        const subarrays = [];
    
        for (let i = 0; i < courses?.length; i += 2) {
          subarrays.push(courses?.slice(i, i + 2));
        }
    
        setSlicedCourses(subarrays);
      }, [courses]);

  return (
    <div className="bg-[#C2F0FF] w-full">
      <div className='w-full'>
        <Slider {...settings}>
          {slicedCourses?.length > 0 &&
            slicedCourses?.map((item, index) => (
              <div className="relative mt-4 mr-2 ml-2 flex flex-col items-center justify-center bg-[#C2F0FF]   font-light md:py-2">
                {item?.map((subItem)=>
                <img
                  src={subItem?.lesson_videoThumbnail}
                  className=" w-[100px] md:w-11/12 mt-2 mb-2 rounded-lg cursor-pointer"
                  width={100}
                  height={100}
                  alt="lesson thumbnail"

                  onClick={(e)=> navigate(`/${subItem?.course_slug}/${subItem?.skill_slug}`)}
                ></img>)}
              </div>
            ))}
        </Slider>
        
      </div>
      

     
    </div>
  )
}

export default AccessToCourses
