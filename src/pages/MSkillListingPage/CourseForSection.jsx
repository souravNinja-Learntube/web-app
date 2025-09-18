import React from 'react';
import Slider from 'react-slick';
const featuredInsettings = {
  dots: true,
  slidesToShow: 1,
  rows: 1,
  speed: 3000,
  autoplay: true,
  autoplaySpeed: 2000,
  easing: 'linear',
  cssEase: 'linear',
  infinite: true,
  arrows: false,
  // responsive: [
  //   {
  //     breakpoint: 768,
  //     settings: {
  //       slidesToShow: 4,
  //     },
  //   },
  //   {
  //     breakpoint: 480,
  //     settings: {
  //       slidesToShow: 3,
  //       infinite: true,
  //       dots: false,
  //       arrows: false,
  //       swipeToSlide: true,
  //     },
  //   },
  // ],
};
const imgUrls = [
  'https://assets.learntube.ai/files/skill_page/Group_5487.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1661948223579',
  'https://assets.learntube.ai/files/skill_page/Group_5489.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1661948846945',
  'https://assets.learntube.ai/files/skill_page/Group__1_.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1661948846947',
];
export default function CourseForSection({ data, industryFacts }) {
  return (
    <div className="">
      <h1 className="mt-[55px]  mb-[30px] text-lg font-bold md:text-2xl">
        Who is this Course Right for{' '}
      </h1>
      <div className="grid grid-cols-3 gap-2 px-4 md:gap-4">
        {data?.map((item) => (
          <div className="flex  font-semibold text-[#2B925A] ">
            <img
              className="h-6 w-6 rounded-full"
              width={20}
              height={20}
              src="https://assets.learntube.ai/files/skill_page/checkbox_2.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1656679998997"
              alt="icon"
              srcset=""
            />
            <span className="ml-1 text-[10px] md:text-base">{item}</span>
          </div>
        ))}
      </div>
      <h1 className="mt-[55px]  mb-[30px] text-lg font-bold md:text-2xl">
        Did You Know?
      </h1>

      <div className="text-[#4D4D4D relative  flex w-full flex-col items-center bg-white">
        {industryFacts?.length > 0 && (
          <div className="mb-2 w-full">
            <Slider {...featuredInsettings}>
              {industryFacts?.map((item,i) => (
                <div className="mx-1">
                  <div
                    className=" ] m-2  flex items-center gap-2 rounded
border-2  border-[#40BCA6]  p-4 text-center md:gap-4"
                  >
                    <img
                      // src="https://assets.learntube.ai/files/skill_page/Group_5487.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1661948223579"
                      src={ imgUrls[i%3]}
                      width={window.innerWidth > 758 ? '64px': '100%'}
                      height={window.innerWidth > 758 ? '64px': '100%'}
                      alt="graph"
                      srcset=""
                      className="md:h-16 md:w-16 "
                    />
                    <div className="text-xs  font-semibold md:text-base">
                      {item}
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        )}
      </div>
    </div>
  );
}
