import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import Spinner from "../../components/Spinner";
import Slider from "react-slick";
import Constants from "../../common/constants";
import { Mixpanel } from "../../config/Mixpanel";
import sliderCSS from './slider.css'
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import CardSharePopup from './CardSharepopup';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import './index.css'

function BasedOnYourSearch({userSearchedSkills, setuserSearchedSkills}) {
  const sliderRef = useRef()
  const [slideIndex, setSlideIndex] = useState(0)
  const [updateCount, setUpdateCount] = useState(0)
  const navigate = useNavigate()

  const settings = {
    dots: false,
    slidesToShow: 4,
    rows: 1,
    speed: 300,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    cssEase: "linear",
    // afterChange: () => setUpdateCount(updateCount + 1),
    // beforeChange: (current, next) => setSlideIndex(next),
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

  const dispatch = useDispatch();
  const user_id = useSelector((store) => store?.profileDetails?.id);
  const email = useSelector((store) => store?.profileDetails?.email);
  const userEnrolledSkills = useSelector((store) => store?.courses?.enrolledSkills)

  
  const [enrolledSkills, setEnrolledSkills] = useState(null);

  useEffect(() => {
    setEnrolledSkills(userEnrolledSkills);
  }, []);

  const evaluateButton = (skill) => {
    const isEnrolled = enrolledSkills?.find((enrolled_item) => {
      if (
        enrolled_item["skill_slug"] === skill?.["id"] &&
        enrolled_item["course_slug"] === skill?.["course_slug"]
      ) {
        return true;
      } else {
        return false;
      }
    });

    if (isEnrolled) {
      return (
        <button
          type="button"
          className="self-baseline mt-auto mb-2 w-full inline-block p-2 md:px-3 md:py-2.5 bg-gray-400 text-white font-medium text-xs md:text-sm leading-tight uppercase rounded shadow-md md:hover:shadow-lg md:focus:shadow-lg md:focus:outline-none md:focus:ring-0 md:active:bg-orange-800 md:active:shadow-lg transition duration-150 ease-in-out">
          Enrolled
        </button>
      );
    } else {
      return (
        <button
          type="button"
          className="self-baseline mt-auto mb-2 w-full inline-block p-2 md:px-3 md:py-2.5 bg-orange-400 text-white font-medium text-xs md:text-sm leading-tight uppercase rounded shadow-md md:hover:text-black md:hover:bg-yellow-400 md:hover:shadow-lg md:focus:shadow-lg md:focus:outline-none md:focus:ring-0 md:active:bg-orange-800 md:active:shadow-lg transition duration-150 ease-in-out">
          Explore
        </button>
      );
    }
  };
  useEffect(()=>{
    const newObj = userSearchedSkills?.map((item) => ({
        ...item,
        enrolled_count: item?.["enrolled_count"] < 1000 
          ? Number(item?.enrolled_user_prefix?.toString() + item?.["enrolled_count"])
          : item?.["enrolled_count"]
      }));

      if (JSON.stringify(newObj) !== JSON.stringify(userSearchedSkills)) {
        console.log('thursday1' , newObj);
        setuserSearchedSkills(newObj);
      }

  },[userSearchedSkills])

  console.log('thursday11' , userSearchedSkills);
  
  return (
    <>
      {userSearchedSkills && userSearchedSkills.length > 4 && (
        <>
          <h1 className="font-bold text-lg md:text-2xl ml-3 mt-9 md:mt-16">
            Based on your recent search
          </h1>
          {
            <div className="my-1 md:my-3 w-full relative arrow-scroll">
              {userSearchedSkills ? (
                <>
                  <Slider ref={sliderRef} {...settings}>
                    {userSearchedSkills &&
                      userSearchedSkills.slice(0, 15).map((skill, idx) => (
                        // <div key={idx}>
                        //   <Link
                        //     onClick={(e) => {
                        //       Mixpanel.track(
                        //         Constants.Mixpanel.BASED_ON_YOUR_SEARCH,
                        //         {
                        //           distinct_id: email,
                        //         }
                        //       );
                        //     }}
                        //     to={`${skill.course_slug}/${skill.skill_slug}`}>
                        //     <div>
                        //       <div className="flex flex-col px-2 w-sm h-40 md:h-80 m-3 md:my-1 md:mx-3 rounded-lg shadow-lg bg-white cursor-pointer hover:border-2 md:hover:border-teal-600 md:hover:shadow-md">
                        //         {skill["skill_thumbnail"] ? (
                        //           <img
                        //             className="h-20 md:h-48 w-full mt-1 rounded"
                        //             src={skill["skill_thumbnail"]}
                        //             alt="Skill Img"
                        //           />
                        //         ) : (
                        //           <img
                        //             className="h-20 md:h-48 rounded-t-lg"
                        //             src="img/learn-illustration.jpg"
                        //             alt=""
                        //           />
                        //         )}
                        //         <h5 className={`text-black text-center font-semibold mt-1 text-supertiny h-8 md:h-auto overflow-hidden ${skill["skill-name"].split('').length < 40 ? 'md:text-lg' : 'md:text-sm'}`}>
                        //           {skill["skill-name"]}
                        //         </h5>

                        //         {evaluateButton(skill)}
                        //       </div>
                        //     </div>
                        //   </Link>
                        // </div>
                        <div key={idx}>
                          <Link
                            onClick={(e) => {
                              Mixpanel.track(
                                Constants.Mixpanel.BECAUSE_YOU_SEARCHED_FOR,
                                {
                                  distinct_id: email,
                                }
                              );
                            }}
                            to={`/${skill.course_slug}/${skill.skill_slug}`}>
                            {/* <div>
                              <div className="flex flex-col px-2 w-sm h-40 md:h-80 m-3 md:my-1 md:mx-3 rounded-lg shadow-lg bg-white cursor-pointer hover:border-2 md:hover:border-teal-600 md:hover:shadow-md">
                                {skill["skill_thumbnail"] ? (
                                  <img
                                    className="h-20 md:h-48 w-full mt-1 rounded"
                                    src={skill["skill_thumbnail"]}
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

                                {evaluateButton(skill)}
                              </div>
                            </div> */}
                            <div key={idx} className="mx-3 rounded py-1" onClick={(e) => {
                              Mixpanel.track(
                                Constants.Mixpanel.BECAUSE_YOU_SEARCHED_FOR,
                                {
                                  distinct_id: email,
                                }
                              );
                              navigate(`/${skill.course_slug} / ${skill.skill_slug}`)
                            }}>
                              <div className="bg-white shadow relative flex flex-col justify-between items-center px-1 w-full h-[180px] md:h-[300px] 2xl:h-[340px] rounded basedonYoursearch-box-shadow" >
                                {skill["skill_thumbnail"] ?
                                <LazyLoadImage
                                src={skill["skill_thumbnail"]}
                                alt=""
                                effect="blur"
                                className="w-full rounded"
                                width={'100%'}
                                height={window.innerWidth > 1536 ? '180px' : window.innerWidth > 758  ? '150px': '100px'}

                                style={{ display: 'block', objectPosition: 'center', objectFit: 'cover' }}
                                placeholderSrc={'/img/skill-small.webp'}
                             />
                                  // <img className="h-32 md:h-40 w-full mt-1 rounded" src={skill["skill_thumbnail"]} alt="Skill Img" />
                                  :
                                  <img className="w-full rounded-t-lg" src="https://assets.learntube.ai/files/Optimized_premium_folder/learn-illustration.webp?updatedAt=1689922083888" alt="learn illustration placeholder" width={'100%'}
                                  height={window.innerWidth > 1536 ? '180px' : window.innerWidth > 758  ? '150px': '100px'}
                                  />
                                }
                                <h5 className={`text-black text-center font-semibold mt-1 text-xs md:h-auto overflow-hidden md:mt-4 ${skill["skill-name"].split('').length < 40 ? 'md:text-lg' : 'md:text-sm'}`}>{skill["skill-name"]}</h5>
                                {/* <button type="button" className="self-baseline mt-auto mb-2 w-full inline-block p-2 md:px-3 md:py-2.5 bg-orange-400 text-white font-medium text-xs md:text-sm leading-tight uppercase rounded shadow-md md:hover:text-black md:hover:bg-yellow-400 md:hover:shadow-lg md:focus:shadow-lg md:focus:outline-none md:focus:ring-0 md:active:bg-orange-800 md:active:shadow-lg transition duration-150 ease-in-out">Explore</button> */}
                                {evaluateButton(skill)}
                                <div className="flex flex-col justify-between items-center -left-1 top-[3rem] md:top-[90px] absolute">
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
                          </Link>
                        </div>
                      ))}
                  </Slider>
                  {/* {userSearchedSkills?.length > 4 && <input
                    className={sliderCSS.input}
                    type="range"
                    min={0}
                    max={15}
                    value={slideIndex}
                    onChange={e => sliderRef.current.slickGoTo(e.target.value)}
                  />} */}
                  {/* {userSearchedSkills?.length > 4 && <div className="bg-gray-600 h-[7px] rounded-full absolute bottom-[4.5px]" style={{ width: `${(slideIndex * 100 / 15)}%` }}></div>} */}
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
}

export default BasedOnYourSearch;
