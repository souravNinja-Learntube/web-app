import React, { useEffect, useState } from "react";
import {
  getAllMSkills,
  addMSkillToWishlist,
  deleteMSkillFromWishlist,
  getMSkillWishlist,
  getAllEnrolledMSkills,
  getCourseDetails,
  getCourseMetaTags,
  enrollMSkill,
} from "../../redux/actions/skills.js";

import { useDispatch, useSelector } from "react-redux";
import { useParams, useSearchParams } from "react-router-dom";
import Spinner from "../../components/Spinner";
import { useNavigate } from "react-router-dom";
import ReactPixel from "react-facebook-pixel";
import { Mixpanel } from "../../config/Mixpanel";
import Constants from "../../common/constants";
import Breadcrumb from "../../components/Breadcrumb";
import { getCourseById } from "../../redux/actions/courses";
import MicroSkillCard from "./MicroSkillCard";
import {
  SETTINGS,
  CARD_SETTINGS,
  HEADER_SETTINGS,
} from "./constants/mskillConstants";
import { faFilter } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Slider from "react-slick";
import Accordion from "./Accordion";
import SkillFilter from "./SkillFilter";
import RatingFilter from "./RatingFilter";
import SortBy from "./SortBy";
import {
  editLastVisitedCourse,
  editRedirectType,
  enrollSkill,
  getUserActivity,
} from "../../redux/actions/userActivity.js";
import { createLinkedinPost } from "../../redux/actions/profileDetails.js";
import {
  LINKEDIN_REDIRECT_URI,
  RAZORPAY_KEY,
} from "../../config/api_config.js";
import "../../index.css";
import PricingBanner from "../../components/banner/index.jsx";
import DynamicMeta from "../../components/DynamicMeta";
import { toast } from "react-toastify";
import ZohoSalesIQ from "../../components/ZohoSalesIQ/index.jsx";
import { Dialog } from "@headlessui/react";
import { IKImage } from "imagekitio-react";
import LearnDrawer from "../../components/MobilePush/LearnDrawer.jsx";
import {
  fetchPersonalisedCurationStatus,
  fetchPersonalisedRazorpayStatus,
  generatePersonalisedOrderID,
  getPersonaliseSubscription,
  getPersonaliseUnlockedCourses,
  getPersonalizeUserData,
  getUserCourseNames,
} from "../../redux/actions/personalize.js";
import { fetchIsUserFromBetaProduct } from "../../redux/actions/personaliseCourse.js";
import useRazorpay from "react-razorpay";

