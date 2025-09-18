import { useState, useEffect, useRef } from "react";
import Slider from "react-slick";
import Spinner from "../../components/Spinner";
import { useDispatch, useSelector } from "react-redux";
// import { getAllSkills, getMSkills } from '../../redux/actions/skills';
import { getAllSkills } from "../../redux/actions/skills";
import { Link } from "react-router-dom";
import { Mixpanel } from "../../config/Mixpanel";
import Constants from "../../common/constants";
import sliderCSS from "./slider.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCompressAlt,
  faPlayCircle,
  faExpandAlt,
} from "@fortawesome/free-solid-svg-icons";
import { ReactComponent as CertificateIcon } from "./assets/certificateIcon.svg";
import { ReactComponent as MicroskillIcon } from "./assets/microskillsIcon.svg";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import "./index.css";

const tabSettings = {
  dots: false,
  slidesToShow: 8,
  rows: 1,
  speed: 300,
  cssEase: "linear",
  infinite: true,
  swipeToSlide: true,
  responsive: [
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 5.5,
        infinite: false,
        dots: false,
        arrows: false,
        swipeToSlide: true,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 4.5,
        infinite: false,
        dots: false,
        arrows: false,
        swipeToSlide: true,
      },
    },
  ],
};

const switchTabSeconds = 3800;

