import React, { useEffect, useState, useRef, lazy, Suspense } from "react";
import {
  getMSkills,
  getSkill,
  getUserProgress,
  addedToWishlist,
  addToWishlist,
  addReview,
  deleteFromWishlist,
  enrollMSkill,
  getEnrolledMSkills,
  friendsLearningSkill,
  otherfriendsLearningSkill,
  perksSection,
  getMetaTags,
  getReviews,
  getRelatedSkills,
} from "../../redux/actions/skills.js";
import {
  getSkillProgress,
  getTasks,
} from "../../redux/actions/contentPayer.js";
import { getLeads } from "../../redux/actions/userSubscription";
import { IKImage } from "imagekitio-react";
import { useParams, useSearchParams, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarDay,
  faClosedCaptioning,
  faCompressAlt,
  faExpandAlt,
  faHeart,
  faPlayCircle,
  faUserCircle,
} from "@fortawesome/free-solid-svg-icons";
import { faHeart as farHeart } from "@fortawesome/free-regular-svg-icons";
import Spinner from "../../components/Spinner";
import { useSelector, useDispatch } from "react-redux";
import {
  editLastVisitedSkill,
  editRedirectType,
  enrollSkill,
  getDiscountByActivity,
  getUserActivity,
} from "../../redux/actions/userActivity.js";
import { createLinkedinPost } from "../../redux/actions/profileDetails";
import { useNavigate } from "react-router-dom";
import Banner from "./assets/mskillBanner.svg";
import { discountActivity, userActivity } from "../../common/constants.js";
import ReactPixel from "react-facebook-pixel";
import { Mixpanel } from "../../config/Mixpanel";
import Constants from "../../common/constants";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import Breadcrumb from "../../components/Breadcrumb";
import Rate from "../../components/Rating";
import DynamicMeta from "../../components/DynamicMeta";
import { getCourseById } from "../../redux/actions/courses";
import {
  GOOGLE_REDIRECT_URI,
  LINKEDIN_REDIRECT_URI,
  RAZORPAY_KEY,
  XANO_GOOGLE_CLIENT_ID,
} from "../../config/api_config.js";
import { syncGoogleContacts } from "../../redux/actions/profileDetails";
import { toast } from "react-toastify";
import { getXanoAuthTokenFromUrl } from "../../redux/actions/authentication.js";
import {
  createSkillCertificate,
  getCertificateLink,
  getSkillCertificateLink,
} from "../../redux/actions/certificate.js";

import Progressbar from "../../components/Progressbar";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import LazySpinner from "../../components/LazySpinner";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import DiscountModal from "../../components/DiscountModal/index.jsx";
import ZohoSalesIQ from "../../components/ZohoSalesIQ/index.jsx";
import GoogleOneTapLogin from "../../components/GoogleOneTap/index.jsx";
import { Dialog } from "@headlessui/react";
import FriendsSection from "./FriendsSection.jsx";
import CourseSection from "./CourseSection.jsx";
import LearnDrawer from "../../components/MobilePush/LearnDrawer.jsx";
import PricingBanner from "../../components/banner/index.jsx";
import { ReactComponent as MicroskillIcon } from "./assets/microskillsIcon.svg";
import useRazorpay from "react-razorpay";
import Slider from "react-slick";
import {
  fetchPersonalisedCurationStatus,
  fetchPersonalisedRazorpayStatus,
  generatePersonalisedOrderID,
  getCustomCourse,
  getPersonaliseSubscription,
  getPersonaliseUnlockedCourses,
  getPersonalizeUserData,
  getUserCourseNames,
} from "../../redux/actions/personalize.js";
import { fetchIsUserFromBetaProduct } from "../../redux/actions/personaliseCourse.js";
// const FriendsSection = lazy(()=> import('./FriendsSection.jsx'))
// const CourseSection = lazy(()=> import('./CourseForSection'))
const LearningSection = lazy(() => import("./LearningSection.jsx"));
const CourseCreator = lazy(() => import("./CourseCreator.jsx"));
const Testimonial = lazy(() => import("./TaskMskill.jsx"));
const Outcomes = lazy(() => import("./Outcomes.jsx"));
const FAQ = lazy(() => import("./FAQ.jsx"));
const CourseForSection = lazy(() => import("./CourseForSection.jsx"));

