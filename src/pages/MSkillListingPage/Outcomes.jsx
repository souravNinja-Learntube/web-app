import Slider from 'react-slick';
const featuredInsettings = {
  dots: false,
  slidesToShow: 4,
  rows: 1,
  speed: 3000,
  autoplay: false,
  autoplaySpeed: 2000,
  easing: 'linear',
  cssEase: 'linear',
  infinite: true,
  arrows: false,
  responsive: [
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 4,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 3,
        infinite: true,
        dots: false,
        arrows: false,
        swipeToSlide: true,
      },
    },
  ],
};
const careerOutcomessettings = {
  dots: false,
  slidesToShow: 4,
  rows: 1,
  speed: 3000,
  autoplay: true,
  autoplaySpeed: 2000,
  easing: 'linear',
  cssEase: 'linear',
  infinite: true,
  arrows: false,
  responsive: [
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 4,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 3,
        infinite: true,
        dots: false,
        arrows: false,
        swipeToSlide: true,
      },
    },
  ],
};

export default function Outcomes({ companies, careerOutcomes, medianSalary }) {
  return (
    <>
      <h1 className="mt-[55px] mb-[30px]  text-lg font-bold md:text-2xl">
        Career Outcomes{' '}
      </h1>
      <div className="text-[#4D4D4D relative  flex w-full flex-col items-center bg-white">
        {careerOutcomes.length > 0 && (
          <div className="mb-2 w-full">
            <Slider {...careerOutcomessettings}>
              {careerOutcomes.map((item) => (
                <div className="mx-1">
                  <div
                    className="text-[background: #B1B1B1; ] m-2  rounded-t-full rounded-b-full
border-2 bg-[#FBFBFB] p-2  text-center text-[10px] md:text-base"
                  >
                    {item}
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        )}
        {companies.length > 0 && (
          <div className="w-full">
            <Slider {...featuredInsettings}>
              {companies.map((item) => (
                <div className="w-full h-[100px] md:h-[200px] flex items-center px-4">
                  <img
                    className="w-full h-full object-contain"
                    src={item?.company_image?.url}
                    width={'100%'}
                    height={100}
                    alt="company image url"
                  />
                </div>
              ))}
            </Slider>
          </div>
        )}
      </div>
      <button
        className=" mx-auto mt-1 cursor-auto rounded border-2 bg-[#1FBB9F] py-2 px-4
  font-semibold text-white shadow-md"
        onClick={() => {
          // setEndIdx(Math.min(endIdx + 4, data.length));
        }}
      >
        {medianSalary}
      </button>
      <span className="mx-auto mt-1  text-center text-[12px] font-medium text-[#8B8B8B]">
        Median Salary Package of 2024
      </span>
    </>
  );
}