const CoursesTabs = ({ scrollRef }) => {
  const sliderRef = useRef();
  const [slideIndex, setSlideIndex] = useState(0);
  const [updateCount, setUpdateCount] = useState(0);
  const [sliceOptions, setSliceOptions] = useState(false);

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
          slidesToShow: 3,
          infinite: false,
          dots: false,
          arrows: false,
          swipeToSlide: true,
        },
      },
    ],
  };

  const [allCourses, setAllCourses] = useState(null);
  const [currentCourseTab, setCurrentCourseTab] = useState(0);
  const [currentOptions, setCurrentOptions] = useState(null);
  const [enrolledSkills, setEnrolledSkills] = useState(null);

  //! Hardcoded to true negate Xano CPU Max Usage
  const [switchTimerInterrupted, setSwitchTimerInterrupted] = useState(true);
  const all_courses = useSelector((store) => store?.courses?.allCourses);
  const userEnrolledSkills = useSelector(
    (store) => store?.courses?.enrolledSkills
  );

  const dispatch = useDispatch();

  const user_id = useSelector((store) => store?.profileDetails?.id);
  const email = useSelector((store) => store?.profileDetails?.email);

  useEffect(() => {
    if (user_id) {
      setEnrolledSkills(userEnrolledSkills);
    }
  }, []);

  useEffect(() => {
    setAllCourses(all_courses);

    //* DEFAULT SKILL OPTIONS (Digital Marketing)
    dispatch(
      getAllSkills(all_courses?.[0]?.["course_slug"], (skillsRes) => {
        setCurrentOptions(skillsRes);
      })
    );

    //! Commented out to negate Xano CPU Max Usage
    // const firstTabSwitch = setTimeout(() => {
    //     setCurrentCourseTab(1);
    // }, switchTabSeconds);

    // return () => clearTimeout(firstTabSwitch);
  }, [all_courses]);

  useEffect(() => {
    if (allCourses?.[`${currentCourseTab}`].course_slug) {
      dispatch(
        getAllSkills(
          allCourses?.[`${currentCourseTab}`].course_slug,
          (skillsRes) => {
            setCurrentOptions(skillsRes);
          }
        )
      );
    }

    const switchTabInterval = setInterval(() => {
      if (!switchTimerInterrupted) {
        if (currentCourseTab + 1 < allCourses?.length) {
          setCurrentCourseTab(currentCourseTab + 1);
        } else {
          setCurrentCourseTab(0);
        }
      } else {
        clearInterval(switchTabInterval);
      }
    }, switchTabSeconds);

    return () => {
      clearInterval(switchTabInterval);
    };
  }, [currentCourseTab]);

  // const handleSkillSelected = (e) => {
  //     setSelectedSkill(e.target.value)
  // }

  // const handleSearch = (e) => {
  //     dispatch(getMSkills(selectedSkill, res => {
  //         setCurrentMskills(res);
  //     }))
  // }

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
          className="mt-auto mb-2 inline-block w-full self-baseline rounded bg-gray-400 p-2 text-xs font-medium uppercase leading-tight text-white shadow-md transition duration-150 ease-in-out md:px-3 md:py-2.5 md:text-sm md:hover:shadow-lg md:focus:shadow-lg md:focus:outline-none md:focus:ring-0 md:active:bg-orange-800 md:active:shadow-lg"
        >
          Enrolled
        </button>
      );
    } else {
      return (
        <button
          type="button"
          className="mt-auto mb-2 inline-block w-full self-baseline rounded bg-orange-400 p-2 text-xs font-medium uppercase leading-tight text-white shadow-md transition duration-150 ease-in-out md:px-3 md:py-2.5 md:text-sm md:hover:bg-yellow-400 md:hover:text-black md:hover:shadow-lg md:focus:shadow-lg md:focus:outline-none md:focus:ring-0 md:active:bg-orange-800 md:active:shadow-lg"
        >
          Explore
        </button>
      );
    }
  };

  const slicedArray = (options) => {
    if (!sliceOptions) {
      if (window.innerWidth > 756) {
        return options.slice(0, 4);
      } else {
        return options.slice(0, 3);
      }
    } else {
      return options;
    }
  };

  // console.log()

  function isFirstOrLastIndex(currentCourseTab) {
    if (currentCourseTab == 0) {
      return "start";
    } else if (currentCourseTab == allCourses?.length - 1) {
      return "end";
    } else {
      return false;
    }
  }

  return (
    <div
      className="basedonYoursearch-box-shadow mt-0 w-full rounded-lg px-0 md:mt-2"
      onClick={(e) => {
        e.stopPropagation();
        setSliceOptions(true);
      }}
    >
      {allCourses?.length > 4 && (
        // <div className="ml-7 mr-10 ">
        //     <Slider {...tabSettings}>
        //         {allCourses?.map((course, idx) => (
        //             <button
        //                 key={idx}
        //                 onClick={(e) => {
        //                     setCurrentCourseTab(idx)
        //                     if (currentCourseTab !== idx) setCurrentOptions(null);
        //                     // setCurrentMskills(null);
        //                     setSwitchTimerInterrupted(true);
        //                 }
        //                 }
        //                 className={`h-20 w-20 shadow-md text-supertiny font-semibold text-black ${currentCourseTab === idx ? "border-b-4 border-b-teal-500 font-bold bg-white" : "hover:text-teal-500"}`}
        //             >
        //                 <img src={course?.course_icon?.url} alt="Course Icon" className='p-1 w-7 h-7 md:w-9 md:h-9 mx-auto mb-2' />
        //                 {course["course-name"].replace("Course", "")}
        //             </button>
        //         ))}
        //     </Slider>
        // </div>
        <div
          className="arrow-scroll lookup h-full w-full rounded-t-lg bg-white focus:outline-none focus-visible:ring-0"
          ref={scrollRef}
        >
          <Slider {...tabSettings}>
            {allCourses?.map((course, idx) => (
              <div
                key={idx}
                onClick={(e) => {
                  setCurrentCourseTab(idx);
                  if (currentCourseTab !== idx) setCurrentOptions(null);
                  // setCurrentMskills(null);
                  setSwitchTimerInterrupted(true);
                }}
                className={`h-[6.5rem] w-20 cursor-pointer px-2 md:h-[6.5rem] lg:h-[6rem] ${
                  currentCourseTab === idx
                    ? "rounded-t-lg bg-cn_green font-bold"
                    : "hover:text-teal-500"
                }`}
              >
                <img
                  src={course?.course_icon?.url}
                  alt="Course Icon"
                  className="mx-auto mt-2 h-10 w-10 rounded bg-white p-2 shadow"
                  width={40}
                  height={40}
                />
                <p
                  className={`mt-2 text-center text-supertiny font-semibold ${
                    currentCourseTab === idx ? "text-green-900" : "text-black"
                  }`}
                >
                  {course["course-name"].replace("Course", "")}
                </p>
              </div>
            ))}
          </Slider>
        </div>
      )}
      {/* <h1 className="font-semibold md:font-bold text-sm md:text-xl mt-1 ml-4">Skills</h1> */}
      {/* <div className='flex flex-row md:m-3 gap-3 md:gap-5 mx-3 md:ml-4 text-xs'>
                <label className='w-full'>
                <select defaultValue={"Select Skill"} onChange={handleSkillSelected} className='w-full h-full border-3 shadow-md rounded'>
                <option>Select A Skill</option>
                {currentOptions?.map((skill, idx) => (<option key={idx} value={skill.skill_slug}>{skill["skill-name"]}</option>))}
                </select>
                </label>
                <button onClick={handleSearch} type="button" className="ml-auto inline-block px-10 py-2.5 bg-orange-400 text-white font-medium text-md leading-tight rounded shadow-md hover:text-black hover:bg-yellow-400 hover:shadow-lg focus:bg-orange-500 focus:shadow-lg focus:outline-none focus:ring-0 active:bg-orange-800 active:shadow-lg transition duration-150 ease-in-out">Search</button>
            </div> */}
      {/* <hr /> */}
      <div
        onClick={(e) => setSwitchTimerInterrupted(true)}
        className={`w-full ${
          isFirstOrLastIndex(currentCourseTab)
            ? isFirstOrLastIndex(currentCourseTab) == "start"
              ? "rounded-tr-lg"
              : "rounded-tl-lg"
            : "rounded-t-lg"
        } rounded-b-lg bg-cn_green`}
      >
        {currentOptions ? (
          <div className="relative flex w-full flex-col items-center justify-center">
            <button
              className={`absolute top-2 right-4 mt-2 rounded bg-white px-2 ${
                sliceOptions ? "block" : "hidden"
              }`}
              onClick={(e) => {
                e.stopPropagation();
                setSliceOptions((prev) => !prev);
              }}
            >
              <FontAwesomeIcon icon={faCompressAlt} />
            </button>
            <div className={`w-full ${sliceOptions ? "pt-12" : "pt-4"}`}>
              {currentOptions.length >= 3 ? (
                <div className="grid w-full grid-cols-3 gap-y-4 py-3 md:grid-cols-4 md:gap-y-8">
                  {slicedArray(currentOptions)?.map((skill, idx) => (
                    <div key={idx} className="mx-1 rounded md:mx-4">
                      <Link
                        onClick={(e) => {
                          Mixpanel.track(
                            Constants.Mixpanel.LOOK_UP_SKILL_CLICK,
                            {
                              distinct_id: email,
                            }
                          );
                        }}
                        to={`../${
                          allCourses?.[`${currentCourseTab}`]?.course_slug
                        }/${skill?.skill_slug}`}
                      >
                        <div className="flex h-full w-full flex-col items-center justify-between rounded bg-white px-1 shadow">
                          {skill["skill_thumbnail"] ? (
                            <div className="relative flex h-[100px] md:h-[200px] lg:h-[260px] py-1 w-full flex-wrap justify-center">
                              <LazyLoadImage
                                src={skill["skill_thumbnail"]}
                                alt=""
                                effect="blur"
                                className="w-full h-full rounded"
                                width={"100%"}
                                // height={
                                //   window.innerWidth > 1536
                                //     ? "220px"
                                //     : window.innerWidth > 758
                                //     ? "200px"
                                //     : "100px"
                                // }
                                style={{
                                  display: "flex",
                                  objectPosition: "center",
                                  objectFit: "cover",
                                  zIndex: -1,
                                }}
                                placeholderSrc={"/img/skill-small.webp"}
                              />
                              {skill?.skill_perks?.course_builders?.find(
                                (obj) => obj.is_featured === true
                              ) &&
                              skill?.skill_perks?.course_builders?.find(
                                (obj) => obj.is_featured === true
                              )?.creator_details?.[0].is_company ? (
                                <div className="absolute -bottom-3  flex flex-wrap rounded border bg-slate-50 pr-[1px] shadow-md w-[95%]  md:rounded-lg md:p-1">
                                  <p className="... ml-[2px] flex flex-wrap items-center truncate text-[5px] font-semibold md:ml-1 md:mt-1 md:text-xs ">
                                    Course Co-created by{" "}
                                  </p>

                                  <img
                                    className=" ml-1 h-5 w-10 rounded-full md:mx-1 md:h-10 md:w-16"
                                    width={
                                      window.innerWidth > 758 ? "64px" : "40px"
                                    }
                                    height={
                                      window.innerWidth > 758 ? "40px" : "20px"
                                    }
                                    src={[
                                      skill?.skill_perks?.course_builders?.find(
                                        (obj) => obj.is_featured === true
                                      )?.creator_details?.[0]
                                        ?.company_details?.[0]?.company_image
                                        ?.url,
                                    ]}
                                    alt="creater Img"
                                  />
                                </div>
                              ) : (
                                ""
                              )}
                              {skill?.skill_perks?.course_builders?.find(
                                (obj) => obj.is_featured === true
                              ) &&
                              !skill?.skill_perks?.course_builders?.find(
                                (obj) => obj.is_featured === true
                              )?.creator_details?.[0].is_company ? (
                                <div className="z-99999 absolute -bottom-5  rounded border bg-slate-50 pr-[1px] shadow-md w-[95%] md:rounded-lg md:pb-2">
                                  <p className="... ... ml-[2px] truncate pt-[2px] text-[6px] font-medium md:ml-1 md:mt-1 md:truncate md:p-[2px] md:text-xs">
                                    Co-created by{" "}
                                    {
                                      skill?.skill_perks?.course_builders?.find(
                                        (obj) => obj.is_featured === true
                                      )?.creator_details?.[0]?.creator_name
                                    }
                                  </p>

                                  <div className="z-999999 flex">
                                    {
                                      <img
                                        className=" ml-[2px] h-[16px] w-[16px] rounded-full md:mx-1 md:h-8 md:w-8"
                                        width={
                                          window.innerWidth > 758
                                            ? "64px"
                                            : "32px"
                                        }
                                        height={
                                          window.innerWidth > 758
                                            ? "64px"
                                            : "32px"
                                        }
                                        src={[
                                          skill?.skill_perks?.course_builders?.find(
                                            (obj) => obj.is_featured === true
                                          )?.creator_details?.[0]?.creator_image
                                            ?.url,
                                        ]}
                                        alt="creater Img"
                                      />
                                    }

                                    <span className=" ml-[3px] flex items-center justify-center break-words">
                                      <p className="text-[7px] font-bold md:mr-1 md:text-xs">
                                        <span className="mr-1">
                                          {
                                            skill?.skill_perks?.course_builders?.find(
                                              (obj) => obj.is_featured === true
                                            )?.creator_details?.[0]
                                              ?.creator_designation
                                          }{" "}
                                          at
                                        </span>
                                        <span className="inline-block">
                                          {(skill?.skill_perks?.course_builders?.find(
                                            (obj) => obj.is_featured === true
                                          )?.creator_details?.[0]
                                            ?.company_details).length > 0 ? (
                                            <img
                                              className=" h-[7px] w-[23px] md:h-3 md:w-9"
                                              width={
                                                window.innerWidth > 758
                                                  ? "36px"
                                                  : "23px"
                                              }
                                              height={
                                                window.innerWidth > 758
                                                  ? "12px"
                                                  : "7px"
                                              }
                                              src={[
                                                skill?.skill_perks?.course_builders?.find(
                                                  (obj) =>
                                                    obj.is_featured === true
                                                )?.creator_details?.[0]
                                                  ?.company_details?.[0]
                                                  ?.company_image?.url,
                                              ]}
                                              alt="creater Img"
                                            />
                                          ) : (
                                            <span> </span>
                                          )}
                                        </span>
                                      </p>
                                    </span>
                                  </div>
                                </div>
                              ) : (
                                ""
                              )}

                              {/* <img className="h-24 md:h-40 w-full mt-1 rounded" src={skill["skill_thumbnail"]} alt="Skill Img" /> */}
                            </div>
                          ) : (
                            <img
                              className="h-24 rounded-t-lg md:h-40"
                              width={"100%"}
                              height={
                                window.innerWidth > 758 ? "160px" : "96px"
                              }
                              src="https://assets.learntube.ai/files/Optimized_premium_folder/learn-illustration.webp?updatedAt=1689922083888"
                              alt="ai syllabus generator company logo"
                            />
                          )}
                          <h5
                            className={`${skill?.skill_perks?.course_builders?.[0]?.is_featured ? "mt-4" : "mt-2"} h-8  overflow-hidden pt-5 text-center text-supertiny font-semibold  text-black md:h-auto ${
                              skill["skill-name"].split("").length < 40
                                ? "md:text-lg"
                                : "md:text-sm"
                            }`}
                          >
                            {skill["skill-name"]}
                          </h5>
                          <div className="my-2 mt-4 flex w-full flex-col items-center justify-evenly md:flex-row">
                            <div className="my-1 flex w-4/5 items-center justify-between md:w-3/5 md:justify-center">
                              <div className="ml-1 flex scale-150">
                                <MicroskillIcon />
                              </div>
                              <p className="mx-2 text-supertiny md:text-xs whitespace-nowrap">
                                {skill?.mskill_count} Micro skills
                              </p>
                            </div>
                            <div className="flex w-4/5 items-center justify-between md:w-3/5 md:justify-center">
                              <FontAwesomeIcon icon={faPlayCircle} size="sm" />
                              <p className="mx-2 text-supertiny md:text-xs">
                                {skill?.lesson_count} Lessons
                              </p>
                            </div>
                          </div>
                          {user_id ? (
                            evaluateButton(skill)
                          ) : (
                            <button
                              type="button"
                              className=" mt-auto mb-2 inline-block w-full self-baseline rounded bg-orange-400 p-2 text-xs font-medium uppercase leading-tight text-white shadow-md transition duration-150 ease-in-out md:px-3 md:py-2.5 md:text-sm md:hover:bg-yellow-400 md:hover:text-black md:hover:shadow-lg md:focus:shadow-lg md:focus:outline-none md:focus:ring-0 md:active:bg-orange-800 md:active:shadow-lg"
                            >
                              Explore
                            </button>
                          )}
                        </div>
                      </Link>
                    </div>
                  ))}
                  {/* {currentOptions?.length > 4 && <input
                                    className={sliderCSS.input}
                                    type="range"
                                    min={0}
                                    max={currentOptions?.length}
                                    value={slideIndex}
                                    onChange={e => sliderRef.current.slickGoTo(e.target.value)}
                                />} */}
                  {/* {relatedSkills?.length > 4 && <div className="bg-gray-600 h-[7px] rounded-full absolute bottom-[4.5px]" style={{ width: `${(slideIndex * 100 / 15)}%` }}></div>} */}
                </div>
              ) : (
                <div className="my-3 flex justify-center overflow-x-auto">
                  {slicedArray(currentOptions)?.map((skill, idx) => (
                    <div key={idx} className="mx-1 w-40 md:w-60">
                      <Link
                        onClick={(e) => {
                          Mixpanel.track(
                            Constants.Mixpanel.LOOK_UP_SKILL_CLICK,
                            {
                              distinct_id: email,
                            }
                          );
                        }}
                        to={`../${
                          allCourses?.[`${currentCourseTab}`]?.course_slug
                        }/${skill?.skill_slug}`}
                      >
                        <div className="flex w-full flex-col items-center justify-between rounded bg-white px-1 shadow">
                          {skill["skill_thumbnail"] ? (
                            <LazyLoadImage
                              src={skill["skill_thumbnail"]}
                              alt=""
                              effect="blur"
                              className="mt-1 w-full rounded"
                              width={"100%"}
                              height={
                                window.innerWidth > 758 ? "200px" : "100px"
                              }
                              style={{
                                display: "block",
                                objectPosition: "center",
                                objectFit: "cover",
                              }}
                              placeholderSrc={"/img/skill-small.webp"}
                            />
                          ) : (
                            <img
                              className="h-24 rounded-t-lg md:h-40"
                              width={"100%"}
                              height={
                                window.innerWidth > 758 ? "160px" : "96px"
                              }
                              src="https://assets.learntube.ai/files/Optimized_premium_folder/learn-illustration.webp?updatedAt=1689922083888"
                              alt="ai syllabus generator company logo"
                            />
                          )}
                          <h5
                            className={`mt-1 h-8 overflow-hidden text-center text-supertiny font-semibold text-black md:h-auto ${
                              skill["skill-name"].split("").length < 40
                                ? "md:text-lg"
                                : "md:text-sm"
                            }`}
                          >
                            {skill["skill-name"]}
                          </h5>
                          <div className="my-2 flex w-full flex-col items-center justify-evenly md:flex-row">
                            <div className="my-1 flex items-center justify-between">
                              <div className="flex scale-150">
                                <MicroskillIcon />
                              </div>
                              <p className="mx-2 text-supertiny md:text-sm">
                                {skill?.mskill_count} Micro skills
                              </p>
                            </div>
                            <div className="flex items-center justify-between">
                              <FontAwesomeIcon icon={faPlayCircle} size="sm" />
                              <p className="mx-2 text-supertiny md:text-sm">
                                {skill?.lesson_count} Lessons
                              </p>
                            </div>
                          </div>
                          {user_id ? (
                            evaluateButton(skill)
                          ) : (
                            <button
                              type="button"
                              className="mt-auto mb-2 inline-block w-full self-baseline rounded bg-orange-400 p-2 text-xs font-medium uppercase leading-tight text-white shadow-md transition duration-150 ease-in-out md:px-3 md:py-2.5 md:text-sm md:hover:bg-yellow-400 md:hover:text-black md:hover:shadow-lg md:focus:shadow-lg md:focus:outline-none md:focus:ring-0 md:active:bg-orange-800 md:active:shadow-lg"
                            >
                              Explore
                            </button>
                          )}
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <button
              className="mb-2 mt-4 rounded bg-white px-2"
              onClick={(e) => {
                e.stopPropagation();
                setSliceOptions((prev) => !prev);
              }}
            >
              <FontAwesomeIcon
                icon={!sliceOptions ? faExpandAlt : faCompressAlt}
              />
            </button>
          </div>
        ) : (
          <div className="flex w-full items-center justify-center">
            <Spinner />
          </div>
        )}
      </div>
    </div>
  );
};

export default CoursesTabs;
