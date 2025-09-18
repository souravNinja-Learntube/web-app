import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMostViewedSkills } from "../../redux/actions/skills";
import { Link } from "react-router-dom";
import Spinner from "../../components/Spinner";
import Slider from "react-slick";
import Constants from "../../common/constants";
import { Mixpanel } from "../../config/Mixpanel";
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import MostViewedMicroSkillsSharePopup from "./CardSharepopup";
import './index.css'

const MostViewedSkills = ({ scrollRef }) => {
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
  const email = useSelector((store) => store?.profileDetails?.email);

  const [mostViewedSkills, setMostViewedSkills] = useState(null);

  useEffect(() => {
    dispatch(
      getMostViewedSkills((successObj) => {
        setMostViewedSkills(successObj);
      })
    );
  }, []);


  return (
    <>
      {mostViewedSkills && mostViewedSkills.length > 4 && (
        <>
          <h1 className="font-bold text-lg md:text-2xl mx-1 mt-9 md:mt-20">
            Most Viewed Skills
          </h1>
          {
            <div className="my-1 md:my-3 w-full relative" ref={scrollRef}>
              {mostViewedSkills ? (
                <>
                  <Slider ref={sliderRef} {...settings}>
                    {mostViewedSkills &&
                      mostViewedSkills.slice(0, 20).map((skill, idx) => (
                        <div key={idx}>
                          <Link
                            onClick={(e) => {
                              Mixpanel.track(
                                Constants.Mixpanel.MOST_VIEWED_SKILL,
                                {
                                  distinct_id: email,
                                }
                              );
                            }}
                            to={`/${skill.course_slug}/${skill.skill_slug}`}>
                            <div className="mx-3">
                              <div className="bg-white rounded-lg flex flex-col justify-between items-center px-1 w-full md:h-[18rem] md:my-3 relative basedonYoursearch-box-shadow" >
                                {skill["thumbnail"] ?
                                  <img className="h-32 md:h-40 w-full mt-1 rounded" src={skill["thumbnail"]} alt="Skill Img"  width={'100%'}
                                height={window.innerWidth > 758 ? '160px': '128px'} />
                                  :
                                  <img className="h-32 md:h-40 rounded-t-lg" src="https://assets.learntube.ai/files/Optimized_premium_folder/learn-illustration.webp?updatedAt=1689922083888" alt="learn illustration placeholder" width={'100%'}
                                  height={window.innerWidth > 758 ? '160px': '128px'} />
                                }
                                <h5 className={`text-black text-center font-semibold mt-1 text-xs my-2 h-8 md:h-auto md:my-4 overflow-hidden ${skill["skill-name"].split('').length < 40 ? 'md:text-base' : 'md:text-sm'}`}>{skill["skill-name"]}</h5>
                                <button
                                  type="button"
                                  className="self-baseline mt-auto mb-2 w-full inline-block p-2 md:px-3 md:py-2.5 bg-orange-400 text-white font-medium text-xs md:text-sm leading-tight uppercase rounded shadow-md md:hover:text-black md:hover:bg-yellow-400 md:hover:shadow-lg md:focus:shadow-lg md:focus:outline-none md:focus:ring-0 md:active:bg-orange-800 md:active:shadow-lg transition duration-150 ease-in-out">
                                  Explore
                                </button>
                                <div className="flex flex-col justify-between items-center left-0 top-[5.5rem] md:top-28 absolute">
                                  <small className="w-8 h-8 font-bold mx-4 bg-white p-0.5 rounded">
                                    <CircularProgressbar
                                      value="70"
                                      text={skill?.enrolledUserCount}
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
                                <MostViewedMicroSkillsSharePopup customUrl={`/${skill?.course_slug}/${skill?.skill_slug}`} />
                              </div>
                              {/* <div>
                              <div className="flex flex-col px-2 w-sm h-40 md:h-80 m-3 md:my-1 md:mx-3 rounded-lg shadow-lg bg-white cursor-pointer hover:border-2 md:hover:border-teal-600 md:hover:shadow-md">
                              {skill["thumbnail"] ? (
                                <img
                                className="h-20 md:h-48 w-full mt-1 rounded"
                                src={skill["thumbnail"]}
                                alt="Skill Img"
                                />
                                ) : (
                                  <img
                                  className="h-20 md:h-48 rounded-t-lg"
                                  src="img/learn-illustration.jpg"
                                    alt=""
                                  />
                                )}
                                <h5 className={`text-black text-center font-semibold mt-1 text-supertiny h-8 md:h-auto overflow-hidden ${skill["skill-name"].split('').length < 40 ? 'md:text-lg' : 'md:text-sm'}`}>
                                  {skill["skill-name"]}
                                  </h5>
                                  
                                  
                              </div>
                            </div> */}
                            </div>
                          </Link>
                        </div>
                      ))}
                  </Slider>
                  {/* {mostViewedSkills?.length > 4 && <input
                    className={sliderCSS.input}
                    type="range"
                    min={0}
                    max={20}
                    value={slideIndex}
                    onChange={e => sliderRef.current.slickGoTo(e.target.value)}
                  />} */}
                  {/* {mostViewedSkills?.length > 4 && <div className="bg-gray-600 h-[7px] rounded-full absolute bottom-[4.5px]" style={{ width: `${(slideIndex * 100 / 20) + 5}%` }}></div>} */}
                </>
              ) : (
                <div className="flex justify-center">
                  <Spinner />
                </div>
              )}
            </div>
          }
        </>
      )}
    </>
  );
};

export default MostViewedSkills;
