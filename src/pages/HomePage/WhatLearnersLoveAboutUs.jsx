import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Slider from 'react-slick';
import { OUR_LEARNERS_SECTION } from '../../common/constants';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { ReactComponent as AirQuotes } from './assets/learnersLoveUsQuotes.svg'

export default function WhatLearnersLoveAboutUs() {

    const settings = {
        dots: false,
        slidesToShow: 2,
        rows: 1,
        speed: 300,
        infinite: true,
        autoplay: true,
        autoplaySpeed: 3000,
        cssEase: "linear",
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
        <div className='w-full'>
            <Slider {...settings}>
                {OUR_LEARNERS_SECTION.map(learner => (
                    <div>
                        <div className='flex flex-col justify-between items-center w-full px-2 rounded mt-5 mb-4 relative h-full'>
                            <div className='w-[85px] h-[85px] absolute'>
                                <img src={learner.studentImage} alt="learner student image" className={`w-full h-full object-top rounded-full  -top-1`} width={85} height={85} style={{ backgroundColor: learner.bgColor }} />
                            </div>
                            <div className='w-full bg-white rounded p-2 pt-12 mt-12 flex flex-col justify-evenly items-center md:h-80 shadow-2xl' 
                            >
                                <div className='flex flex-col justify-center items-center'>
                                    <h2 className='text-center font-bold text-xl z-20'>{learner.studentName}</h2>
                                    <small className='flex justify-center items-center text-sm font-semibold text-gray-400'><p className='mr-3'>{learner.label}</p> <img src={learner.companyLogo} alt="learner company logo" className='w-16 h-10 scale-125 ml-3' width={64} height={40}/></small>
                                    <div>
                                        <FontAwesomeIcon icon={faStar} className="text-amber-500 mx-0.5" />
                                        <FontAwesomeIcon icon={faStar} className="text-amber-500 mx-0.5" />
                                        <FontAwesomeIcon icon={faStar} className="text-amber-500 mx-0.5" />
                                        <FontAwesomeIcon icon={faStar} className="text-amber-500 mx-0.5" />
                                        <FontAwesomeIcon icon={faStar} className="text-amber-500 mx-0.5" />
                                    </div>
                                </div>
                                <p className='mt-5 md:mt-3 text-sm px-3 z-20 pb-1'>{learner.desc}</p>
                                <div className='absolute top-11 left-4 z-10 opacity-80'>
                                    <AirQuotes />
                                </div>
                                <div className='absolute bottom-0 right-4 z-10 opacity-80 rotate-180'>
                                    <AirQuotes />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </Slider>
        </div>
    )
}