const MSkillsPage = () => {
  const [mskills, setMSkills] = useState([]);
  const [spinner, setSpinner] = useState(true);
  const [breadcrumbs, setBreadcrumbs] = useState(null);
  const [ratingFilter, setRatingFilter] = useState([]);
  const [activeRatingFilter, setActiveRatingFilter] = useState([]);
  const [skillFilter, setSkillFilter] = useState([]);
  const [activeSkillFilter, setActiveSkillFilter] = useState([]);
  // const [disabled, setDisabled] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [enrollMSkills, setEnrollMSkills] = useState([]);
  const [courseDetails, setCourseDetails] = useState([]);
  let { course_slug: cSlug } = useParams();
  const [courseSlug, setCourseSlug] = useState(cSlug);
  const [currentSkillSlug, setCurrentSkillSlug] = useState(null);
  const [isLoading, setIsLoading] = useState(null);
  const [filterToggle, setFilterToggle] = useState(false);
  const [selectedMskill, setSelectedMskill] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState('');
  const [openModal, setOpenModal] = useState({
    value: false,
    name: "",
    type: "",
  });
  const [urlParams, setUrlParams] = useSearchParams();
  const first_name = useSelector((store) => store?.profileDetails?.first_name);
  const [filters, setFilters] = useState([
    {
      id: "rating",
      name: "Rating",
      options: [
        { value: 5, label: 5 },
        { value: 4, label: 4 },
        { value: 3, label: 3 },
        { value: 2, label: 2 },
        { value: 1, label: 1 },
      ],
    },
    {
      id: "Skills",
      name: "Skills",
      options: [],
    },
  ]);
  const [sortOptions, setSortOptions] = useState([
    { name: "Most Popular", current: false },
    { name: "Best Rating", current: false },
    { name: "Newest", current: false },
    { name: "A to Z", current: false },
    { name: "Z to A", current: false },
  ]);
  const [currentSort, setCurrentSort] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user_token = useSelector((store) => store?.authentication?.user_token);
  const user_id = useSelector((store) => store?.profileDetails?.id);
  const last_visited_mskill_details = useSelector(
    (store) => store?.userActivity?.last_visited_mskill_details
  );
  const [metaTags, setMetaTags] = useState({});
  const last_visited_certificate = useSelector(
    (store) => store?.userActivity?.last_visited_certificate
  );
  const redirect_type = useSelector(
    (store) => store?.userActivity?.redirect_type
  );
  const email = useSelector((store) => store?.profileDetails?.email);
  const [deviceInfo, setDeviceInfo] = useState({
    is_android: false,
    browser_name: "default",
  });
  const isDesktop = window.innerWidth > 758 ? true : false;
  const openMobileModal = useSelector((store) => store?.appTheme?.blackOverlay);
  const phone_number = useSelector(
    (store) => store?.profileDetails?.["phone-number"]
  );
  const name = useSelector((store) => store?.profileDetails?.name);
  const [unlockedCourses, setUnlockedCourses] = useState([]);
  const user_role = useSelector((store) => store?.userSubscription?.user_role);
  const [isBeta, setIsBeta] = useState(false);
  const [openBetaModal, setOpenBetaModal] = useState(false);
  const [slicedOutcomes, setSlicedOutComes] = useState([]);
  const Razorpay = useRazorpay();
  const [isLocked, setIsLocked] = useState(false);
  const [isCurated, setIsCurated] = useState(false);
  const [buttonStates, setButtonStates] = useState(false);
  const [isUserSubscription , setIsUserSubscription] = useState(false);
  console.log('friday', courseDetails ,  unlockedCourses )
  useEffect(() => {
    if(user_id){
      dispatch(getPersonalizeUserData(email , (succesObj)=>{

        dispatch(getUserCourseNames(succesObj?.uid , succesObj?.access_token , (res)=>{
          setUnlockedCourses(res?.['subject_names'])
        } , (err)=>{}))

      },(erroObj)=>{}))

      dispatch(
        fetchIsUserFromBetaProduct((res) => {
          console.log("monday", res);
          if (res?.data?.is_ninjacurate_user || res?.data?.ninjacurate_is_paid) {
            setIsBeta(true);
          }
        })
      );

      dispatch(getPersonaliseSubscription(email , (succesObj)=>{
        if(succesObj?.is_locked  ===  false && succesObj?.type === 'subscription'){
          setIsUserSubscription(true);
        }
        else
        setIsUserSubscription(false);
    }))
}

  }, [user_id]);

  useEffect(() => {
    const { userAgent } = navigator;

    const getBrowserName = (userAgent) => {
      if (userAgent.indexOf("Firefox") > -1) {
        return "Firefox";
      } else if (
        userAgent.indexOf("Opera") > -1 ||
        userAgent.indexOf("OPR") > -1
      ) {
        return "Opera";
      } else if (userAgent.indexOf("Edg") > -1) {
        return "Edge";
      } else {
        return "Unknown";
      }
    };

    const getDeviceInfo = () => {
      const isAndroid = /Android/.test(userAgent);
      const browser = getBrowserName(userAgent);
      console.log("inside runner");
      setDeviceInfo((prev) => ({
        ...prev,
        is_android: isAndroid,
        browser_name: browser,
      }));
    };

    getDeviceInfo();
  }, []);

  useEffect(() => {
    ReactPixel.pageView();
    Mixpanel.track(Constants.Mixpanel.SKILL_LISTING_PAGE_VISIT);
    if (
      urlParams.get("code") &&
      last_visited_mskill_details?.["course_name"] !== undefined
    ) {
      dispatch(
        createLinkedinPost(
          urlParams.get("code"),
          LINKEDIN_REDIRECT_URI,
          last_visited_mskill_details["course-name"],
          `${
            last_visited_mskill_details["skill-description"]
          } Checkout More At - https://learntube.ai/${cSlug.trim()}/${last_visited_mskill_details[
            "skill_slug"
          ].trim()}`,
          last_visited_mskill_details["mskill_thumbnail"]
        )
      );
    }

    if (urlParams.get("code") && last_visited_certificate) {
      dispatch(
        createLinkedinPost(
          urlParams.get("code"),
          LINKEDIN_REDIRECT_URI,
          last_visited_certificate["certificate_name"],
          "checkout this certificate that I got from Learntube",
          last_visited_certificate["certificate_image_link"],
          (res) => {
            toast.success("Your Certificate is Shared!!");
          }
        )
      );
    }
  }, []);

  useEffect(() => {
    setCourseSlug(cSlug);
    dispatch(editLastVisitedCourse(`/ ${cSlug} `));
    dispatch(
      getCourseMetaTags(
        // 'photoshop-basic-course',
        cSlug,
        (data) => {
          // console.log(data);
          setMetaTags(data);
        },
        () => {
          navigate("/error");
        }
      )
    );
  }, [cSlug]);

  useEffect(() => {
    setIsLoading(true);
    dispatch(
      getAllMSkills(
        courseSlug,
        (data) => {
          setMSkills(data);
          const filtersTemp = [...filters];
          const allSkills = data.map((mSkill) => {
            return { label: mSkill["skill-name"], value: mSkill["skill-name"] };
          });
          filtersTemp[1].options = Array.from(
            new Set(allSkills.map((a) => a.label))
          ).map((label) => {
            return allSkills.find((a) => a.label === label);
          });
          setFilters(filtersTemp);
          setSpinner(false);
          setIsLoading(false);
        },
        () => {
          navigate("/error");
        }
      )
    );

    dispatch(
      getCourseById(courseSlug, (data) => {
        setBreadcrumbs([
          { path: "/", name: "Home" },
          {
            path: `/ ${courseSlug} `,
            name: data["course-name"].replace("Course", ""),
          },
        ]);
      })
    );
    if (user_id)
      dispatch(
        getMSkillWishlist(user_id, courseSlug, (data) => {
          setWishlist(data.map((item) => item.mskill_slug));
        })
      );
    if (user_token) {
      dispatch(
        getAllEnrolledMSkills(user_id, (res) => {
          setEnrollMSkills(res);
        })
      );
    }
    dispatch(
      getCourseDetails((data) => {
        setCourseDetails(data);
      })
    );

    //eslint-disable-next-line
  }, [courseSlug]);

  const features = [
    "Industry Recognised Certifications",
    "Practical Projects & Assessments",
    "Live Doubt Solving",
    "Interview Training & Feedback",
    "Lifetime Access",
  ];
  const outcomeSettings = {
    dots: false,
    slidesToShow: 1,
    rows: 1,
    speed: 300,
    cssEase: "linear",
    infinite: true,
    dots: true,
    arrows: false,
    swipeToSlide: true,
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
          slidesToShow: 1,
          infinite: false,
          dots: true,
          arrows: false,
          swipeToSlide: true,
        },
      },
    ],
  };

  const sortMSkills = (item1, item2) => {
    if (currentSort === "Most Popular") {
      return item2.enrolled_users - item1.enrolled_users;
    } else if (currentSort === "Best Rating") {
      return item2.average_rating - item1.average_rating;
    } else if (currentSort === "Newest") {
      return item2.created_at - item1.created_at;
    } else if (currentSort === "A to Z") {
      return item1["mSkill-name"].localeCompare(item2["mSkill-name"]);
    } else if (currentSort === "Z to A") {
      return -1 * item1["mSkill-name"].localeCompare(item2["mSkill-name"]);
    } else {
      return 0;
    }
  };

  const sortSkills = (item1, item2) => {
    if (currentSort === "A to Z") {
      return item1.value.localeCompare(item2.value);
    } else if (currentSort === "Z to A") {
      return -1 * item1.value.localeCompare(item2.value);
    } else {
      return 0;
    }
  };

  const handleFilterChange = (e, filter) => {
    const checked = e.target.checked;
    const value = e.target.value;
    if (checked) {
      if (filter === "Rating") {
        setRatingFilter([...ratingFilter, parseInt(value)]);
      } else {
        setSkillFilter([...skillFilter, value]);
      }
    } else {
      if (filter === "Rating") {
        setRatingFilter(
          ratingFilter.filter((item) => item !== parseInt(value))
        );
      } else {
        setSkillFilter(skillFilter.filter((item) => item !== value));
      }
    }
  };
  const userSkillEnrollHandler = async (mskill_slug = "default") => {
    await dispatch(
      enrollSkill(selectedSkill, mskill_slug, user_id, (res) => {
        setEnrollMSkills(res);
        setOpenModal((prev) => ({ ...prev, value: false }));
      })
    );
    // dispatch(addUserActivity(user_id, userActivity.COURSE_ENROLLED, '', false, skillSlug));
    await dispatch(
      getUserActivity(user_id, (successObj) => {
        Mixpanel.track(Constants.Mixpanel.SKILL_ENROLLED, {
          distinct_id: email,
        });
      })
    );
  };
  // const handleSkillFilter = (skill) => {
  //   console.log('skill', skill);
  //   setRatingFilter([...skillFilter, skill]);
  // };
  // const filterSkill = (mskill) => {
  //   if (ratingFilter.length > 0) {
  //     if (skillFilter.length > 0) {
  //       return (
  //         ratingFilter.includes(mskill['average_rating']) &&
  //         skillFilter.includes(mskill['skill-name'])
  //       );
  //     } else {
  //       return ratingFilter.includes(mskill['average_rating']);
  //     }
  //   } else {
  //     if (skillFilter.length > 0) {
  //       return skillFilter.includes(mskill['skill-name']);
  //     } else {
  //       return true;
  //     }
  //   }
  // };
  const userEnrollHandler = async (mskill_slug = "default") => {
    await dispatch(
      enrollSkill(
        selectedMskill["skill_slug"],
        selectedMskill["mskill_slug"],
        user_id
      )
    );
    // dispatch(addUserActivity(user_id, userActivity.COURSE_ENROLLED, '', false, mSkill['skill_slug']));
    await dispatch(
      getUserActivity(user_id, (successObj) => {
        Mixpanel.track(Constants.Mixpanel.SKILL_ENROLLED, {
          distinct_id: email,
        });
      })
    );
  };

  const handleMskillEnroll = async () => {
    dispatch(
      enrollMSkill(
        user_id,
        selectedMskill["skill_slug"],
        selectedMskill["mskill_slug"],
        (res) => {
          setEnrollMSkills([...enrollMSkills, res]);
          setTimeout(() => {
            navigate(
              `../${selectedMskill["course_slug"]}/${selectedMskill["skill_slug"]}/${selectedMskill["mskill_slug"]}/${selectedMskill["first_lesson"]}`
            );
          }, 100);
        }
      )
    );
    userEnrollHandler(selectedMskill["mskill_slug"]);
  };

  const handleWishlist = (user_id, mskill_slug) => {
    dispatch(
      addMSkillToWishlist(user_id, mskill_slug, (res) => {
        // console.log('res', wishlist);
        setWishlist([...wishlist, mskill_slug]);
      })
    );
  };

  const removeFromWishlist = (user_id, mskill_slug) => {
    dispatch(
      deleteMSkillFromWishlist(user_id, mskill_slug, (res) => {
        // console.log('reddds', wishlist);
        const tempWishlist = [...wishlist];
        setWishlist(tempWishlist.filter((item) => item !== mskill_slug));
      })
    );
  };

  const toggleCurrentSkillSlug = (skill_slug) => {
    if (currentSkillSlug !== skill_slug) setCurrentSkillSlug(skill_slug);
    else setCurrentSkillSlug(null);
  };

  const getOrderStatusSuccess = (response, succesObj) => {
    console.log(">>>successData<<<", response);

    dispatch(
      fetchPersonalisedRazorpayStatus(
        courseDetails?.uuid,
        response?.razorpay_payment_id,
        response?.razorpay_order_id,
        false,
        response?.razorpay_signature,
        {},
        "",
        (succesObj) => {
          setIsLoading(false);
          dispatch(
            fetchPersonalisedCurationStatus(
              name,
              courseDetails?.uuid,
              email,
              courseDetails?.title,
              "",
              courseDetails?.is_curation,
              courseDetails?.["current_id"],
              "",
              () => {
                // setIsPaymentModalVisible(false);
                //successPaymentCallback(skillMetaData?.course_name);
              
                  userSkillEnrollHandler();
                  window.location.reload();
                
                setIsLoading(false);
                setTimeout(() => {
                  setIsLocked(false);
                  setIsCurated(false);
                }, 4000);
              },
              (errorObj) => {
                setIsLoading(false);
              }
            )
          );
        },
        (errorObj) => {
          setIsLoading(false);
        }
      )
    );
  };

  const getOrderStatusFailure = (errorData) => {
    console.log(errorData);
    dispatch(
      fetchPersonalisedRazorpayStatus(
        courseDetails?.uuid,
        errorData?.error?.metadata?.payment_id,
        errorData?.error?.metadata?.order_id,
        true,
        "",
        { ...errorData?.error },
        ""
      ),
      (succesObj) => {
        setIsLoading(false);
      },
      (errorObj) => {
        setIsLoading(false);
      }
    );
  };

  console.log("thursday 2", courseDetails);

  const onUnlockCourse = (callback) => {
    try {
      setIsLoading(true);
     
     
      setOpenBetaModal(false);
      dispatch(
        generatePersonalisedOrderID(
          courseDetails?.current_id,
          299,
          // PERSONALISED_COURSE_PRICING, // TODO: Uncomment this
          "Personalised Course",
          "",
          (successObj) => {
            // setUserPersonalizeData((prev) => ({
            //   ...prev,
            //   course_uid: successObj?.uid,
            // }));
            const options = {
              key: RAZORPAY_KEY,
              amount: `${299 * 100}`,
              currency: "INR",
              name: `Personalised ${courseDetails?.title} Course`,
              description: "",
              image: "",
              order_id: successObj?.razorpay_order_id,
              modal: {
                ondismiss: function (response) {
                  console.log("dissmised");
                  console.log(response);
                  setIsLoading(false);
                  // getOrderStatusFailure(response)
                },
              },
              handler: (response) => {
                getOrderStatusSuccess(response, successObj);
                callback();
              },
              prefill: {
                name: first_name,
                email: email,
                contact: phone_number,
              },
              // notes: {
              //     address: "Razorpay Corporate Office"
              // },
              theme: {
                color: "#26CBA7",
              },
            };

            const razorpayInitializor = new Razorpay(options);

            razorpayInitializor.on("payment.failed", function (response) {
              getOrderStatusFailure(response);
              callback();
            });

            razorpayInitializor.open();
            setOpenModal(false);
          }
        )
      );
    
    } catch (error) {
      console.log(">>>error onUnlockCourse<<<", error);
    }
  };

  const betaSpinner = (color) => {
    return (
      <div
        className={`mr-1 h-4  w-4 animate-spin rounded-full border-2 border-${color} border-t-transparent`}
      ></div>
    );
  };

  return spinner ? (
    <Spinner className="flex h-screen flex-col justify-center" />
  ) : (
    <>
      {user_id && <ZohoSalesIQ />}
      <DynamicMeta
        title={metaTags?.meta_title}
        description={metaTags?.meta_description}
      />
      {openMobileModal?.showModal === true &&
      openMobileModal?.is_closed === false ? (
        <LearnDrawer deviceInfo={deviceInfo} />
      ) : (
        <PricingBanner deviceInfo={deviceInfo} />
      )}
      <div className="container mx-auto mb-10 items-center">
        {/* header */}
        {courseDetails?.length > 4 && (
          <div>
            <div className="md:w-full md:px-12">
              <Slider {...HEADER_SETTINGS}>
                {courseDetails.map((item, idx) => (
                  <div className="md:w-32">
                    <div
                      className={`relative my-2 h-20 cursor-pointer border-b-2 bg-white p-2 transition duration-150 ease-in-out hover:scale-110 hover:bg-[#BCCFF3] md:mx-1 md:h-24 md:rounded-lg md:border-2 md:shadow-xl ${
                        item.course_slug === courseSlug && " bg-[#BCCFF3]"
                      } `}
                      onClick={() => {
                        setCourseSlug(item.course_slug);
                        setCurrentSkillSlug(null);
                        navigate(`../${item.course_slug} `);
                      }}
                      key={idx}
                    >
                      <div className="flex justify-center">
                        <img
                          className="h-8 w-8 object-cover p-1 lg:h-10 lg:w-10"
                          height={window.innerWidth > 758 ? "40px" : "32px"}
                          width={window.innerWidth > 758 ? "40px" : "32px"}
                          src={item?.course_icon?.url}
                          alt="course-name"
                        />
                      </div>
                      <p className="absolute left-1/2 mt-1.5 -translate-x-1/2 text-center text-[7px] leading-tight md:bottom-2 md:mt-1 md:text-[8px]">
                        {item["course-name"].replace("Course", "")}
                      </p>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
            <div className="w-full md:mt-2 md:px-12">
              <Slider {...SETTINGS}>
                {courseDetails
                  .find((item) => item.course_slug === courseSlug)
                  ?._skill.map((item, idx) => (
                    <div className="w-full py-1 text-center">
                      <div
                        className={`mx-2 cursor-pointer rounded-lg border-2 bg-white py-1 px-1 text-center shadow-xl transition duration-150 ease-in-out hover:scale-110 hover:bg-[#BCCFF3]  ${
                          item.skill_slug === currentSkillSlug
                            ? "bg-[#BCCFF3]"
                            : ""
                        } `}
                        onClick={() => toggleCurrentSkillSlug(item.skill_slug)}
                        key={idx}
                      >
                        <span className="overflow-clip text-xs line-clamp-1">
                          {item?.["skill-name"]}
                        </span>
                      </div>
                    </div>
                  ))}
              </Slider>
            </div>
          </div>
        )}
        {/* breadcrumbs */}
        <div className="mx-2 py-4">
          {breadcrumbs && (
            <div className="p-1 md:pl-10">
              <Breadcrumb crumbs={breadcrumbs} />
            </div>
          )}
        </div>
        {/* sort and filter bar */}
        <div>
          <div className="mx-2 flex justify-between lg:mx-12">
            <div>
              <h2 className="text-base font-semibold text-gray-600 md:text-3xl">
                A broad selection of Micro skills in{" "}
                {breadcrumbs && breadcrumbs[1].name}
              </h2>
            </div>
            <SortBy sortOptions={sortOptions} setCurrentSort={setCurrentSort} />
          </div>
          <div
            className={`flex justify-end px-5 pt-2 md:hidden ${
              filterToggle ? "border-t-2" : "border-y-2 pb-2"
            } `}
          >
            <button
              className={`flex justify-between rounded-md text-xs font-medium md:text-sm ${
                !filterToggle ? "text-teal-500" : "text-gray-400"
              } `}
              onClick={() => setFilterToggle(!filterToggle)}
            >
              <FontAwesomeIcon
                icon={faFilter}
                className={`mr-1 ml-1 mt-0.5 ${
                  !filterToggle ? "text-teal-500" : "text-gray-400"
                } `}
              />
              {!filterToggle ? "Show Filters" : "Hide Filters"}
            </button>
          </div>
          <div
            className={`${
              filterToggle ? "flex border-b-2 pb-2 md:border-0" : "hidden"
            } mx-2 my-2 flex-wrap items-stretch md:my-4 md:flex lg:mx-12`}
          >
            <SkillFilter
              filters={filters}
              skillFilter={skillFilter}
              handleFilterChange={handleFilterChange}
            />
            <RatingFilter
              filters={filters}
              ratingFilter={ratingFilter}
              handleFilterChange={handleFilterChange}
            />
            <div className="mt-1 sm:mt-0">
              <button
                className="mr-2 h-full rounded-md bg-teal-500 px-2 text-xs font-medium text-white shadow hover:bg-teal-600 disabled:bg-gray-500 md:px-4 md:text-lg"
                onClick={() => {
                  setActiveRatingFilter(ratingFilter);
                  setActiveSkillFilter(skillFilter);
                }}
                // disabled={activeSkillFilter.length === skillFilter.length && activeRatingFilter.length === ratingFilter.length}
              >
                Apply
              </button>
              <button
                className="h-full rounded-md bg-gray-500 px-2 text-xs font-medium text-white shadow hover:bg-gray-700 md:px-4 md:text-lg"
                onClick={() => {
                  setSkillFilter([]);
                  setRatingFilter([]);
                  setActiveRatingFilter([]);
                  setActiveSkillFilter([]);
                  setCurrentSkillSlug(null);
                }}
              >
                Reset
              </button>
            </div>
          </div>
        </div>
        {/* mskills section */}
        {isLoading ? (
          <Spinner className="my-20 flex flex-col justify-center" />
        ) : (
          <div className="mb-2 flex flex-col gap-2 p-2 md:mb-10 md:gap-6 md:px-12 md:py-4">
            {!currentSkillSlug ? (
              <>
                {/* skill accordians */}
                {filters[1].options
                  .filter((el) =>
                    activeSkillFilter.length > 0
                      ? activeSkillFilter.includes(el.label)
                      : true
                  )
                  .sort(sortSkills)
                  .map((skillName, i) => (
                    <>
                      {mskills.filter((el) =>
                        activeRatingFilter.length > 0
                          ? activeRatingFilter.includes(el.average_rating)
                          : true
                      ).length > 0 ? (
                        <Accordion
                          key={skillName?.value + i}
                          id={i}
                          title={skillName?.value}
                          courseSlug={courseSlug}
                          skillSlug={
                            mskills.find(
                              (el) => el["skill-name"] === skillName?.value
                            )?.skill_slug
                          }
                          enrollMSkills={enrollMSkills}
                          setEnrollMSkills={setEnrollMSkills}
                          user_id={user_id}
                          setOpenModal={setOpenModal}
                          setSelectedSkill={setSelectedSkill}
                          isBeta={isBeta}
                          setCourseDetails={setCourseDetails}
                          setOpenBetaModal={setOpenBetaModal}
                          setSlicedOutComes={setSlicedOutComes}
                          isBetaUnlocked={unlockedCourses?.includes(skillName?.value)}
                          skill={{ "skill-name": skillName?.value }}
                        >
                          <div className="ml-5 mr-9 md:mr-4 md:py-2">
                            <Slider {...CARD_SETTINGS}>
                              {mskills
                                .filter(
                                  (el) => el["skill-name"] === skillName?.value
                                )
                                .filter((el) =>
                                  activeRatingFilter.length > 0
                                    ? activeRatingFilter.includes(
                                        el.average_rating
                                      )
                                    : true
                                )
                                .sort(sortMSkills)
                                .map((mSkill) => (
                                  <MicroSkillCard
                                    key={mSkill.mskill_slug}
                                    mSkill={mSkill}
                                    user_id={user_id}
                                    user_token={user_token}
                                    wishlist={wishlist}
                                    handleWishlist={handleWishlist}
                                    removeFromWishlist={removeFromWishlist}
                                    enrollMSkills={enrollMSkills}
                                    setEnrollMSkills={setEnrollMSkills}
                                    openModal={openModal}
                                    setOpenModal={setOpenModal}
                                    setSelectedMskill={setSelectedMskill}
                                    isBeta={isBeta}
                                    setCourseDetails={setCourseDetails}
                                    setOpenBetaModal={setOpenBetaModal}
                                    setSlicedOutComes={setSlicedOutComes}
                                    isBetaUnlocked={unlockedCourses?.includes(skillName?.value)}
                                    skill={{ "skill-name": skillName?.value }}
                                    setSelectedSkill={setSelectedSkill}
                                  />
                              
                                ))}
                            </Slider>
                          </div>
                        </Accordion>
                      ) : (
                        <Accordion
                          key={skillName?.value + i}
                          id={i}
                          title={skillName?.value}
                          courseSlug={courseSlug}
                          skillSlug={
                            mskills.find(
                              (el) => el["skill-name"] === skillName?.value
                            )?.skill_slug
                          }
                          enrollMSkills={enrollMSkills}
                          setEnrollMSkills={setEnrollMSkills}
                          user_id={user_id}
                          setOpenModal={setOpenModal}
                          setSelectedSkill={setSelectedSkill}
                        >
                          <div className="mt-4 text-center">No Content</div>
                        </Accordion>
                      )}
                    </>
                  ))}
              </>
            ) : (
              <>
                {/* selected skill view */}
                {mskills.filter((el) =>
                  activeRatingFilter.length > 0
                    ? activeRatingFilter.includes(el.average_rating)
                    : true
                ).length > 0 ? (
                  <Accordion
                    id={"open"}
                    title={
                      mskills.find(
                        (el) => el["skill_slug"] === currentSkillSlug
                      )["skill-name"]
                    }
                    courseSlug={courseSlug}
                    skillSlug={currentSkillSlug}
                    enrollMSkills={enrollMSkills}
                    setEnrollMSkills={setEnrollMSkills}
                    user_id={user_id}
                    setSelectedSkill={setSelectedSkill}
                  >
                    <div className="grid grid-cols-1 gap-3 p-3 md:grid-cols-3 lg:grid-cols-4">
                      {mskills
                        .filter((el) => el["skill_slug"] === currentSkillSlug)
                        .filter((el) =>
                          ratingFilter.length > 0
                            ? ratingFilter.includes(el.average_rating)
                            : true
                        )
                        .sort(sortMSkills)
                        .map((mSkill) => (
                          <MicroSkillCard
                            key={mSkill.mskill_slug}
                            mSkill={mSkill}
                            user_id={user_id}
                            user_token={user_token}
                            wishlist={wishlist}
                            handleWishlist={handleWishlist}
                            removeFromWishlist={removeFromWishlist}
                            enrollMSkills={enrollMSkills}
                            setEnrollMSkills={setEnrollMSkills}
                            openModal={openModal}
                            setOpenModal={setOpenModal}
                            setSelectedMskill={setSelectedMskill}
                          />
                        ))}
                    </div>
                  </Accordion>
                ) : (
                  <Accordion
                    id={"open"}
                    title={
                      mskills.find(
                        (el) => el["skill_slug"] === currentSkillSlug
                      )["skill-name"]
                    }
                    courseSlug={courseSlug}
                    skillSlug={currentSkillSlug}
                    enrollMSkills={enrollMSkills}
                    setEnrollMSkills={setEnrollMSkills}
                    user_id={user_id}
                    setSelectedSkill={setSelectedSkill}
                  >
                    <div className="mt-4 text-center">No Content</div>
                  </Accordion>
                )}
              </>
            )}
          </div>
        )}
      </div>
      {openModal && (
        <Dialog
          open={openModal?.value}
          onClose={() => {
            setOpenModal((prev) => ({ ...prev, value: false }));
          }}
          as="div"
          style={{ zIndex: "9999999999" }}
          className="fixed inset-0 z-[999999] my-auto flex flex-col items-center justify-center overflow-y-scroll md:mt-2 md:justify-start"
        >
          <Dialog.Overlay className="fixed inset-0 z-[999999] bg-black opacity-70" />
          <Dialog.Title />
          <Dialog.Description />
          <div className="relative z-[99999999] my-auto flex w-[95%] flex-col items-center justify-start overflow-y-scroll rounded-2xl bg-white py-4 px-4 text-center md:w-[40%] md:px-10 md:py-8 ">
            <img
              urlEndpoint="https://assets.learntube.ai/files/"
              src="https://assets.learntube.ai/files/skill_page/Group%2010103.svg?updatedAt=1707726719188"
              className=""
              transformation={[
                {
                  height: "50",
                  width: "50",
                },
              ]}
            />
            <div className="mt-2 text-[20px] font-bold md:mt-4 md:text-[24px]">
              Select Your Learning Path Before Enrolling In This Course
            </div>
            <div className="mt-2 text-[14px] font-medium text-[#666666] md:mt-4 md:text-[18px]">
              Enroll in a slower standard course which is free or a faster
              personalised course which is paid
            </div>
            <div className="item-center mt-4 flex w-full justify-between">
              <button
                className="mr-1 w-[50%] rounded-lg border-2 border-[#13B284] py-2 px-2 font-montserrat text-[14px] font-semibold text-[#13B284] md:py-2 md:px-4 md:text-[16px]"
                onClick={(e) => {
                  if (openModal?.type === "skill") {
                    userSkillEnrollHandler();
                  } else {
                    handleMskillEnroll();
                  }
                }}
              >
                Standard Course
              </button>
              <button
                className="ml-1 w-[50%] whitespace-nowrap rounded-lg border-2 border-[#13B284] bg-[#13B284] py-2 px-2 font-montserrat text-[14px] font-semibold text-white md:py-2 md:px-4  md:text-[16px]"
                onClick={(e) => {
                  window.open(
                    `https://personalise.learntube.ai?skill_slug=${openModal?.name}&utm_source=skillsPage&utm_medium=enroll`,
                    "_blank"
                  );
                  setOpenModal((prev) => ({ ...prev, value: false }));
                }}
              >
                Personalised Course
              </button>
            </div>
          </div>
        </Dialog>
      )}
      {openBetaModal && (
        <Dialog
          open={openBetaModal}
          onClose={() => setOpenBetaModal(false)}
          as="div"
          style={{ zIndex: "9999999999" }}
          className="fixed inset-0 z-10 my-auto flex flex-col items-center justify-center  md:justify-start"
        >
          <Dialog.Overlay className="fixed inset-0 z-10 bg-black opacity-70" />
          <Dialog.Title />
          <Dialog.Description />
          <div className="relative z-10 my-auto flex w-[95%] flex-col items-center justify-start rounded-2xl bg-white py-2 px-2 leading-tight shadow-2xl md:w-[30%] md:px-3 ">
            <img
              urlEndpoint="https://assets.learntube.ai/files/"
              src="https://assets.learntube.ai/files/Learntube/Group%2010096.svg?updatedAt=1705591577259"
              className="h-[120px] w-[232px]"
              transformation={[
                {
                  height: "50",
                  width: "50",
                },
              ]}
            />
            <div className="mt-2 text-center text-[24px]">
              {first_name},{" "}
              <span className="font-semibold text-[#3BA3DD]">
                Unlock Your Personalised Course
              </span>{" "}
              On {courseDetails?.title}
            </div>
            <div className="mt-4 flex w-full items-center justify-start">
              <img
                urlEndpoint="https://assets.learntube.ai/files/"
                src="https://assets.learntube.ai/files/Learntube/Group%2010097.svg?updatedAt=1705730765771"
                className="mr-2 h-[24px] w-[24px]"
                transformation={[
                  {
                    height: "50",
                    width: "50",
                  },
                ]}
              />
              <div className="text-[16px] font-semibold md:text-[20px] ">
                What Will You Learn?
              </div>
            </div>
            <div className="w-full">
              <Slider {...outcomeSettings}>
                {slicedOutcomes?.length > 0 &&
                  slicedOutcomes?.map((item, index) => (
                    <div className="w-full">
                      <div className="grid w-[99%] grid-cols-1 grid-rows-2 ">
                        {item?.map((text, index) => (
                          <div className="mt-2 flex h-[60px] items-start justify-start overflow-auto  rounded-lg bg-[#D7FFD1] p-2 md:h-[60px]">
                            <img
                              urlEndpoint="https://assets.learntube.ai/files/"
                              src="https://assets.learntube.ai/files/Learntube/Group%2010098.svg?updatedAt=1705731539324"
                              className="mr-4"
                              transformation={[
                                {
                                  height: "50",
                                  width: "50",
                                },
                              ]}
                            />
                            <span className="text-start w-full text-[14px]  md:text-[16px]">
                              {text?.slice(2)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
              </Slider>
            </div>

            <div className="mt-8 flex w-full items-center justify-start">
              <img
                urlEndpoint="https://assets.learntube.ai/files/"
                src="https://assets.learntube.ai/files/Learntube/Features.svg?updatedAt=1705730765841"
                className="mr-2 h-[24px] w-[24px]"
                transformation={[
                  {
                    height: "50",
                    width: "50",
                  },
                ]}
              />
              <div className="text-[16px] font-semibold md:text-[20px] ">
                Packed With Exclusive Features
              </div>
            </div>

            <div className="mt-2 flex h-[130px] w-full flex-col items-center justify-start overflow-auto">
              {features?.map((item, index) => (
                <div className="my-1 flex w-full items-center justify-start rounded-xl bg-[#E5FCFF] p-2">
                  <img
                    urlEndpoint="https://assets.learntube.ai/files/"
                    src="https://assets.learntube.ai/files/Learntube/Group%2010099.svg?updatedAt=1705733157919"
                    className="mr-2"
                    transformation={[
                      {
                        height: "50",
                        width: "50",
                      },
                    ]}
                  />
                  <div className="text-[14px] font-normal md:text-[16px]">
                    {item}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex w-[95%] flex-col items-center justify-center">
              <button
                className="flex w-full items-center justify-center rounded-lg bg-[#13B284] p-2 text-[16px] font-semibold text-white"
                onClick={(e) => onUnlockCourse()}
              >
                {isLoading ? betaSpinner("white") : "Unlock Personalise Course"}
              </button>
               <div className="mt-1 flex items-center justify-center text-[12px] font-medium">
                <div className="mr-1">Buy @ ₹299</div>
                <div className="text-[#E06064] line-through">₹999</div>
              </div>
            </div>
          </div>
        </Dialog>
      )}
    </>
  );
};
export default MSkillsPage;