const MSkillListingPage = () => {
  const [mskills, setMSkills] = useState([]);
  const [spinner, setSpinner] = useState(true);
  const [enrollSpinner, setEnrollSpinner] = useState(false);
  const [skill, setSkill] = useState({});
  const [userProgress, setUserProgress] = useState([]);
  const [disabled, setDisabled] = useState(false);
  const [courseCrumb, setCourseCrumb] = useState();
  const [skillCrumb, setSkillCrumb] = useState();
  const [avgRating, setAvgRating] = useState(0);
  const [review, setReview] = useState("");
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [endIdx, setEndIdx] = useState(3);
  const [isVisible, setIsVisible] = useState(true);
  const [showCardAtBottom, setShowCardAtBottom] = useState(false);
  const [friendLearningSkill, setFriendLearningSkill] = useState([]);
  const [otherfriendLearningSkill, setOtherFriendLearningSkill] = useState([]);
  const [metaTags, setMetaTags] = useState({});
  const [searchParams, setSearchParams] = useSearchParams();
  const reviewRef = useRef(null);
  const [perks, setPerks] = useState();
  const [courseBuilders, setCourseBuilders] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState();
  const [openBetaModal, setOpenBetaModal] = useState(false);

  const [enrollMSkills, setEnrollMSkills] = useState([]);
  const [discountForMskillEnroll, setDiscountForMskillEnroll] = useState({
    open: false,
    data: null,
  });
  const [tasks, setTasks] = useState([]);

  const { skill_slug, course_slug } = useParams();
  const courses_enrolled = useSelector(
    (store) => store?.userActivity?.user_enrolled_skills
  );
  const user_id = useSelector((store) => store?.profileDetails?.id);
  const email = useSelector((store) => store?.profileDetails?.email);
  const role_type = useSelector((store) => store?.userSubscription?.role_type);

  const user_token = useSelector((store) => store?.authentication?.user_token);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const last_visited_certificate = useSelector(
    (store) => store?.userActivity?.last_visited_certificate
  );
  const redirect_type = useSelector(
    (store) => store?.userActivity?.redirect_type
  );
  const [selectedMskill, setSelectedMskill] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState(false);
  const [openModal, setOpenModal] = useState({
    value: false,
    name: "",
    type: "",
  });

  // const []
  
  const [deviceInfo, setDeviceInfo] = useState({
    is_android: false,
    browser_name: "default",
  });
  const isDesktop = window.innerWidth > 758 ? true : false;
  const openMobileModal = useSelector((store) => store?.appTheme?.blackOverlay);
  const [relatedSkills, setRelatedSkills] = useState([]);
  const [expandRelatedSkills, setExpandRelatedSkills] = useState(false);
  const [defaultRelatedSkills, setDefaultRelatedSkills] = useState([]);
  const [courseDetails, setCourseDetails] = useState({});
  const [slicedOutcomes, setSlicedOutComes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [isCurated, setIsCurated] = useState(false);
  const [buttonStates, setButtonStates] = useState(false);
  const Razorpay = useRazorpay();
  const first_name = useSelector((store) => store?.profileDetails?.first_name);
  const phone_number = useSelector(
    (store) => store?.profileDetails?.["phone-number"]
  );
  const name = useSelector((store) => store?.profileDetails?.name);
  const [unlockedCourses, setUnlockedCourses] = useState([]);
  const user_role = useSelector((store) => store?.userSubscription?.user_role);
  const [isBeta, setIsBeta] = useState(false);
  const [isUserSubscription , setIsUserSubscription] = useState(false);
  const userAuthenticateData = useSelector((store) => store?.personaliseCourse?.userAuthenticate);
  
  console.log('Friday' , isBeta , unlockedCourses?.includes(skill["skill-name"]) , unlockedCourses, skill["skill-name"])
  useEffect(() => {
    
    if(user_id){
      if(userAuthenticateData?.uid){
     

        dispatch(getUserCourseNames(userAuthenticateData?.uid , userAuthenticateData?.access_token , (res)=>{
          setUnlockedCourses(res?.['subject_names'])
        } , (err)=>{}))

     
      }
      else{
        dispatch(getPersonalizeUserData(email , (succesObj)=>{
          dispatch(getUserCourseNames(succesObj?.uid , succesObj?.access_token , (res)=>{
            setUnlockedCourses(res?.['subject_names'])
          } , (err)=>{}))
        },(erroObj)=>{}))
      }
    dispatch(
      getPersonaliseUnlockedCourses(
        email,
        (succesObj) => {
          setUnlockedCourses(succesObj);
        },
        (errorObj) => {}
      )
    );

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
      

    }, (erroObj)=>{}))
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
    Mixpanel.track(Constants.Mixpanel.MICROSKILL_LISTING_PAGE_VISIT);
    window.addEventListener("scroll", listenToScroll);
    if (searchParams.get("code")) {
      if (redirect_type === "certificate_share") {
        dispatch(
          getCertificateLink(
            last_visited_certificate.unique_certificate_id,
            "link",
            (link) => {
              dispatch(
                createLinkedinPost(
                  searchParams.get("code"),
                  LINKEDIN_REDIRECT_URI,
                  "Certificate",
                  "checkout this certificate that I got from Learntube",
                  link
                )
              );
            }
          )
        );
      } else if (redirect_type === "skill_certificate_share") {
        dispatch(
          getSkillCertificateLink(
            last_visited_certificate.unique_certificate_id,
            "image_png",
            (link) => {
              dispatch(
                createLinkedinPost(
                  searchParams.get("code"),
                  LINKEDIN_REDIRECT_URI,
                  "Certificate",
                  "checkout this certificate that I got from Learntube",
                  link,
                  (res) => {
                    toast.success("Your Certificate is Shared!!");
                  }
                )
              );
            }
          )
        );
      } else {
        dispatch(
          syncGoogleContacts(
            searchParams.get("code"),
            GOOGLE_REDIRECT_URI,
            (successObj) => {
              if (successObj.first_time) {
                toast.success("Successfully Imported Contacts!");
              } else {
                toast.success("Already Imported Contacts");
              }
            }
          )
        );
      }
    }
    if (searchParams.get("lt_code")) {
      dispatch(
        getXanoAuthTokenFromUrl("lt_code", searchParams.get("lt_code")),
        (successObj) => {
          if (successObj?.show_toast) {
            toast.error(successObj?.message);
          } else {
            toast.success("Logging in Please Wait");
          }
        }
      );
    }

    return () => window.removeEventListener("scroll", listenToScroll);
  }, []);

  useEffect(() => {
    dispatch(getUserActivity(user_id));
    dispatch(
      getDiscountByActivity(
        user_id,
        discountActivity.MSKILL_ENROLLED.type,
        (successObj) => {
          if (successObj !== null) {
            setDiscountForMskillEnroll((prev) => ({
              ...prev,
              open: true,
              data: successObj,
            }));
          }
        }
      )
    );
  }, []);

  useEffect(() => {
    dispatch(
      getTasks(skill_slug, (successObj) => {
        setTasks(successObj);
      })
    );
  }, []);

  const listenToScroll = () => {
    if (window.innerHeight + window.pageYOffset >= document.body.offsetHeight) {
      isVisible && setIsVisible(false);
    } else {
      setIsVisible(true);
    }
    // Get scrollY
    if (window.scrollY > 325) {
      setShowCardAtBottom(true);
    } else {
      setShowCardAtBottom(false);
    }
  };


  useEffect(()=>{
    if(isBeta === true && skill?.["skill-name"]){
  
        dispatch(
          getCustomCourse(
            name,
            email,
            phone_number,
            skill?.["skill-name"],
            (successObj) => {
              setCourseDetails({
                ...successObj,
                title: skill?.["skill-name"],
                type: "skill",
              });
              const subarrays = [];

              for (let i = 0; i < successObj?.outcome?.length; i += 3) {
                subarrays.push(successObj?.outcome?.slice(i, i + 2));
              }

              setSlicedOutComes(subarrays);
            },
            (errorObj) => {}
          )
        );
      
    }

  },[skill,isBeta])

  
  useEffect(() => {
    dispatch(editLastVisitedSkill(`/${course_slug}/${skill_slug}`));

    dispatch(
      getMSkills(
        skill_slug,
        user_id || 0,
        (data) => {
          setMSkills(data);
        },
        () => {
          navigate("/error");
        }
      )
    );
    dispatch(
      getSkill(
        user_id || 0,
        skill_slug,
        (data) => {
          setSkill(data);
     
          setSpinner(false);
          setSkillCrumb({
            path: `/${course_slug}/${skill_slug}`,
            name: data["skill-name"],
          });
          setCourseCrumb({
            path: `/${course_slug}`,
            name: data["course-name"].replace("Course", ""),
          });

          dispatch(
            getRelatedSkills(
              data?.id,
              (successObj) => {
                if (
                  successObj?.result === "success" &&
                  successObj?.data?.length > 0
                ) {
                  setRelatedSkills(successObj?.data?.slice(0, 3));
                  setDefaultRelatedSkills(successObj?.data);
                }
              },
              (errorObj) => {}
            )
          );
        },
        () => {
          navigate("/error");
        }
      )
    );

    // dispatch(
    //   getCourseById(course_slug, (courseData) => {
    //     setCourseCrumb({
    //       path: `/${course_slug}`,
    //       name: courseData['course-name'].replace('Course', ''),
    //     });
    //   })
    // );

    if (isUserEnrolled(course_slug, skill_slug)) {
      dispatch(
        getUserProgress(
          user_id,
          skill_slug,
          (data) => {
            setUserProgress(data);
            setSpinner(false);
          },
          () => {
            navigate("/error");
          }
        )
      );

      dispatch(
        getSkillProgress(
          user_id,
          skill_slug,
          (data) => {
            if (data?.progress === 100) {
              dispatch(
                createSkillCertificate(user_id, skill_slug, (successObj) => {
                  dispatch(
                    getSkillCertificateLink(
                      successObj?.unique_certificate_id,
                      "image_png"
                    )
                  );
                })
              );
            }
          },
          () => {
            navigate("/error");
          }
        )
      );
    }
    if (user_token) {
      dispatch(
        addedToWishlist(user_id, skill_slug, (res) => {
          if (res.addedToWishlist) setDisabled(true);
        })
      );
    }
    if (user_token) {
      dispatch(
        getEnrolledMSkills(user_id, skill_slug, (res) => {
          setEnrollMSkills(res.mskill_enrolled);
        })
      );
      dispatch(
        friendsLearningSkill(user_id, skill_slug, (successObj) => {
          setFriendLearningSkill(successObj);
        })
      );
      dispatch(
        otherfriendsLearningSkill(user_id, (successObj) => {
          setOtherFriendLearningSkill(successObj);
        })
      );
    }

    setReview("");
    setRating(0);
    setEndIdx(3);
    dispatch(
      perksSection(
        // 'photoshop-basic-course',
        skill_slug,
        (data) => {
          setPerks(data);
          setSkill((prev) => ({ ...prev, skill_perks: data }));
          const promise = new Promise((resolve, reject) => {
            let course_builders = data?.course_builders;

            let i = 0;
            let j = 0;

            while (i < course_builders?.length) {
              if (course_builders[i]?.is_featured === false) {
                i++;
              } else {
                let temp = course_builders[i];
                course_builders[i] = course_builders[j];
                course_builders[j] = temp;
                i++;
                j++;
              }
            }
            //console.log('testing' , course_builders);
            resolve(course_builders);
          });

          promise.then((res) => {
            console.log(res);
            setCourseBuilders(res);
          });
        },
        () => {
          navigate("/error");
        }
      )
    );

    dispatch(
      getMetaTags(
        // 'photoshop-basic-course',
        skill_slug,
        (data) => {
          setMetaTags(data);
        },
        () => {
          navigate("/error");
        }
      )
    );
    dispatch(
      getReviews(
        // 'photoshop-basic-course',
        skill_slug,
        (data) => {
          setReviews(data);
        },
        () => {
          navigate("/error");
        }
      )
    );

    return () => {
      setDisabled(false);
      setReview("");
      setRating(0);
      setEndIdx(3);
      setReviews([]);
      setMSkills([]);
    };
  }, [skill_slug]);

  useEffect(() => {
    calculateAvgRating();
  }, [skill, skill_slug]);

  console.log("Monday", relatedSkills);

  const getTotalLessons = () => {
    let totalLessons = 0;
    for (const item of mskills) {
      totalLessons += item["lessons_of_mskill"]?.length;
    }
    return totalLessons;
  };

  const isUserEnrolled = (course_slug, skill_slug) => {
    if (courses_enrolled?.length > 0) {
      const index = courses_enrolled.findIndex(
        (item) =>
          item.course_slug === course_slug && item.skill_slug === skill_slug
      );
      if (index < 0) return false;
      else return true;
    } else {
      return false;
    }
  };

  const userEnrollHandler = async (mskill_slug = "default") => {
    setEnrollSpinner(true);
    await dispatch(
      enrollSkill(skill_slug, mskill_slug, user_id, (res) => {
        setEnrollMSkills(res);
        setOpenModal((prev) => ({ ...prev, value: false }));
      })
    );
    await dispatch(
      getUserActivity(user_id, (successObj) => {
        setEnrollSpinner(false);
        Mixpanel.track(Constants.Mixpanel.SKILL_ENROLLED, {
          distinct_id: email,
        });
      })
    );
  };

  const getDiscount = async () => {
    await dispatch(
      getDiscountByActivity(
        user_id,
        discountActivity.MSKILL_ENROLLED.type,
        (successObj) => {
          console.log(successObj);
          if (successObj !== null) {
            setDiscountForMskillEnroll((prev) => ({
              ...prev,
              open: true,
              data: successObj,
            }));
          }
        }
      )
    );
  };

  const handleWishlist = (user_id, skill_slug) => {
    dispatch(
      addToWishlist(user_id, skill_slug, (res) => {
        setDisabled(true);
      })
    );
  };

  const removeFromWishlist = (user_id, skill_slug) => {
    dispatch(
      deleteFromWishlist(user_id, skill_slug, (res) => {
        setDisabled(false);
      })
    );
  };

  const calculateAvgRating = () => {
    if (reviews && reviews?.length) {
      const avgReview =
        reviews.reduce((acc, curr) => {
          return acc + curr.rating;
        }, 0) / reviews?.length;
      setAvgRating(Math.ceil(avgReview));
    } else {
      setAvgRating(4);
    }
  };

  const handleReviewSubmit = () => {
    if (rating === 0) {
      toast.info("Please provide a rating");

      return;
    } else if (review === "") {
      toast.info("Please fill review description");
      return;
    }
    if (hasUserGivenReview()) {
      toast.info("Review already submitted");
      return;
    }
    dispatch(
      addReview(user_id, skill_slug, review, rating, (res) => {
        const tempReview = [...reviews];
        tempReview.unshift(res);
        toast.info("Review submitted");
        setReviews(tempReview);
        setReview("");
        setRating(0);
      })
    );
  };
  const hasUserGivenReview = () => {
    if (reviews && reviews?.length) {
      const index = reviews.findIndex((item) => item.user_id === user_id);
      if (index < 0) return false;
      else return true;
    } else {
      return false;
    }
  };

  const handleMskillEnroll = async (mskill_slug, lessonId) => {
    dispatch(
      enrollMSkill(user_id, skill_slug, mskill_slug, (res) => {
        setEnrollMSkills([...enrollMSkills, res]);
      })
    );

    userEnrollHandler(mskill_slug);

    navigate(`../${course_slug}/${skill_slug}/${mskill_slug}/${lessonId}`);
  };

  const handleBetaMskillEnroll = async (mskill_slug, lessonId) => {
    dispatch(
      enrollMSkill(user_id, skill_slug, mskill_slug, (res) => {
        setEnrollMSkills([...enrollMSkills, res]);
      })
    );

    userEnrollHandler(mskill_slug);
    //window.location.href = `https://personalise.learntube.ai/welcome?email=${email}&skill_name=${encodeURIComponent(skillData['skill-name'])}`;
  };
  const responseCallback = async () => {
    await dispatch(editRedirectType("google_contacts"));
    window.location.href = `https://accounts.google.com/o/oauth2/auth?response_type=code&access_type=online&client_id=${XANO_GOOGLE_CLIENT_ID}&redirect_uri=${GOOGLE_REDIRECT_URI}&scope=https://www.googleapis.com/auth/userinfo.email+https://www.googleapis.com/auth/userinfo.profile+https://www.googleapis.com/auth/contacts.readonly&approval_prompt=auto`;
  };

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
               
                  //userEnrollHandler();
                  //getDiscount();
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
      {openMobileModal?.showModal === true &&
      openMobileModal?.is_closed === false ? (
        <LearnDrawer deviceInfo={deviceInfo} />
      ) : (
        <PricingBanner deviceInfo={deviceInfo} />
      )}
      {user_id && <ZohoSalesIQ />}
      {!user_id && <GoogleOneTapLogin />}
      <DynamicMeta
        title={metaTags?.meta_title}
        description={metaTags?.meta_description}
      />
      <div className="">
        <div
          className="bg-cover bg-center bg-no-repeat pt-8 pb-4"
          style={{ backgroundImage: `url('${Banner}')` }}
        >
          {courseCrumb && skillCrumb && (
            <div className="mb-4 pl-3  md:ml-6 md:mt-1">
              <Breadcrumb
                className={"text-lime-200"}
                crumbs={[{ path: "/", name: "Home" }, courseCrumb, skillCrumb]}
              />
            </div>
          )}
          <div className="container mx-auto flex w-full flex-col px-2 md:flex-row md:px-6 ">
            <div className="w-full text-white md:mr-12 md:w-2/3">
              <h1 className="text-2xl font-bold md:text-4xl">
                {skill?.["skill-name"]}
              </h1>
              <h2 className="mt-4 text-base md:text-lg">
                {skill?.["skill-description"]}
              </h2>
              <h2 className="mt-2 text-sm font-medium">
                {skill?.enrolled_user_prefix?.toString() +
                  skill?.["registered_students"]}{" "}
                Registered Students
              </h2>
              <div className="mt-1 flex">
                <Rate
                  rating={avgRating}
                  color={{ filled: "#FFD700", unfilled: "#fff" }}
                  count={5}
                  size={"sm"}
                  isReadOnly={true}
                />
                &nbsp;
                {Boolean(reviews?.length) && (
                  <span
                    className="cursor-pointer underline"
                    onClick={() => {
                      reviewRef.current.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    {reviews?.length} Reviews
                  </span>
                )}
              </div>
              <div className="mt-2 flex flex-row justify-start">
                <div className="mr-2">
                  <FontAwesomeIcon icon={faCalendarDay} />
                  &nbsp;Last updated{" "}
                  {new Date(skill?.["created_at"]).toLocaleDateString()}
                </div>
                {/* <div>
                  {' '}
                  <FontAwesomeIcon icon={faClosedCaptioning} />
                  &nbsp;English
                </div> */}
              </div>
            </div>

            {/* MOBILE ENROLL CARD */}
            <div
              className={` z-[9] mx-auto w-[100%]  border-2 shadow-lg lg:hidden ${
                showCardAtBottom ? "fixed   bottom-0 left-0 right-0 " : " mt-2"
              }   rounded  p-1 `}
              style={{ "z-index": "9 !important", background: "white" }}
            >
              <div className="  flex h-full  justify-between  overflow-hidden">
                <div className=" basis-[25%]  self-center overflow-clip  border-slate-300 pr-1 align-middle">
                  <LazyLoadImage
                    src={skill["skill_thumbnail"]}
                    width={"100%"}
                    alt=""
                    effect="blur"
                    className="mt-1 w-full rounded"
                    style={{
                      display: "block",
                      objectPosition: "center",
                      objectFit: "cover",
                    }}
                    placeholderSrc={"/img/skill-small.webp"}
                  />
                  {/* <img
                    className="object-fit h-[55px] w-full"
                    src={skill?.['skill_thumbnail']}
                    alt="skill"
                  /> */}
                </div>
                {user_token && isUserEnrolled(course_slug, skill_slug) && (
                  <div className="flex basis-[40%] flex-col justify-evenly px-1">
                    <h3 className="text-[10px]  font-bold text-[#0E0E0E] line-clamp-2">
                      {skill["lastplayed"]?.["lesson-name"]}
                    </h3>
                    {
                      <div className="w-24 text-[8px] font-bold text-[#3C78ED]">
                        {skill.progress >= 0 ? skill.progress : 0}% Completed
                        <Progressbar
                          progress={skill.progress >= 0 ? skill.progress : 0}
                          progressColor={"#3C78ED"}
                        />
                      </div>
                    }
                    <button
                      className="mr-1 rounded bg-[#FDBF48] py-2 px-1 text-center text-[10px] font-semibold shadow-lg hover:bg-[#eeb242] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-orange-200 disabled:bg-slate-200 md:text-base"
                      onClick={() => {
                        if (isBeta) {
                          if (unlockedCourses?.includes(skill["skill-name"])) {
                            window.location.href = `https://personalise.learntube.ai/welcome?email=${email}&skill_name=${encodeURIComponent(skill["skill-name"])}`;
                          } else if (
                            enrollMSkills?.length > 0
                          ) {
                            navigate(
                              `${skill.lastplayed.mskill_slug}/${skill.lastplayed.lesson_id}`
                            );
                          } else {
                            setOpenBetaModal(true);
                          }
                        } else {
                          navigate(
                            `${skill.lastplayed.mskill_slug}/${skill.lastplayed.lesson_id}`
                          );
                        }
                      }}
                    >
                      Continue Learning
                    </button>
                  </div>
                )}

                <div className=" mx-1 flex basis-[45%] flex-col items-center justify-around space-y-1 overflow-hidden bg-white ">
                  {enrollSpinner ? (
                    <Spinner
                      className={"flex w-full  items-center justify-center"}
                    />
                  ) : user_token ? (
                    <>
                      {isUserEnrolled(course_slug, skill_slug) && (
                        <>
                          <div className="h-[37px] w-[37px] text-center ">
                            <CircularProgressbar
                              value={
                                skill.skill_enrolled_details
                                  ?.total_enrolled_mskills
                              }
                              text={`${skill.skill_enrolled_details?.total_enrolled_mskills}/${skill.skill_enrolled_details?.total_mskills}`}
                              strokeWidth={9}
                              maxValue={
                                skill.skill_enrolled_details?.total_mskills
                              }
                              styles={buildStyles({
                                textSize: "30px",
                                pathTransitionDuration: 0.5,
                                // Colors
                                pathColor: `#0F94F4`,
                                textColor: "#0E76C0",
                                trailColor: "#E3ECFF",
                              })}
                            />
                          </div>
                          <span className="text-[8px] font-bold text-[#494949]">
                            {
                              skill.skill_enrolled_details
                                ?.total_enrolled_mskills
                            }{" "}
                            Micro Skills Enrolled
                          </span>
                        </>
                      )}
                      <button
                        disabled={isUserEnrolled(course_slug, skill_slug)}
                        className="mr-1 w-full rounded bg-[#FDBF48] py-2 px-1 text-center text-[10px] font-semibold shadow-lg hover:bg-[#eeb242] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-orange-200 disabled:bg-slate-200 md:text-base"
                        onClick={async () => {
                          await userEnrollHandler();
                          await getDiscount();
                          if (
                            isBeta &&
                            !unlockedCourses?.includes(skill["skill-name"]) &&
                            user_role != 4 &&
                            user_role != 6 && user_role!=2 && user_role!=3
                          ) {
                            //dispatch(fetchUnqiueUserUUID(name , email, phone_number ,title, (successObj)=>{
                            setOpenBetaModal(true);

                            // }, (errorObj)=>{}))
                          } else {
                            setOpenModal((prev) => ({
                              ...prev,
                              value: true,
                              type: "skill",
                              name: skill?.["skill-name"],
                            }));
                          }
                        }}
                      >
                        {isBeta
                          ? unlockedCourses?.includes(skill["skill-name"]) ||
                            isUserEnrolled(course_slug, skill_slug)
                            ? "Enrolled"
                            : user_role != 4 && user_role != 6 &&  user_role!=2 && user_role!=3
                            ? "Unlock"
                            : "Enroll free"
                          : isUserEnrolled(course_slug, skill_slug)
                          ? "Enrolled"
                          : "Enroll free"}
                      </button>
                      {!isBeta && !isUserEnrolled(course_slug, skill_slug) && (
                        <button
                          className="w-full rounded  border-2 border-[#FDBF48] py-2 px-1 text-center text-[10px] font-semibold shadow-lg focus:outline-none  focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-orange-200 disabled:bg-slate-200 md:text-base"
                          onClick={() =>
                            navigate(
                              `../${course_slug}/${skill_slug}/${mskills[0]?.mskill_slug}/${mskills[0]?.lessons_of_mskill[0]?.id}/new_user`
                            )
                          }
                        >
                          Explore Free Course
                        </button>
                      )}
                    </>
                  ) : (
                    <>
                      <button
                        className="mr-1 w-full rounded bg-[#FDBF48] py-2 px-1 text-center text-[10px] font-semibold shadow-lg hover:bg-[#eeb242] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-orange-200 disabled:bg-slate-200 md:text-base"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate("/login", { state: { from: location } });
                        }}
                      >
                        Login To Enroll
                      </button>
                      <button
                        className="w-full rounded  border-2 border-[#FDBF48] py-2 px-1 text-center text-[10px] font-semibold shadow-lg focus:outline-none  focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-orange-200 disabled:bg-slate-200 md:text-base"
                        onClick={() =>
                          navigate(
                            `../${course_slug}/${skill_slug}/${mskills[0]?.mskill_slug}/${mskills[0]?.lessons_of_mskill[0]?.id}/new_user`
                          )
                        }
                      >
                        Explore Free Course
                      </button>
                    </>
                  )}
                </div>

                {!isUserEnrolled(course_slug, skill_slug) && (
                  <button
                    className="basis-[30%] text-xs"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (user_token) {
                        disabled
                          ? removeFromWishlist(user_id, skill_slug)
                          : handleWishlist(user_id, skill_slug);
                      } else {
                        navigate("/login", { state: { from: location } });
                      }
                    }}
                  >
                    <FontAwesomeIcon
                      icon={disabled ? faHeart : farHeart}
                      className={`${
                        disabled
                          ? "animate-ping-short text-red-500"
                          : "text-black"
                      }`}
                      size="2xl"
                    />
                    <br />
                    Add to Wishlist
                  </button>
                )}
              </div>
              {!showCardAtBottom && (
                <div className="mt-2">
                  <ul className="flex justify-evenly text-[8px] font-bold">
                    <li>&#8226; {getTotalLessons()} Lessons</li>
                    <li>&#8226; {mskills?.length} Micro-Skills</li>
                    <li>&#8226; Certificate of completion</li>
                  </ul>
                </div>
              )}
            </div>

            {isVisible && (
              <div
                className="md:mb-15 ml-auto mt-2 mr-5  hidden h-[65%] w-full cursor-pointer overflow-y-auto md:fixed md:top-[18%] md:right-10 md:mt-0  md:w-1/4 lg:block"
                onClick={() =>
                  !user_token &&
                  navigate(
                    `../${course_slug}/${skill_slug}/${mskills[0]?.mskill_slug}/${mskills[0]?.lessons_of_mskill[0]?.id}/new_user`
                  )
                }
                style={{ marginTop: "4%" }}
              >
                <div className="flex h-full flex-col  overflow-hidden rounded-xl border-[1px]  border-slate-300 bg-white">
                  <div className="flex justify-center overflow-clip border-b-2 border-slate-300 align-middle">
                    <img
                      className="w-full object-cover"
                      src={skill?.["skill_thumbnail"]}
                      width={"100%"}
                      height={100}
                      alt="skill"
                    />
                  </div>
                  <div className="overflow-y-auto bg-white p-3">
                    <h2 className="truncate text-xl font-semibold text-gray-900">
                      {skill?.["skill-name"]}
                    </h2>
                    {enrollSpinner ? (
                      <Spinner
                        className={
                          "flex w-full scale-50 items-center justify-center"
                        }
                      />
                    ) : user_token ? (
                      <>
                        <button
                          disabled={
                            isUserEnrolled(course_slug, skill_slug) ||
                            (isBeta &&
                              unlockedCourses?.includes(skill["skill-name"]))
                          }
                          className="my-1 mr-1 w-full rounded bg-[#FDBF48] py-2 px-8 text-center text-[11px] font-semibold shadow-lg hover:bg-[#eeb242] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-orange-200 disabled:bg-slate-200 md:text-base"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();

                            if (
                              isBeta &&
                              !unlockedCourses?.includes(skill["skill-name"]) &&
                              user_role != 4 &&
                              user_role != 6  && user_role!=2 && user_role!=3
                            ) {
                              //dispatch(fetchUnqiueUserUUID(name , email, phone_number ,title, (successObj)=>{
                              setOpenBetaModal(true);

                              // }, (errorObj)=>{}))
                            } else {
                              setOpenModal((prev) => ({
                                ...prev,
                                value: true,
                                type: "skill",
                                name: skill?.["skill-name"],
                              }));
                            }
                          }}
                        >
                          {isBeta
                            ? unlockedCourses?.includes(skill["skill-name"]) ||
                              isUserEnrolled(course_slug, skill_slug)
                              ? "Enrolled"
                              : user_role != 4 && user_role != 6 && user_role!=2 && user_role!=3
                              ? "Unlock"
                              : "Enroll free"
                            : isUserEnrolled(course_slug, skill_slug)
                            ? "Enrolled"
                            : "Enroll free"}
                        </button>
                        {/* {!isUserEnrolled(course_slug, skill_slug) && (
                          <button
                            className="my-1 w-full  rounded border-2 border-[#FDBF48] py-2 px-8 text-center text-[11px] font-semibold shadow-lg  focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2  focus:ring-offset-orange-200 disabled:bg-slate-200 md:text-base"
                            onClick={() =>
                              navigate(
                                `../${course_slug}/${skill_slug}/${mskills[0]?.mskill_slug}/${mskills[0]?.lessons_of_mskill[0]?.id}/new_user`
                              )
                            }
                          >
                            Explore Free Course
                          </button>
                        )} */}
                        {!isUserEnrolled(course_slug, skill_slug) && (
                          <button
                            className="absolute top-0 right-0 m-3"
                            onClick={(e) => {
                              e.stopPropagation();
                              disabled
                                ? removeFromWishlist(user_id, skill_slug)
                                : handleWishlist(user_id, skill_slug);
                            }}
                          >
                            <FontAwesomeIcon
                              icon={faHeart}
                              className={`${
                                disabled
                                  ? "animate-ping-short text-red-500"
                                  : "text-white"
                              }`}
                              size="2xl"
                            />
                          </button>
                        )}
                      </>
                    ) : (
                      <>
                        <button
                          className="my-1 mr-1 w-full rounded bg-[#FDBF48] py-2 px-8 text-center text-[11px] font-semibold shadow-lg hover:bg-[#eeb242] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-orange-200 disabled:bg-slate-200 md:text-base"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate("/login", { state: { from: location } });
                          }}
                        >
                          Login To Enroll
                        </button>
                        {/* <button
                          className="my-1 w-full  rounded border-2 border-[#FDBF48] py-2 px-8 text-center text-[11px] font-semibold shadow-lg  focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2  focus:ring-offset-orange-200 disabled:bg-slate-200 md:text-base"
                          onClick={() =>
                            navigate(
                              `../${course_slug}/${skill_slug}/${mskills[0]?.mskill_slug}/${mskills[0]?.lessons_of_mskill[0]?.id}/new_user`
                            )
                          }
                        >
                          Explore Free Course
                        </button> */}
                      </>
                    )}
                    <div className="flex justify-between">
                      <div>
                        <h2 className="py-2 text-lg font-bold">
                          What You Get:
                        </h2>
                        <ul className="grid grid-cols-2 space-y-1 text-sm">
                          <li>
                            <span>&#8226; {getTotalLessons()} Lessons</span>
                          </li>
                          <li>
                            <span>&#8226; {mskills?.length} Micro-Skills</span>
                          </li>
                          <li>
                            <span>
                              &#8226;{" "}
                              {skill?.["registered_students"] < 1000 ? (skill?.enrolled_user_prefix?.toString() +
                                skill?.["registered_students"] ): skill?.["registered_students"]
                              }
                              Students
                            </span>
                          </li>
                          <li>
                            <span>&#8226; Certificate of completion</span>
                          </li>
                        </ul>
                      </div>
                      {Boolean(skill?.progress) && (
                        <div className="h-8 w-8 md:h-12 md:w-12">
                          <CircularProgressbar
                            value={skill.progress}
                            text={`${skill.progress}%`}
                            strokeWidth={9}
                            styles={buildStyles({
                              textSize: "30px",
                              pathTransitionDuration: 0.5,
                              // Colors
                              pathColor: `#68DF5B`,
                              textColor: "#000",
                              trailColor: "#d6d6d6",
                            })}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className=" container mx-auto  lg:mt-0">
          <div className=" flex w-full flex-col  px-4 pb-4 md:px-6 lg:w-2/3">
            <FriendsSection
              friendLearningSkill={friendLearningSkill}
              responseCallback={responseCallback}
              otherfriendLearningSkill={otherfriendLearningSkill}
            />
            <CourseSection
              mskills={mskills}
              userProgress={userProgress}
              skill={skill}
              enrollMSkills={enrollMSkills}
              handleMskillEnroll={handleMskillEnroll}
              tasks={tasks}
              setOpenModal={setOpenModal}
              setSelectedMskill={setSelectedMskill}
              setOpenBetaModal={setOpenBetaModal}
              setCourseDetails={setCourseDetails}
              setSlicedOutComes={setSlicedOutComes}
              unlockedCourses={unlockedCourses}
              isBetaUnlocked={unlockedCourses?.includes(skill["skill-name"])}
              isBeta={isBeta}
            />

            <div className="mt-4 flex w-full flex-col justify-between p-1 md:flex-row md:gap-3">
              <div
                className="cursor-pointer"
                onClick={() => {
                  dispatch(
                    getLeads({
                      user_id,
                      user_plan: role_type,
                      product_id: 3,
                      product_name: "LearnTubeX",
                      product_type: "subscription",
                      is_visit: false,
                    })
                  );
                  navigate("/pricing?type=annual");
                }}
              >
                <img
                  urlEndpoint="https://assets.learntube.ai/files/"
                  src={`https://assets.learntube.ai/files/skill_page/x_banner.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1669961261551`}
                  className="h-full w-full"
                  transformation={[
                    {
                      height: "60",
                      width: "60",
                    },
                  ]}
                />
              </div>
              <div
                className="mt-3 cursor-pointer md:mt-0"
                onClick={() => {
                  dispatch(
                    getLeads({
                      user_id,
                      user_plan: role_type,
                      product_id: 17,
                      product_name: "LearnTube Max",
                      product_type: "subscription",
                      is_visit: false,
                    })
                  );
                  navigate("/pricing?type=annual");
                }}
              >
                <img
                  urlEndpoint="https://assets.learntube.ai/files/"
                  src={`https://assets.learntube.ai/files/skill_page/max_banner.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1669961254105`}
                  className="h-full w-full"
                  transformation={[
                    {
                      height: "60",
                      width: "60",
                    },
                  ]}
                />
              </div>
            </div>
            {perks && Boolean(Object.keys(perks)?.length) && (
              <>
                <Suspense fallback={LazySpinner}>
                  {" "}
                  <LearningSection data={perks?.learnings_section} />
                </Suspense>
                <Suspense fallback={LazySpinner}>
                  {" "}
                  <CourseCreator data={courseBuilders} />
                </Suspense>
                <Suspense fallback={LazySpinner}>
                  {" "}
                  <CourseForSection
                    data={perks?.course_for}
                    industryFacts={perks?.industry_facts}
                  />
                </Suspense>
                <Suspense fallback={LazySpinner}>
                  {" "}
                  <Testimonial data={perks?.skill_testimonials} />
                </Suspense>
                <Suspense fallback={LazySpinner}>
                  {" "}
                  <Outcomes
                    companies={perks?.companies}
                    careerOutcomes={perks?.career_outcomes}
                    medianSalary={perks?.median_salary}
                  />
                </Suspense>
                <Suspense fallback={LazySpinner}>
                  {" "}
                  <FAQ data={perks?.skill_faqs} />
                </Suspense>
              </>
            )}
          </div>

          <div className="px-6 pb-4">
            {(Boolean(reviews?.length) ||
              isUserEnrolled(course_slug, skill_slug)) && (
              <h1
                className="py-2 text-2xl font-bold md:text-2xl"
                ref={reviewRef}
              >
                Student Feedback
              </h1>
            )}
            {isUserEnrolled(course_slug, skill_slug) && (
              <>
                <Rate
                  rating={rating}
                  color={{ filled: "#FFD700", unfilled: "#808080" }}
                  count={5}
                  size={"xl"}
                  onRating={(newValue) => {
                    // console.log(newValue);
                    setRating(newValue);
                  }}
                />

                <textarea
                  className="mt-4 w-full resize-none  rounded-md  border-2 border-[#DFDFDF]  p-4 md:w-2/3"
                  rows="5"
                  placeholder="Write your review here"
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                ></textarea>
                <button
                  onClick={handleReviewSubmit}
                  className="mt-2 block rounded border border-teal-600 bg-white py-2 px-4 font-semibold text-gray-800 shadow hover:bg-gray-100 disabled:bg-slate-300"
                  // disabled={hasUserGivenReview()}
                >
                  Submit Review{" "}
                </button>
              </>
            )}
          </div>
          {Boolean(reviews?.length) &&
            reviews
              .slice(0, Math.min(endIdx, reviews?.length))
              .map((review, id) => (
                <>
                  <div className="flex px-6 pb-4 md:w-2/3" key={id}>
                    <div className="mr-4">
                      {review.feedback_user?.profile_image ? (
                        <img
                          className="h-20 w-20 rounded-full "
                          width={80}
                          height={80}
                          src={review.feedback_user?.profile_image}
                          alt="profile"
                        />
                      ) : (
                        <FontAwesomeIcon
                          icon={faUserCircle}
                          size={"lg"}
                          className={"h-20 w-20 rounded-full"}
                        />
                      )}
                    </div>
                    <div className="flex w-4/5 flex-col">
                      <h2 className="text-md font-semibold">
                        {review.feedback_user?.name}
                      </h2>
                      <div className="flex">
                        <Rate
                          rating={review.rating}
                          color={{ filled: "#FFD700", unfilled: "#ededed" }}
                          count={5}
                          size={"sm"}
                          isReadOnly={true}
                        />
                        <span className="ml-2 text-sm text-gray-700">
                          {new Date(review?.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm">{review.feedback}</p>
                    </div>
                  </div>
                  <hr className="mx-8  md:w-2/3" />
                </>
              ))}
          {reviews?.length >= 3 && (
            <span
              className="my-2 mr-2 block  cursor-pointer p-2  text-right font-semibold text-[#129679] underline md:w-2/3"
              onClick={() => {
                if (endIdx >= reviews?.length) {
                  setEndIdx(3);
                } else {
                  setEndIdx((prevIdx) =>
                    Math.min(prevIdx + 3, reviews?.length)
                  );
                }
              }}
            >
              {endIdx >= reviews?.length
                ? reviews?.length === 3
                  ? ""
                  : "Hide"
                : "Show More"}
            </span>
          )}

          {relatedSkills?.length > 0 && (
            <div className="relative px-4 pb-4 md:px-6 lg:w-[70%]">
              <h1 className="py-2 text-2xl font-bold md:text-2xl ">
                Related Skills
              </h1>
              {expandRelatedSkills && (
                <button
                  className="absolute right-6 top-12 mb-2 mt-4 rounded bg-white px-2 md:right-10"
                  onClick={(e) => {
                    if (expandRelatedSkills) {
                      setRelatedSkills(defaultRelatedSkills?.slice(0, 3));
                      setExpandRelatedSkills((prev) => !prev);
                    } else {
                      setRelatedSkills(defaultRelatedSkills);
                      setExpandRelatedSkills((prev) => !prev);
                    }
                  }}
                >
                  <FontAwesomeIcon
                    icon={!expandRelatedSkills ? faExpandAlt : faCompressAlt}
                  />
                </button>
              )}
              <div
                className={`mt-2 grid grid-cols-3 gap-2 gap-y-4 rounded-t-lg bg-cn_green px-3 py-3 md:grid-cols-3 md:gap-6 md:px-6 md:pb-8 ${
                  expandRelatedSkills ? "pt-10 md:pt-12" : " md:pt-8"
                }`}
              >
                {relatedSkills?.map(function (skill, index) {
                  return (
                    <div className="relative flex flex-col justify-between rounded bg-white p-1">
                      <div
                        className={`relative flex flex-col items-center justify-center rounded bg-black`}
                      >
                        <LazyLoadImage
                          src={skill["skill_thumbnail"]}
                          alt=""
                          effect="blur"
                          className="mt-[10px] w-full self-center"
                          width={"100%"}
                          height={
                            window.innerWidth > 1536
                              ? "260px"
                              : window.innerWidth > 758
                              ? "240px"
                              : "80px"
                          }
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
                          <div className="absolute -bottom-3  flex w-[105px] flex-wrap rounded border bg-slate-50 pr-[1px] shadow-md    md:w-[280px]  md:rounded-lg md:p-1">
                            <p className="... ml-[2px] flex flex-wrap items-center truncate text-[5px] font-semibold md:ml-1 md:mt-1 md:text-xs ">
                              Course Co-created by{" "}
                            </p>

                            <img
                              className=" ml-1 h-5 w-10 rounded-full md:mx-1 md:h-10 md:w-16"
                              width={window.innerWidth > 758 ? "64px" : "40px"}
                              height={window.innerWidth > 758 ? "40px" : "20px"}
                              src={[
                                skill?.skill_perks?.course_builders?.find(
                                  (obj) => obj.is_featured === true
                                )?.creator_details?.[0]?.company_details?.[0]
                                  ?.company_image?.url,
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
                          <div className="z-99999 absolute -bottom-5 w-[100px] rounded border bg-slate-50 pr-[1px] shadow-md  md:w-[280px] md:rounded-lg md:pb-2">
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
                                    window.innerWidth > 758 ? "64px" : "32px"
                                  }
                                  height={
                                    window.innerWidth > 758 ? "64px" : "32px"
                                  }
                                  src={[
                                    skill?.skill_perks?.course_builders?.find(
                                      (obj) => obj.is_featured === true
                                    )?.creator_details?.[0]?.creator_image?.url,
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
                                    )?.creator_details?.[0]?.company_details)
                                      .length > 0 ? (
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
                                            (obj) => obj.is_featured === true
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
                      </div>

                      <h5
                        className={`mt-1v mt-[8px] h-8 overflow-hidden pt-5 text-center text-supertiny font-semibold  text-black md:h-auto ${
                          skill["skill-name"]?.split("").length < 40
                            ? "md:text-lg"
                            : "md:text-sm"
                        }`}
                      >
                        {skill["skill-name"]}
                      </h5>
                      <div className="my-2 flex w-full flex-col items-center justify-evenly md:flex-row">
                        <div className="my-1 flex w-4/5 items-center justify-between md:w-3/5 md:justify-center">
                          <div className="ml-1 flex scale-150">
                            <MicroskillIcon />
                          </div>
                          <p className="mx-2 whitespace-nowrap text-supertiny md:text-xs">
                            {skill?.mskill_count} Micro skills
                          </p>
                        </div>
                        <div className="flex w-4/5 items-center justify-between md:w-3/5 md:justify-center">
                          <FontAwesomeIcon icon={faPlayCircle} size="sm" />
                          <p className="mx-2 whitespace-nowrap text-supertiny md:text-xs">
                            {skill?.lesson_count} Lessons
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (user_id) {
                            // console.log('Monday' ,`/${skill?.["course_slug"]}/${skill?.['skill_slug']}/` )
                            navigate(
                              `/${skill?.["course_slug"]}/${skill?.["skill_slug"]}`
                            );
                          } else navigate("/login");
                        }}
                        className="mt-2 inline-block w-full self-baseline rounded bg-orange-400 p-2 text-xs font-medium uppercase leading-tight text-white shadow-md transition duration-150 ease-in-out md:px-3 md:py-2.5 md:text-sm md:hover:bg-yellow-400 md:hover:text-black md:hover:shadow-lg md:focus:shadow-lg md:focus:outline-none md:focus:ring-0 md:active:bg-orange-800 md:active:shadow-lg"
                      >
                        Explore
                      </button>
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center justify-center rounded-b-lg bg-cn_green">
                {defaultRelatedSkills?.length > 3 && (
                  <button
                    className="mb-2 mt-4 rounded bg-white px-2"
                    onClick={(e) => {
                      if (expandRelatedSkills) {
                        setRelatedSkills(defaultRelatedSkills?.slice(0, 3));
                        setExpandRelatedSkills((prev) => !prev);
                      } else {
                        setRelatedSkills(defaultRelatedSkills);
                        setExpandRelatedSkills((prev) => !prev);
                      }
                    }}
                  >
                    <FontAwesomeIcon
                      icon={!expandRelatedSkills ? faExpandAlt : faCompressAlt}
                    />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      <DiscountModal
        openDiscountModal={discountForMskillEnroll.open}
        setDiscountModal={setDiscountForMskillEnroll}
        modalData={discountForMskillEnroll.data}
        modalType={discountActivity.MSKILL_ENROLLED}
      />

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
                    userEnrollHandler();
                    getDiscount();
                  } else {
                    handleMskillEnroll(
                      selectedMskill.mskill_slug,
                      selectedMskill?.lessons_of_mskill[0]?.id
                    );
                  }
                }}
              >
                Standard Course
              </button>
              <button
                className="ml-1 w-[50%] whitespace-nowrap rounded-lg border-2 border-[#13B284] bg-[#13B284] py-2 px-2 font-montserrat text-[14px] font-semibold text-white md:py-2 md:px-4  md:text-[16px]"
                onClick={(e) => {
                  window.open(
                    `https://personalise.learntube.ai?skill_slug=${openModal?.name}&utm_source=skillsListingPage&utm_medium=enroll`,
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
              {slicedOutcomes?.length > 0 && <div className="text-[16px] font-semibold md:text-[20px] ">
                What Will You Learn?
              </div>}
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
              { <div className="mt-1 flex items-center justify-center text-[12px] font-medium">
                <div className="mr-1">Buy @ ₹299</div>
                <div className="text-[#E06064] line-through">₹999</div>
              </div>}
            </div>
          </div>
        </Dialog>
      )}
    </>
  );
};
export default MSkillListingPage;
