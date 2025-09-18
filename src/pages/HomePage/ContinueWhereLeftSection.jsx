import { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import Spinner from "../../components/Spinner";
import Slider from 'react-slick';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import { Mixpanel } from '../../config/Mixpanel';
import Constants from '../../common/constants';
import sliderCSS from './slider.css'
import CardSharePopup from './CardSharepopup';
import Progressbar from '../../components/Progressbar';
import './index.css'

export default function ContinueWhereLeftSection() {
    const sliderRef = useRef()
    const [slideIndex, setSlideIndex] = useState(0)
    const [updateCount, setUpdateCount] = useState(0)
    const userEnrolledSkills = useSelector((store) => store?.courses?.enrolledSkills)

    const settings = {
        dots: false,
        slidesToShow: 4,
        rows: 1,
        speed: 300,
        infinite: true,
        autoplay: true,
        autoplaySpeed: 3000,
        cssEase: "linear",
        afterChange: () => setUpdateCount(updateCount + 1),
        beforeChange: (current, next) => setSlideIndex(next),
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
                    infinite: true,
                    dots: false,
                    arrows: false,
                    swipeToSlide: true,
                },
            },
        ],
    };

    const dispatch = useDispatch();
    const user_id = useSelector(store => store?.profileDetails?.id);
    const email = useSelector(store => store?.profileDetails?.email)
    const navigate = useNavigate()

    const [enrolledSkill, setEnrolledSkill] = useState(null);

    useEffect(() => {
        
        setEnrolledSkill(userEnrolledSkills);
        
    }, [])

    return (
        <>
            {
                enrolledSkill?.length > 4 ?
                    (
                        <>
                            <h1 className="font-bold text-lg md:text-2xl ml-3 md:ml-5 mt-9 md:mt-16">Continue Where You Left Off</h1>
                            <div className="my-1 md:my-1 md:mx-2 arrow-scroll ">
                                {
                                    enrolledSkill ?
                                        <>
                                            <Slider ref={sliderRef} {...settings}>
                                                {
                                                    enrolledSkill && enrolledSkill
                                                        .map((skill, idx) => (
                                                            <div key={idx}>
                                                                {/* <div>
                                                                    <div className="flex flex-col px-2 w-full h-40 md:h-80 m-3 md:my-1 md:mx-1 rounded-lg shadow-lg bg-white cursor-pointer hover:border-2 md:hover:border-teal-600 md:hover:shadow-md">
                                                                        {skill["skill_thumbnail"] ?
                                                                            <img className="h-20 md:h-48 w-full mt-1 rounded" src={skill["skill_thumbnail"]} alt="Skill Img" />
                                                                            :
                                                                            <img className="h-20 md:h-48 rounded-t-lg" src="img/learn-illustration.jpg" alt="" />
                                                                        }
                                                                        <div className='flex w-full justify-between items-center md:mt-4'>
                                                                            <h5 className={`text-black text-center font-semibold my-1 text-supertiny ${skill["skill-name"].split('').length < 40 ? 'md:text-[16px]' : 'md:text-sm'} h-8 md:h-auto overflow-hidden`}>{skill["skill-name"]}</h5>
                                                                            <small className="w-10 h-10 font-bold hidden md:block">
                                                                                <CircularProgressbar value={skill.progress} text={`${skill.progress}%`} strokeWidth={9} styles={buildStyles({
                                                                                    textSize: '30px',
                                                                                    pathTransitionDuration: 0.5,
                                                                                    // Colors
                                                                                    pathColor: `#68DF5B`,
                                                                                    textColor: '#000',
                                                                                    trailColor: 'rgb(212, 212, 212)',
                                                                                })} />
                                                                            </small>
                                                                        </div>
                                                                        <button type="button" className="self-baseline mt-auto mb-2 w-full inline-block p-2 md:px-3 md:py-2.5 bg-orange-400 text-white font-medium text-xs md:text-sm leading-tight uppercase rounded shadow-md md:hover:text-black md:hover:bg-yellow-400 md:hover:shadow-lg md:focus:shadow-lg md:focus:outline-none md:focus:ring-0 md:active:bg-orange-800 md:active:shadow-lg transition duration-150 ease-in-out">Continue</button>
                                                                    </div>
                                                                </div> */}
                                                                <div key={idx} className="mx-3 rounded py-1 px-0.5" onClick={(e) => {
                                                                    Mixpanel.track(Constants.Mixpanel.CONTINUE_LEFT_OFF_CLICK, {
                                                                        distinct_id: email
                                                                    });
                                                                    navigate(`/${skill["course_slug"]}/${skill.skill_slug}/${skill.lastLesson?.mskill_slug}/${skill.lastLesson?.lesson_id}`)
                                                                }}>
                                                                    <div className="bg-white shadow relative flex flex-col justify-between items-center px-1 w-full h-full md:h-[21rem] rounded basedonYoursearch-box-shadow">
                                                                        {skill["skill_thumbnail"] ?
                                                                            <img className="h-32 md:h-40 w-full mt-1 rounded" src={skill["skill_thumbnail"]} alt="Skill Img" width={'100%'}
                                                                            height={window.innerWidth > 758 ? '160px': '128px'} />
                                                                            :
                                                                            <img className="h-32 md:h-40 rounded-t-lg" src="https://assets.learntube.ai/files/Optimized_premium_folder/learn-illustration.webp?updatedAt=1689922083888" alt="learn illustration placeholder"  width={'100%'}
                                                                            height={window.innerWidth > 758 ? '160px': '128px'} />
                                                                        }
                                                                        <h5 className={`text-black text-center md:my-4 font-semibold mt-1 text-xs h-8 md:h-auto overflow-hidden ${skill["skill-name"].split('').length < 40 ? 'md:text-base' : 'md:text-sm'}`}>{skill["skill-name"]}</h5>
                                                                        <div className='mb-2 w-full px-2'>
                                                                            <small className='text-supertiny text-gray-500 font-semibold'>{skill?.progress}% Completed</small>
                                                                            <Progressbar progress={skill?.progress} progressColor={'#35D4A5'} />
                                                                        </div>
                                                                        <button type="button" className="self-baseline mt-auto my-2 w-full inline-block p-2 md:px-3 md:py-2.5 bg-orange-400 text-white font-medium text-xs md:text-sm leading-tight uppercase rounded shadow-md md:hover:text-black md:hover:bg-yellow-400 md:hover:shadow-lg md:focus:shadow-lg md:focus:outline-none md:focus:ring-0 md:active:bg-orange-800 md:active:shadow-lg transition duration-150 ease-in-out">Continue</button>

                                                                        <CardSharePopup customUrl={`/${skill["course_slug"]}/${skill.skill_slug}/${skill.lastLesson?.mskill_slug}/${skill.lastLesson?.lesson_id}`} />
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        ))
                                                }
                                            </Slider>
                                            {/* {enrolledSkill?.length > 4 && <input
                                            className={sliderCSS.input}
                                            type="range"
                                            min={0}
                                            max={enrolledSkill?.length}
                                            value={slideIndex}
                                            onChange={e => sliderRef.current.slickGoTo(e.target.value)}
                                        />} */}
                                            {/* {relatedSkills?.length > 4 && <div className="bg-gray-600 h-[7px] rounded-full absolute bottom-[4.5px]" style={{ width: `${(slideIndex * 100 / 15)}%` }}></div>} */}
                                        </>
                                        :
                                        <div className='flex justify-center'>
                                            <Spinner />
                                        </div>
                                }
                            </div>
                        </>
                    ) : null
            }
        </>
    );
}
