import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  getLessonData,
  getSkillProgress,
} from "../../redux/actions/contentPayer";
import { getCourseById } from "../../redux/actions/courses";
import { getSkill } from "../../redux/actions/skills";
import { Mixpanel } from "../../config/Mixpanel";
import Constants from "../../common/constants";
import Progressbar from "../../components/Progressbar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlayCircle } from "@fortawesome/free-solid-svg-icons";
import { getMSkills } from "../../redux/actions/skills";
import { getLastPlayedLesson } from "../../redux/actions/userActivity";
import { fetchIsUserFromBetaProduct } from "../../redux/actions/personaliseCourse";
import "./ContinueLearningCss.css";
import {
  fetchPersonalisedCurationStatus,
  fetchPersonalisedLessonDetails,
  fetchPersonalisedRazorpayStatus,
  fetchUnpaidCourseUUID,
  generatePersonalisedOrderID,
  getAllPersonalizeCourses,
  getPersonalizeUserData,
  getUserPurchaseDetails,
  getUserUUid,
} from "../../redux/actions/personalize";
import { IKImage } from "imagekitio-react";
import { Dialog } from "@headlessui/react";
import { RAZORPAY_KEY } from "../../config/api_config";
import Slider from "react-slick";
import useRazorpay from "react-razorpay";
import { SET_USER_PERSONALISE_COURSE } from "../../redux/actions/types";
import { toast } from "react-toastify";

