import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { getAllSkills } from "../../redux/actions/skills";
import { Link, useNavigate } from 'react-router-dom';
import Spinner from "../../components/Spinner";
import Slider from 'react-slick';
import { Mixpanel } from '../../config/Mixpanel';
import Constants from '../../common/constants';
import sliderCSS from './slider.css'
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import CardSharePopup from './CardSharepopup';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import './index.css'

const BecauseYouEnrolledSection = () => {
    const sliderRef = useRef()
    const [slideIndex, setSlideIndex] = useState(0)
    const [updateCount, setUpdateCount] = useState(0)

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
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 2,
                    infinite: true,
                    dots: false,
                    arrows: false,
                    swipeToSlide: true,
                }
            }
        ]
    };
    const dispatch = useDispatch();
    const user_id = useSelector(store => store?.profileDetails?.id);
    const email = useSelector(store => store?.profileDetails?.email)
    const userEnrolledSkills = useSelector((store) => store?.courses?.enrolledSkills)

    const [enrolledSkill, setEnrolledSkill] = useState(null);
    const [relatedSkills, setRelatedSkills] = useState(null);
    const navigate = useNavigate()

    useEffect(() => {
        
        setEnrolledSkill(userEnrolledSkills?.[Math.floor(Math.random() * (userEnrolledSkills?.length - 1))]);
        
    }, [])

    useEffect(() => {
        if (enrolledSkill) {
            dispatch(getAllSkills(enrolledSkill?.["course_slug"], (res) => {
                setRelatedSkills(res.filter(skill => skill["skill_slug"] !== enrolledSkill["skill_slug"]));
            }))
        }
    }, [enrolledSkill])
    
  useEffect(()=>{
    const newObj = relatedSkills?.map((item) => ({
        ...item,
        enrolled_count: item?.["enrolled_count"] < 1000 
          ? Number(item?.enrolled_user_prefix?.toString() + item?.["enrolled_count"])
          : item?.["enrolled_count"]
      }));


      if (JSON.stringify(newObj) !== JSON.stringify(relatedSkills)) {
        setRelatedSkills(newObj);
      }

  },[relatedSkills])

  console.log("thursday", relatedSkills);

    return (
        <>
            {
                enrolledSkill && relatedSkills?.length > 4 &&
                (
                    <>
                        <h1 className="font-bold text-lg md:text-2xl ml-3 mt-9 md:mt-16">Because You Enrolled In <span className="italic text-teal-500">"{enrolledSkill?.["skill-name"]}"</span></h1>
                        <div className="my-1 md:my-3 w-full relative arrow-scroll">
                            {
                                relatedSkills ?
                                    <>
                                        <Slider ref={sliderRef} {...settings}>
                                            {
                                                relatedSkills && relatedSkills
                                                    .map((skill, idx) => (
                                                        <div key={idx}>

                                                            {/* <div>
                                                                    <div className="flex flex-col px-2 w-sm h-40 md:h-80 m-3 md:my-1 md:mx-3 rounded-lg shadow-lg bg-white cursor-pointer hover:border-2 md:hover:border-teal-600 md:hover:shadow-md">
                                                                        {skill["skill_thumbnail"] ?
                                                                            <img className="h-20 md:h-48 w-full mt-1 rounded" src={skill["skill_thumbnail"]} alt="Skill Img" />
                                                                            :
                                                                            <img className="h-20 md:h-48 rounded-t-lg" src="img/learn-illustration.jpg" alt="" />
                                                                        }
                                                                        <h5 className={`text-black text-center font-semibold mt-1 text-supertiny h-8 md:h-auto overflow-hidden ${skill["skill-name"].split('').length < 40 ? 'md:text-lg' : 'md:text-sm'}`}>{skill["skill-name"]}</h5>
                                                                        <button type="button" className="self-baseline mt-auto mb-2 w-full inline-block p-2 md:px-3 md:py-2.5 bg-orange-400 text-white font-medium text-xs md:text-sm leading-tight uppercase rounded shadow-md md:hover:text-black md:hover:bg-yellow-400 md:hover:shadow-lg md:focus:shadow-lg md:focus:outline-none md:focus:ring-0 md:active:bg-orange-800 md:active:shadow-lg transition duration-150 ease-in-out">Join Now</button>
                                                                    </div>
                                                                </div> */}
                                                            <div key={idx} className="mx-3 rounded py-1" onClick={(e) => {
                                                                Mixpanel.track(Constants.Mixpanel.BECAUSE_ENROLLED_CLICK, {
                                                                    distinct_id: email
                                                                });
                                                                navigate(`/${enrolledSkill["course_slug"]}/${skill?.skill_slug}`)
                                                            }}>
                                                                <div className="bg-white shadow relative flex flex-col justify-between items-center px-1 w-full h-[210px] md:h-[340px] 2xl:h-[400px] rounded basedonYoursearch-box-shadow" >
                                                                    {skill["skill_thumbnail"] ?
                                                                     <LazyLoadImage
                                                                        src={skill["skill_thumbnail"]}
                                                                        alt=""
                                                                        effect="blur"
                                                                        className="w-full rounded"
                                                                        width={'100%'}
                                                                        height={window.innerWidth > 1536 ? '260px' : window.innerWidth > 758  ? '200px': '100px'}
                                                                        style={{ display: 'block', objectPosition: 'center', objectFit: 'cover' }}
                                                                        placeholderSrc={'/img/skill-small.webp'}
                                                                     />
                                                                        // <img className="h-32 md:h-40 w-full mt-1 rounded" src={skill["skill_thumbnail"]} alt="Skill Img" />
                                                                        :
                                                                        <img className="w-full rounded-t-lg" src="https://assets.learntube.ai/files/Optimized_premium_folder/learn-illustration.webp?updatedAt=1689922083888" alt="learn illustration placeholder" width={'100%'}
                                                                        height={window.innerWidth > 1536 ? '260px' : window.innerWidth > 758  ? '200px': '100px'}/>
                                                                    }
                                                                    <h5 className={`text-black text-center font-semibold mt-7 md:mt-1 md:my-4 text-xs h-8 md:h-auto overflow-hidden ${skill["skill-name"].split('').length < 40 ? 'md:text-lg' : 'md:text-sm'}`}>{skill["skill-name"]}</h5>
                                                                    <button type="button" className="self-baseline mt-auto mb-2 w-full inline-block p-2 md:px-3 md:py-2.5 bg-orange-400 text-white font-medium text-xs md:text-sm leading-tight uppercase rounded shadow-md md:hover:text-black md:hover:bg-yellow-400 md:hover:shadow-lg md:focus:shadow-lg md:focus:outline-none md:focus:ring-0 md:active:bg-orange-800 md:active:shadow-lg transition duration-150 ease-in-out">Explore</button>
                                                                    <div className="flex flex-col justify-between items-center -left-1 top-[4.5rem] md:top-[140px] absolute">
                                                                        <small className="w-8 h-8 font-bold mx-4 bg-white p-0.5 rounded">
                                                                            <CircularProgressbar
                                                                                value="70"
                                                                                text={(skill?.enrolled_count/1000).toFixed(1) + "k"}
                                                                                strokeWidth={15}
                                                                                styles={buildStyles({
                                                                                    textSize: '30px',
                                                                                    pathTransitionDuration: 0.5,
                                                                                    // Colors
                                                                                    pathColor: `#68DF5B`,
                                                                                    textColor: '#000',
                                                                                    trailColor: 'rgb(163 163 163)',
                                                                                })}
                                                                            />
                                                                        </small>
                                                                        <p className="text-supertiny text-white">enrolled</p>
                                                                    </div>
                                                                    <CardSharePopup customUrl={`/${skill?.course_slug}/${skill?.skill_slug}`} />
                                                                </div>

                                                            </div>

                                                        </div>
                                                    ))
                                            }
                                        </Slider>
                                        {/* {relatedSkills?.length > 4 && <input
                                            className={sliderCSS.input}
                                            type="range"
                                            min={0}
                                            max={relatedSkills?.length}
                                            value={slideIndex}
                                            onChange={e => sliderRef.current.slickGoTo(e.target.value)}
                                        />} */}
                                        {/* {relatedSkills?.length > 4 && <div className="bg-gray-600 h-[7px] rounded-full absolute bottom-[4.5px]" style={{ width: `${(slideIndex * 100 / relatedSkills?.length)}%` }}></div>} */}
                                    </>
                                    :
                                    <div className='flex justify-center'>
                                        <Spinner />
                                    </div>
                            }
                        </div>
                    </>
                )
            }
        </>
    );
}

export default BecauseYouEnrolledSection;