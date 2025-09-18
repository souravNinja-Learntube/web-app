import { Dialog } from "@headlessui/react";
import { set } from "lodash";
import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';


const HiringPartners = ({ companies }) => {
  const [slicedCompanies, setSlicedCompanies] = useState([]);
  const [modalEnabled , setModalEnabled] = useState({is_show : false , partners : []});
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
          slidesToShow: 5,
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

    for (let i = 0; i < companies?.length; i += 3) {
      subarrays.push(companies?.slice(i, i + 3));
    }

    setSlicedCompanies(subarrays);
  }, [companies]);

  console.log('razorpay' , companies)
  return (
    <div className="bg-[#C2F0FF] ">
      <Slider {...settings}>
        {slicedCompanies?.length > 0 &&
          slicedCompanies?.map((item, index) => (
            <div className="relative mt-4 mr-2 ml-2 flex flex-col items-center justify-center bg-[#C2F0FF]   font-light md:py-2">
              {item?.map((image)=>
              <LazyLoadImage
                src={image?.hiring_partner_logo?.url}
                alt=""
                effect="blur"
                className="w-16 md:w-36 mt-2 mb-2 rounded-lg"
                width={window.innerWidth > 758 ? '144px': '64px'}
                height={window.innerWidth > 758 ? '80px': '50px'}
                style={{ display: 'block', objectPosition: 'center', objectFit: 'cover' }}
                placeholderSrc={'/img/course-small.webp'}
                />
              // <img
              //   src={image?.hiring_partner_logo?.url}
              //   className=" w-16 md:w-36 mt-2 mb-2"
              // ></img>
              
              
              )}
            </div>
          ))}
           <div className='flex flex-col ml-2  jusitify-center my-auto items-center mt-8 md:mt-20 h-full' onClick={(e)=> setModalEnabled((prev)=> ({...prev , is_show: true , partners : companies}))}>
              <button className='bg-[#13B284] px-4 md:px-2 py-2 text-sm rounded-lg my-auto text-white'>View All 900+ Companies</button>
            </div>
            { window.innerWidth < 768 ?  
            <div></div> : <div className="w-10"></div>
            }
      </Slider>
      {
        modalEnabled?.is_show &&   <Dialog open={modalEnabled?.is_show} onClose={() => {
          setModalEnabled((prev)=> ({...prev , is_show : false}));
      }}
          as="div"
          style={{ zIndex: '9999999999' }}
          className="fixed inset-0 z-10 overflow-y-auto h-auto my-auto flex md:justify-start justify-center flex-col items-center">
          <Dialog.Overlay className="fixed inset-0 bg-black opacity-70 z-10" />
          <Dialog.Title />
          <Dialog.Description />
          <div className=' bg-white place-items-center z-10 max-h-[600px] my-auto mx-auto overflow-y-scroll grid grid-cols-4 gap-4 md:w-2/3 lg:w-1/3  w-5/6 rounded-xl   py-4 px-2  md:p-4  shadow-2xl'>
          {
            modalEnabled?.partners?.map((item)=><img src={item?.hiring_partner_logo?.url} className="w-20 h-auto" alt="hiring partner images"></img>)
          }
          
          </div>
      </Dialog>
      }
    </div>
  );
};

export default HiringPartners;