const PlaceHolder = () => {
  return (
    <div className="mx-auto w-full rounded border border-teal-600 p-2 shadow">
      <div className="flex animate-pulse space-x-4">
        <div className="h-20 w-20 rounded-full bg-slate-700"></div>
        <div className="flex-1 space-y-6 py-1">
          <div className="h-4 rounded bg-slate-700"></div>
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2 h-4 rounded bg-slate-700"></div>
              <div className="col-span-1 h-4 rounded bg-slate-700"></div>
            </div>
            <div className="h-4 rounded bg-slate-700"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
const features = [
  "Industry Recognised Certifications",
  "Practical Projects & Assessments",
  "Live Doubt Solving",
  "Interview Training & Feedback",
  "Lifetime Access",
];

const ContinueLearningSection = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isPersonalisedUser, setIsPersonalisedUser] = useState(null);
  const user_id = useSelector((store) => store?.profileDetails?.id);
  const email = useSelector((store) => store?.profileDetails?.email);
  const [currentSkill, setCurrentSkill] = useState(null);
  const [currentLessonToBeWatched, setCurrentLessonToBeWatched] =
    useState(null);
  const continueLearningLesson = useSelector(
    (store) => store?.userActivity?.user_continue_learning
  );
  const userPersonalizeCourses = useSelector(
    (store) => store?.personaliseCourse?.userPersonalisedCourses
  );
  const [showPersonalizeCourse, setShowPersonalizeCourse] = useState(null);
  const [userPersonaliseContinueCourse, setUserPersonaliseContinueCourse] =
    useState({
      course_name: "",
      first_lesson_slug: "",
      thumbnail: "",
      course_progress: 0,
      is_under_curation: false,
      is_locked: false,
    });
  const [openModal, setOpenModal] = useState(false);
  const [userPersonalizeData, setUserPersonalizeData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const first_name = useSelector((store) => store?.profileDetails?.first_name);
  const [slicedOutcomes, setSlicedOutComes] = useState([]);
  const [isOld, setIsOld] = useState(null);
  const Razorpay = useRazorpay();
  const unlockedPersonalisedCoursesList = useSelector(
    (store) => store?.personaliseCourse?.userUnlockedPersonalisedCourses
  );
  const subscriptionType = useSelector(
    (store) => store?.userSubscription?.role_type
  );
  const personaliseRoles = ["x", "max"];

  const isLocked = () => {
    if (personaliseRoles?.includes(subscriptionType)) {
      if (userPersonaliseContinueCourse?.is_locked) {
        return true;
      } else {
        return false;
      }
    } else {
      if (userPersonaliseContinueCourse?.is_locked) {
        return true;
      } else {
        if (!unlockedPersonalisedCoursesList?.includes(userPersonaliseContinueCourse?.course_name)) {
          return true;
        }
        return false;
      }
    }
  };

  const isRedeem = () => {
    if (userPersonaliseContinueCourse?.is_locked) {
      return true;
    } else {
      return false;
    }
  };

  const getOrderStatusSuccess = (response, succesObj) => {
    console.log(">>>successData<<<", response);
    dispatch(
      fetchPersonalisedRazorpayStatus(
        userPersonalizeData?.uid || userPersonalizeData?.uuid,
        response?.razorpay_payment_id,
        response?.razorpay_order_id,
        false,
        response?.razorpay_signature,
        {},
        userPersonalizeData?.access_token,
        (succesObj) => {
          setIsLoading(false);
          dispatch(
            fetchPersonalisedCurationStatus(
              userPersonalizeData?.user_name || userPersonalizeData?.name,
              userPersonalizeData?.uid || userPersonalizeData?.uuid,
              email,
              userPersonaliseContinueCourse?.course_name,
              userPersonaliseContinueCourse?.course_difficulty,
              userPersonaliseContinueCourse?.is_curation,
              succesObj?.uuid,
              userPersonalizeData?.access_token,
              () => {
                // setIsPaymentModalVisible(false);
                //successPaymentCallback(skillMetaData?.course_name);
                window.location.reload();
                setIsLoading(false);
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
  const spinner = () => {
    return (
      <div
        className={`mr-1 h-4  w-4 animate-spin rounded-full border-2 border-white border-t-transparent`}
      ></div>
    );
  };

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

  const getOrderStatusFailure = (errorData) => {
    console.log(errorData);
    dispatch(
      fetchPersonalisedRazorpayStatus(
        userPersonalizeData?.uid,
        errorData?.error?.metadata?.payment_id,
        errorData?.error?.metadata?.order_id,
        true,
        "",
        { ...errorData?.error },
        userPersonalizeData?.access_token
      ),
      (succesObj) => {
        setIsLoading(false);
      },
      (errorObj) => {
        setIsLoading(false);
      }
    );
  };

  const onUnlockCourse = (callback) => {
    try {
      setIsLoading(true);

      dispatch(
        fetchUnpaidCourseUUID(
          userPersonalizeData?.uid || userPersonalizeData?.uuid,
          userPersonaliseContinueCourse?.course_name,
          userPersonaliseContinueCourse?.is_curation,
          userPersonalizeData?.access_token,
          (successData) => {
            dispatch(
              generatePersonalisedOrderID(
                successData?.course_uuid,
                299,
                // PERSONALISED_COURSE_PRICING, // TODO: Uncomment this
                "Personalised Course",
                userPersonalizeData?.access_token,
                (successObj) => {
                  setUserPersonalizeData((prev) => ({
                    ...prev,
                    course_uid: successObj?.uid,
                  }));
                  const options = {
                    key: RAZORPAY_KEY,
                    amount: `${299 * 100}`,
                    currency: "INR",
                    name: `Personalised ${userPersonaliseContinueCourse?.course_name} Course`,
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
                      contact:
                        userPersonalizeData?.user_phone ||
                        userPersonalizeData?.phone_number,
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
          },
          (errorObj) => {
            // setIsCreatingOrder(false);
            setIsLoading(false);
            console.log(">>>error fetchUnpaidCourseUUID<<<", errorObj);
          }
        )
      );
    } catch (error) {
      console.log(">>>error onUnlockCourse<<<", error);
    }
  };
  useEffect(() => {
    if (currentLessonToBeWatched) {
      if (
        new Date().getTime() - currentLessonToBeWatched?.last_played_at >
        172800000
      ) {
        setIsOld(true);
      } else {
        setIsOld(false);
      }
    } else {
      setIsOld(false);
    }
    
    dispatch(
      getPersonalizeUserData(
        email,
        (succesObj) => {
          setUserPersonalizeData(succesObj);
        },
        (errorObj) => {}
      )
    );

    const filterCourseArray = userPersonalizeCourses;
    if (filterCourseArray) {
      setShowPersonalizeCourse(true);
      const continueCourse = filterCourseArray?.[filterCourseArray?.length - 1];
      setUserPersonaliseContinueCourse(continueCourse);
      setCurrentLessonToBeWatched(continueLearningLesson?.data?.[0]);
    } else {
      setShowPersonalizeCourse(false);
      setCurrentLessonToBeWatched(continueLearningLesson?.data?.[0]);
    }
  }, [userPersonalizeCourses]);

  useEffect(() => {
    if (userPersonaliseContinueCourse?.course_outcomes?.length > 0) {
      const subarrays = [];

      for (
        let i = 0;
        i < userPersonaliseContinueCourse?.course_outcomes?.length;
        i += 3
      ) {
        subarrays.push(
          userPersonaliseContinueCourse?.course_outcomes?.slice(i, i + 2)
        );
      }

      setSlicedOutComes(subarrays);
    }
  }, [user_id, userPersonaliseContinueCourse]);

  useEffect(() => {
    currentLessonToBeWatched &&
      dispatch(
        getSkillProgress(
          user_id || 0,
          currentLessonToBeWatched["skill_slug"],
          (data) => {
            setCurrentSkill(data);
          }
        )
      );
  }, [currentLessonToBeWatched]);

  console.log("personalize", showPersonalizeCourse);
  console.log("current", currentLessonToBeWatched);
  console.log("isOld", isOld);

  if (showPersonalizeCourse === null && !currentLessonToBeWatched) {
    return <></>;
  } else if (showPersonalizeCourse && (isOld || !currentLessonToBeWatched)) {
    return (
      <div
        className="mt-1 cursor-pointer md:mt-2"
        onClick={(e) => {
          Mixpanel.track(
            Constants.Mixpanel.CONTINUE_LEARNING_PERSONALIZE_CLICK,
            {
              distinct_id: email,
            }
          );
          if (
            !userPersonaliseContinueCourse?.is_under_curation &&
            userPersonaliseContinueCourse?.is_locked === false
          ) {
            window.open(
              `https://personalise.learntube.ai/welcome?email=${email}&skill_name=${encodeURIComponent(userPersonaliseContinueCourse?.course_name)}&utm_source=personalize-continueLearning-homePage&utm_medium=continue-learning`,
              "_blank"
            );
          } else if (personaliseRoles?.includes(subscriptionType)) {
            if (isRedeem()) {
              dispatch(
                fetchUnpaidCourseUUID(
                  userPersonalizeData?.uid || userPersonalizeData?.uuid,
                  userPersonaliseContinueCourse?.course_name,
                  userPersonaliseContinueCourse?.is_curation,
                  userPersonalizeData?.access_token,
                  (successData) => {
                    dispatch(
                      fetchPersonalisedCurationStatus(
                        userPersonalizeData?.user_name ||
                          userPersonalizeData?.name,
                        userPersonalizeData?.uid || userPersonalizeData?.uuid,
                        email,
                        userPersonaliseContinueCourse?.course_name,
                        userPersonaliseContinueCourse?.course_difficulty,
                        userPersonaliseContinueCourse?.is_curation,
                        successData?.course_uuid,
                        userPersonalizeData?.access_token,
                        () => {
                          toast.success(
                            "Preparing your Personalised course!.Check back in later or refresh the screen"
                          );

                          dispatch(
                            getPersonalizeUserData(
                              email,
                              (succesObj) => {
                                if (!succesObj?.Error) {
                                  setUserPersonalizeData(succesObj);
                                  dispatch(
                                    getAllPersonalizeCourses(
                                      succesObj?.uid,
                                      succesObj?.access_token,
                                      (result) => {
                                        dispatch({
                                          type: SET_USER_PERSONALISE_COURSE,
                                          payload: result,
                                        });
                                      },
                                      (err) => {
                                        toast.error(err);
                                      }
                                    )
                                  );

                                  // dispatch(
                                  //   getUserPurchaseDetails(
                                  //     email,
                                  //     succesObj?.access_token,
                                  //     (succesObj) => {
                                  //       setUserPurchaseData(succesObj);
                                  //     },
                                  //     (error) => {
                                  //       toast.error(error);
                                  //     }
                                  //   )
                                  // );
                                } else {
                                  dispatch(
                                    getUserUUid(
                                      email,
                                      (succesObj) => {
                                        setUserPersonalizeData(succesObj);
                                        if (succesObj) {
                                          console.log("print", succesObj);
                                          dispatch(
                                            getAllPersonalizeCourses(
                                              succesObj?.uuid,
                                              succesObj?.access_token,
                                              (result) => {
                                                if (result)
                                                  dispatch({
                                                    type: SET_USER_PERSONALISE_COURSE,
                                                    payload: result,
                                                  });
                                                else
                                                  dispatch({
                                                    type: SET_USER_PERSONALISE_COURSE,
                                                    payload: [],
                                                  });
                                              },
                                              (err) => {
                                                dispatch({
                                                  type: SET_USER_PERSONALISE_COURSE,
                                                  payload: [],
                                                });
                                                toast.error(err);
                                              }
                                            )
                                          );
                                        } else {
                                          dispatch({
                                            type: SET_USER_PERSONALISE_COURSE,
                                            payload: [],
                                          });
                                        }
                                      },
                                      (errorObj) => {}
                                    )
                                  );
                                }
                              },
                              (errorObj) => {
                                toast.error(errorObj);
                              }
                            )
                          );
                        },
                        (errorObj) => {
                          // setIsCourseRedeeming(false);
                        }
                      )
                    );
                  },
                  (errorObj) => {}
                )
              );
            } else {
              window.open(
                `https://personalise.learntube.ai/welcome?email=${email}&skill_name=${encodeURIComponent(userPersonaliseContinueCourse?.course_name)}&utm_source=personalize-homePage&utm_medium=unlocked-course`,
                "_blank"
              );
            }
          } else if (userPersonaliseContinueCourse?.is_locked) {
            setOpenModal(true);
          }
        }}
      >
        <div
          className="flex w-full flex-col rounded md:flex-row  personalize-box-shadow"
          
        >
          {userPersonaliseContinueCourse?.thumbnail?.length > 0 ? (
            <img
              className="h-full w-full rounded-lg md:h-52 md:w-52"
              loading="eager"
              src={userPersonaliseContinueCourse?.thumbnail?.replace(
                "default",
                "maxresdefault"
              )}
              alt="Skill Img"
              width={window.innerWidth > 758 ? "208px" : "100%"}
              height={window.innerWidth > 758 ? "208px" : "100%"}
            />
          ) : (
            <object
              type="image/svg+xml"
              data="/stocksvgs/graphicDesign.svg"
              loading="eager"
              className="m-3 h-52 w-52"
              width={window.innerWidth > 758 ? "208px" : "100%"}
              height={window.innerWidth > 758 ? "208px" : "100%"}
            ></object>
          )}
          <div className="flex w-full flex-col items-center justify-between rounded py-3 px-2 shadow-2xl">
            <div className="justify-left flex w-full items-center">
              <div className="mx-3 w-full">
                <p className="mb-3 text-supertiny font-semibold text-gray-400">
                  Personalise Course
                </p>
                {!userPersonaliseContinueCourse?.is_under_curation && (
                  <small className="text-base font-bold leading-3 text-gray-600 md:text-base">
                    <FontAwesomeIcon icon={faPlayCircle} className="mr-3" />
                    {userPersonaliseContinueCourse?.first_lesson_slug?.replaceAll(
                      "_",
                      " "
                    )}
                  </small>
                )}
                <p className="text-lg font-bold text-black md:text-2xl">
                  {userPersonaliseContinueCourse?.course_name}
                </p>
                {userPersonaliseContinueCourse?.is_under_curation ? (
                  <p className="my-2 text-sm font-bold text-[#2B63CE]">
                    Course Under Curation
                  </p>
                ) : userPersonaliseContinueCourse?.is_locked ? (
                  <p className="my-2 flex items-end justify-start gap-2 text-sm font-bold text-[#2B63CE]">
                    {" "}
                    <img
                      urlEndpoint="https://assets.learntube.ai/files/"
                      src="https://assets.learntube.ai/files/Learntube/Group%2010095.svg?updatedAt=1705567469871"
                      className=""
                      transformation={[
                        {
                          height: "50",
                          width: "50",
                        },
                      ]}
                    />
                    Course is Locked
                  </p>
                ) : (
                  <p className="my-2 text-sm font-bold text-[#2B63CE]">
                    {userPersonaliseContinueCourse?.course_progress}% Completed
                  </p>
                )}

                {userPersonaliseContinueCourse?.is_under_curation ? (
                  <div class="h-1.5 w-full overflow-hidden bg-sky-100">
                    <div class="progress left-right h-full w-full bg-[#007bff]"></div>
                  </div>
                ) : (
                  <Progressbar
                    progress={userPersonaliseContinueCourse?.course_progress}
                    progressColor={"#3C78ED"}
                  />
                )}
              </div>
            </div>

            <button
              className="mt-4 self-center rounded bg-[#FDBF48] px-4 py-1.5 font-bold shadow-lg disabled:bg-gray-300 md:self-end"
              disabled={userPersonaliseContinueCourse?.is_under_curation}
            >
              {userPersonaliseContinueCourse?.is_under_curation
                ? "Continue Learning"
                : personaliseRoles?.includes(subscriptionType)
                ? userPersonaliseContinueCourse?.is_locked
                  ? "Redeem Course Now"
                  : "Unlock Course Now"
                : userPersonaliseContinueCourse?.is_locked
                ? "Unlock Course Now"
                : "Continue Learning"}
            </button>
          </div>
        </div>
        {openModal && (
          <Dialog
            open={openModal}
            onClose={() => setOpenModal(false)}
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
                className="w-[232px]"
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
                On {userPersonaliseContinueCourse?.course_name}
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
                  {isLoading ? spinner() : "Unlock Personalise Course"}
                </button>
                <div className="mt-1 flex items-center justify-center text-[12px] font-medium">
                  <div className="mr-1">Buy @ ₹299</div>
                  <div className="text-[#E06064] line-through">₹999</div>
                </div>
              </div>
            </div>
          </Dialog>
        )}
      </div>
    );
  } else {
    if (currentLessonToBeWatched) {
      return (
        <div
          className="mt-1 cursor-pointer md:mt-2"
          onClick={(e) => {
            Mixpanel.track(Constants.Mixpanel.CONTINUE_LEARNING_CLICK, {
              distinct_id: email,
            });
            navigate(
              `/${currentLessonToBeWatched?.course_slug}/${currentLessonToBeWatched?.skill_slug}/${currentLessonToBeWatched?.mskill_slug}/${currentLessonToBeWatched?.id}`
            );
          }}
        >
          {/* <div className="w-full md:flex border border-2 border-teal-600 cursor-pointer md:hover:shadow-2xl rounded">
                        <div className="h-32 md:h-auto md:w-56 flex-none text-center overflow-hidden bg-white flex justify-center" title="Skill">
                            {
                                currentLesson?.["lesson_videoThumbnail"] ?
                                    <img className="h-auto md:h-auto w-full" src={currentLesson?.["lesson_videoThumbnail"]} alt="Skill Img" />
                                    :
                                    <object type="image/svg+xml" data="/stocksvgs/graphicDesign.svg" className="h-32 w-36 m-3"></object>
                            }
                        </div>
                        <div className="bg-neutral-100 p-5 flex flex-col justify-between leading-normal w-full">
                            <div className="">
                                <p className="text-black font-bold mb-1 text-lg">{currentLesson?.["lesson_number"]}. {currentLesson?.["lesson-name"]}</p>
                                <div className="text-black font-bold text-xs text-teal-600">{currentCourse?.["course-name"]}</div>
                                <p className="text-gray-500 font-bold text-xs">{currentSkill?.["skill-name"]}</p>
                                <p className="text-black mt-12 font-bold text-xs">Updated February 2022</p>
                            </div>
                        </div>
                    </div> */}
          <div
            className="flex w-full flex-col rounded md:flex-row lesson-box-shadow"
          >
            {currentLessonToBeWatched?.["lesson_videoThumbnail"] ? (
              <img
                className="h-full w-full rounded-lg md:h-52 md:w-52"
                loading="eager"
                src={currentLessonToBeWatched?.[
                  "lesson_videoThumbnail"
                ]?.replace("default", "maxresdefault")}
                alt="Skill Img"
                width={window.innerWidth > 758 ? "208px" : "100%"}
                height={window.innerWidth > 758 ? "208px" : "100%"}
              />
            ) : (
              <object
                type="image/svg+xml"
                data="/stocksvgs/graphicDesign.svg"
                loading="eager"
                className="m-3 h-52 w-52"
                width={window.innerWidth > 758 ? "208px" : "100%"}
                height={window.innerWidth > 758 ? "208px" : "100%"}
              ></object>
            )}
            <div className="flex w-full flex-col items-center justify-between rounded py-3 px-2 shadow-2xl">
              <div className="justify-left flex w-full items-center">
                <div className="mx-3 w-full">
                  <p className="mb-3 text-supertiny font-semibold text-gray-400">{`${currentLessonToBeWatched?.["course-name"]} > ${currentLessonToBeWatched?.["skill-name"]}`}</p>
                  <small className="text-base font-bold leading-3 text-gray-600 md:text-base">
                    <FontAwesomeIcon icon={faPlayCircle} className="mr-3" />
                    {currentLessonToBeWatched["lesson-name"]}
                  </small>
                  <p className="text-lg font-bold text-black md:text-2xl">
                    {currentLessonToBeWatched?.["mSkill-name"]}
                  </p>
                  <p className="my-2 text-sm font-bold text-[#2B63CE]">
                    {currentSkill?.progress}% Completed
                  </p>
                  <Progressbar
                    progress={currentSkill?.progress}
                    progressColor={"#3C78ED"}
                  />
                </div>
              </div>
              <button className="mt-4 self-center rounded bg-[#FDBF48] px-4 py-1.5 font-bold shadow-lg md:self-end">
                Continue Learning
              </button>
            </div>
          </div>
        </div>
      );
    } else {
      return <PlaceHolder />;
    }
  }
};

export default ContinueLearningSection;
