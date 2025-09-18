import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Slider from 'react-slick';
import { faStar, faUserCircle } from '@fortawesome/free-solid-svg-icons';
import { ReactComponent as AirQuotes } from '../HomePage/assets/learnersLoveUsQuotes.svg';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
export default function Testimonial({ data }) {
  const settings = {
    dots: false,
    slidesToShow: 1,
    rows: 1,
    speed: 300,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    cssEase: 'linear',
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          adaptiveHeight: true,
        },
      },
      {
        breakpoint: 480,
        settings: {
          adaptiveHeight: true,
          slidesToShow: 1,
          infinite: true,
          dots: true,
          arrows: false,
          swipeToSlide: true,
        },
      },
    ],
  };

  return (
    <>
      <h1 className="mt-[55px] mb-[30px]  text-lg font-bold md:text-2xl">
        Testimonials{' '}
      </h1>
      <div className="relative   w-full rounded border-[1px] shadow-xl">
        <Slider {...settings}>
          {data.map((learner) => (
            <div>
              <div className=" mt-5 mb-4 flex h-full w-full flex-col items-center justify-between rounded px-2">
                {learner.profile_image ? (
                  <img
                    className={`absolute top-1 h-20 w-20 rounded-full p-1  `}
                    width={80}
                    height={80}
                    src={learner.profile_image}
                    alt="profile"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faUserCircle}
                    size={'lg'}
                    className={'absolute top-1 h-20 w-20 rounded-full p-1'}
                  />
                )}
                <div className="mt-12 flex w-full flex-col items-center justify-evenly rounded  bg-white p-2 pt-12 md:mt-0  md:h-80">
                  <div className="flex flex-col items-center justify-center">
                    <h2 className="z-20 text-center text-xl font-bold">
                      {learner.name}
                    </h2>
                    <p className="text-[#9A9A9A]">
                      Successfully completed {learner.complete_skills} Skills
                    </p>
                    <div>
                      <FontAwesomeIcon
                        icon={faStar}
                        className="mx-0.5 text-amber-500"
                      />
                      <FontAwesomeIcon
                        icon={faStar}
                        className="mx-0.5 text-amber-500"
                      />
                      <FontAwesomeIcon
                        icon={faStar}
                        className="mx-0.5 text-amber-500"
                      />
                      <FontAwesomeIcon
                        icon={faStar}
                        className="mx-0.5 text-amber-500"
                      />
                      <FontAwesomeIcon
                        icon={faStar}
                        className="mx-0.5 text-amber-500"
                      />
                    </div>
                  </div>
                  <p className="z-20 mt-2 px-3 text-sm text-center">
                    {learner.skill_testimonial}
                  </p>
                  <div className="absolute top-11 left-4 z-10 opacity-80">
                    <AirQuotes />
                  </div>
                  <div className="absolute bottom-0 right-4 z-10 rotate-180 opacity-80">
                    <AirQuotes />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </>
  );
}
