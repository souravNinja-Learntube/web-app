import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { getFeaturedSkills } from "../../redux/actions/skills";
import { Tab } from "@headlessui/react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Mixpanel } from "../../config/Mixpanel";
import Constants from "../../common/constants";
import Aos from "aos";
import Slider from "react-slick";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import CardSharePopup from "./CardSharepopup";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import "./index.css";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

const FeaturedSkillsSection = ({ featuredScrollRef }) => {
  const navigate = useNavigate();
  const email = useSelector((store) => store?.profileDetails?.email);
  const isUserTokenPresent = useSelector((store) =>
    store?.authentication?.user_token ? true : false
  );

  const tabs = ["New", "Popular", "Most Viewed"];
  const [featuredSkills, setFeaturedSkills] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      getFeaturedSkills((successObj) => {
        setFeaturedSkills(successObj);
      })
    );
  }, []);

  useEffect(() => {
    Aos.init();
    Aos.refresh();
  }, []);

  const settings = {
    dots: false,
    slidesToShow: 4,
    rows: 1,
    speed: 300,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    cssEase: "linear",
    arrows: true,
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
          slidesToShow: 2.1,
          infinite: true,
          dots: false,
          arrows: false,
          swipeToSlide: true,
        },
      },
    ],
  };

  // console.log({ featuredSkills })

  return (
    <>
      {featuredSkills && (
        <>
          <h2 className="ml-3 mt-9 mb-2 text-lg font-bold md:ml-1 md:mt-16 md:text-2xl">
            Featured Skills
          </h2>
          <div className="relative mx-1" ref={featuredScrollRef}>
            <Tab.Group>
              <Tab.List className="flex cursor-pointer space-x-3 md:space-x-2">
                {tabs.map((title, idx) => (
                  <Tab
                    key={idx}
                    className={({ selected }) =>
                      classNames(
                        "rounded py-2 px-4 text-sm font-semibold leading-5 text-black md:text-base",
                        selected
                          ? "border-2 border-slate-100 border-b-white bg-white font-bold text-cn_green decoration-2 underline-offset-8 md:decoration-4"
                          : "bg-gray-200 text-gray-500 md:hover:text-teal-600"
                      )
                    }
                  >
                    {title}
                  </Tab>
                ))}
              </Tab.List>
              <Tab.Panels className="basedonYoursearch-box-shadow rounded-b-lg rounded-tr-lg py-2">
                {Object.values(featuredSkills).map((posts, idx) => (
                  <Tab.Panel
                    key={idx}
                    className={classNames(" rounded-xl py-4")}
                  >
                    <div className="arrow-scroll w-full cursor-pointer">
                      <Slider {...settings}>
                        {posts.map((post) => (
                          // <li
                          //     key={post.id}
                          //     className="relative p-2 rounded-xl md:hover:bg-green-200 m-3"
                          //     onClick={(e) => {
                          //         Mixpanel.track(Constants.Mixpanel.FEATURED_SKILL_CLICK, {
                          //             distinct_id: email
                          //         });
                          //         navigate(`/${post.course_slug}/${post.skill_slug}`)
                          //     }}
                          // >
                          //     <h3 className="text-md font-bold leading-5">
                          //         {post['skill-name']}
                          //     </h3>
                          //     <h4 className="text-xs text-teal-700 font-semibold leading-5">
                          //         {post['course-name']}
                          //     </h4>
                          //     {/*
                          //     <ul className="flex mt-1 space-x-1 text-xs font-normal leading-4 text-coolGray-500">
                          //         <li>{post.videos} videos</li>
                          //         <li>&middot;</li>
                          //         <li>{post.shareCount} shares</li>
                          //         <li>&middot;</li>
                          //         <li>{post.commentCount} comments</li>
                          //     </ul> */}
                          // </li>

                          <div className="">
                            <div
                              key={idx}
                              className="mx-1 rounded bg-white p-1 md:mx-3"
                              onClick={(e) => {
                                Mixpanel.track(
                                  Constants.Mixpanel.FEATURED_SKILL_CLICK,
                                  {
                                    distinct_id: email,
                                  }
                                );
                                navigate(
                                  `/${post.course_slug}/${post.skill_slug}`
                                );
                              }}
                            >
                              <div className="basedonYoursearch-box-shadow relative flex h-[180px] w-full flex-col items-center justify-between px-1 md:h-[300px] 2xl:h-[320px]">
                                {post["skill_thumbnail"] ? (
                                  <LazyLoadImage
                                    src={post["skill_thumbnail"]?.replace(
                                      "default",
                                      "maxresdefault"
                                    )}
                                    alt=""
                                    effect="blur"
                                    className="w-full rounded"
                                    width={"100%"}
                                    height={
                                      window.innerWidth > 1536
                                        ? "180px"
                                        : window.innerWidth > 758
                                        ? "140px"
                                        : "100px"
                                    }
                                    style={{
                                      display: "block",
                                      objectPosition: "center",
                                      objectFit: "cover",
                                    }}
                                    placeholderSrc={"/img/skill-small.webp"}
                                  />
                                ) : (
                                  // <img className="h-32 md:h-40 w-full mt-1 rounded" src={post["skill_thumbnail"]?.replace("default","maxresdefault")} alt="Skill Img" />
                                  <img
                                    className="w-full rounded-t-lg"
                                    src="https://assets.learntube.ai/files/Optimized_premium_folder/learn-illustration.webp?updatedAt=1689922083888"
                                    alt="learn illustration placeholder"
                                    width={"100%"}
                                    height={
                                      window.innerWidth > 1536
                                        ? "180px"
                                        : window.innerWidth > 758
                                        ? "140px"
                                        : "100px"
                                    }
                                  />
                                )}
                                <h5
                                  className={`mt-0 h-8 overflow-hidden text-center  text-xs font-semibold text-black md:my-4 md:h-auto ${
                                    post["skill-name"].split("").length < 40
                                      ? "md:text-lg"
                                      : "md:text-sm"
                                  }`}
                                >
                                  {post["skill-name"]}
                                </h5>
                                <button
                                  type="button"
                                  className="mt-auto mb-2 inline-block w-full self-baseline rounded bg-orange-400 p-2 text-xs font-medium uppercase leading-tight text-white shadow-md transition duration-150 ease-in-out md:px-3 md:py-2.5 md:text-sm md:hover:bg-yellow-400 md:hover:text-black md:hover:shadow-lg md:focus:shadow-lg md:focus:outline-none md:focus:ring-0 md:active:bg-orange-800 md:active:shadow-lg"
                                >
                                  Explore
                                </button>
                                <div className="absolute -left-1 top-[3rem] flex flex-col items-center justify-between md:top-[90px]">
                                  <small className="mx-4 h-8 w-8 rounded bg-white p-0.5 font-bold">
                                    <CircularProgressbar
                                      value="70"
                                      text={
                                      ((post?.enrolledUserCount < 1000 
                                        ? Number(post?.enrolled_user_prefix?.toString() + post?.enrolledUserCount)
                                        : post?.enrolledUserCount)/1000).toFixed(1) + "k"
                                      }
                                      strokeWidth={15}
                                      styles={buildStyles({
                                        textSize: "30px",
                                        pathTransitionDuration: 0.5,
                                        // Colors
                                        pathColor: `#68DF5B`,
                                        textColor: "#000",
                                        trailColor: "rgb(163 163 163)",
                                      })}
                                    />
                                  </small>
                                  <p className="text-supertiny text-white">
                                    enrolled
                                  </p>
                                </div>
                                <CardSharePopup
                                  customUrl={`/${post?.course_slug}/${post?.skill_slug}`}
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </Slider>
                    </div>
                  </Tab.Panel>
                ))}
              </Tab.Panels>
            </Tab.Group>
          </div>
        </>
      )}
    </>
  );
};

export default FeaturedSkillsSection;
