import React, { useEffect, useState } from "react";
import SearchBar from "./SearchBar";
import { IKImage } from "imagekitio-react";
import {
  fetchPersonalisedCurationStatus,
  fetchPersonalisedRazorpayStatus,
  fetchUnpaidCourseUUID,
  generatePersonalisedOrderID,
  getAllPersonalizeCourses,
  getCustomCourse,
  getPersonaliseUnlockedCourses,
  getPersonalizeUserData,
  getUserCourseNames,
  getUserPurchaseDetails,
  getUserUUid,
} from "../../../redux/actions/personalize";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import Slider from "react-slick";

import "../index.css";
import { Dialog } from "@headlessui/react";
import { RAZORPAY_KEY } from "../../../config/api_config";
import useRazorpay from "react-razorpay";
import { FidgetSpinner } from "react-loader-spinner";
import Spinner from "../../../components/Spinner";
import {
  SET_USER_PERSONALISE_COURSE,
  SET_USER_UNLOCKED_PERSONALISE_COURSES,
} from "../../../redux/actions/types";
import PersonaliseCards from "./PersonaliseCards";

const Personalise = ({ dropdownResult, setDropdownResult }) => {
  const dispatch = useDispatch();
  const email = useSelector((store) => store?.profileDetails?.email);
  const [userPersonalizeData, setUserPersonalizeData] = useState({});
  const [userAllPersonalizeCourses, setUserAllPersonalizeCourses] =
    useState(null);
  const [userPurchaseData, setUserPurchaseData] = useState({});
  const [openModal, setOpenModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState({});
  const first_name = useSelector((store) => store?.profileDetails?.first_name);
  const [slicedOutcomes, setSlicedOutComes] = useState([]);
  const user_id = useSelector((store) => store?.profileDetails?.id);
  const [isError, setIsError] = useState(false);
  const userPersonalizeCourses = useSelector(
    (store) => store?.personaliseCourse?.userPersonalisedCourses
  );
  const [isUserSubscription , setIsUserSubscription] = useState(false);
  const userAuthenticateData = useSelector((store) => store?.personaliseCourse?.userAuthenticate);
  console.log('data' , userAllPersonalizeCourses);
  
  const testimonials = [
    "https://ik.imagekit.io/238r9emirjj/Learntube/Group%2010111.png?updatedAt=1705910940053",
    "https://ik.imagekit.io/238r9emirjj/Learntube/Group%2010109.png?updatedAt=1705910940062",
    "https://ik.imagekit.io/238r9emirjj/Learntube/Group%2010113.png?updatedAt=1705910940058",
    "https://ik.imagekit.io/238r9emirjj/Learntube/Group%2010112.png?updatedAt=1705910940027",
    "https://ik.imagekit.io/238r9emirjj/Learntube/Group%2010114.png?updatedAt=1705910939937",
    "https://ik.imagekit.io/238r9emirjj/Learntube/Group%2010104.png?updatedAt=1705910927098",
    "https://ik.imagekit.io/238r9emirjj/Learntube/Group%2010106.png?updatedAt=1705910927101",
    "https://ik.imagekit.io/238r9emirjj/Learntube/Group%2010102.png?updatedAt=1705910927094",
    "https://ik.imagekit.io/238r9emirjj/Learntube/Group%2010105.png?updatedAt=1705910927011",
    "https://ik.imagekit.io/238r9emirjj/Learntube/Group%2010107.png?updatedAt=1705910927009",
    "https://ik.imagekit.io/238r9emirjj/Learntube/Group%2010122.png?updatedAt=1706858076798",
    "https://ik.imagekit.io/238r9emirjj/Learntube/Group%2010103.png?updatedAt=1705910926934",
    "https://ik.imagekit.io/238r9emirjj/Learntube/Group%2010099.png?updatedAt=1705910926911",
    "https://ik.imagekit.io/238r9emirjj/Learntube/Group%2010098.png?updatedAt=1705910926833",
  ];

  const features = [
    "Industry Recognised Certifications",
    "Practical Projects & Assessments",
    "Live Doubt Solving",
    "Interview Training & Feedback",
    "Lifetime Access",
  ];
  const Razorpay = useRazorpay();
  const [isLoading, setIsLoading] = useState(false);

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
              selectedCourse?.course_name,
              selectedCourse?.course_difficulty,
              selectedCourse?.is_curation,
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
  console.log("print1", selectedCourse);
  const onUnlockCourse = (callback) => {
    try {
      setIsLoading(true);
      if(isUserSubscription){
        dispatch(
          getCustomCourse(
            userPersonalizeData?.user_name || userPersonalizeData?.name,
            email,
            userPersonalizeData?.user_phone || userPersonalizeData?.phone_number,
            selectedCourse?.course_name,
            (successObj) => {
              dispatch(
                fetchPersonalisedCurationStatus(
                  userPersonalizeData?.user_name || userPersonalizeData?.name,
                  userPersonalizeData?.uid || userPersonalizeData?.uuid,
                  email,
                  selectedCourse?.course_name,
                  selectedCourse?.course_difficulty,
                  selectedCourse?.is_curation,
                  successObj?.["current_id"],
                  userPersonalizeData?.access_token,
                  () => {
                    // setIsPaymentModalVisible(false);
                    //successPaymentCallback(skillMetaData?.course_name);
                    window.location.reload();
                    setIsLoading(false)
                  },
                  errorObj => {setIsLoading(false);},
                ),
              );
            },
            (errorObj) => {}
          )
        );
       
      }
      else{
      dispatch(
        fetchUnpaidCourseUUID(
          userPersonalizeData?.uid || userPersonalizeData?.uuid,
          selectedCourse?.course_name,
          selectedCourse?.is_curation,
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
                    name: `Personalised ${selectedCourse?.course_name} Course`,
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
    }
    } catch (error) {
      console.log(">>>error onUnlockCourse<<<", error);
    }
  };
  const personlise_user_roles = ["max", "x"];

  const allPersonaliseCourses = () => {


    if(userAuthenticateData?.access_token){

         dispatch(getUserCourseNames(userAuthenticateData?.uid , userAuthenticateData?.access_token , (res)=>{
          dispatch({
            type: SET_USER_UNLOCKED_PERSONALISE_COURSES,
            payload: res?.['subject_names'],
          });
        } , (err) => {toast.error(err);}))

      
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
                          if (result?.Error) 
                            setUserAllPersonalizeCourses([]);
                          else if(result) 
                            setUserAllPersonalizeCourses(result);
                          else 
                            setUserAllPersonalizeCourses([]);
                        },
                        (err) => {
                          setUserAllPersonalizeCourses([]);
                          toast.error(err);
                        }
                      )
                    );

                    dispatch(
                      getUserPurchaseDetails(
                        email,
                        succesObj?.access_token,
                        (succesObj) => {
                          setUserPurchaseData(succesObj);
                        },
                        (error) => {
                          toast.error(error);
                        }
                      )
                    );
                  } else {
                    setUserAllPersonalizeCourses([]);
                  }
                },
                (errorObj) => {}
              )
            );
          


    }
    else{
dispatch(
      getPersonalizeUserData(
        email,
        (succesObj) => {

            dispatch(getUserCourseNames(succesObj?.uid , succesObj?.access_token , (res)=>{
          dispatch({
            type: SET_USER_UNLOCKED_PERSONALISE_COURSES,
            payload: res?.['subject_names'],
          });
        } , (err) => {toast.error(err);}))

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
                  setUserAllPersonalizeCourses(result);
                },
                (err) => {
                  toast.error(err);
                }
              )
            );

            dispatch(
              getUserPurchaseDetails(
                email,
                succesObj?.access_token,
                (succesObj) => {
                  setUserPurchaseData(succesObj);
                },
                (error) => {
                  toast.error(error);
                }
              )
            );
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
                          if (result?.Error) 
                            setUserAllPersonalizeCourses([]);
                          else if(result) 
                            setUserAllPersonalizeCourses(result);
                          else 
                            setUserAllPersonalizeCourses([]);
                        },
                        (err) => {
                          setUserAllPersonalizeCourses([]);
                          toast.error(err);
                        }
                      )
                    );

                    dispatch(
                      getUserPurchaseDetails(
                        email,
                        succesObj?.access_token,
                        (succesObj) => {
                          setUserPurchaseData(succesObj);
                        },
                        (error) => {
                          toast.error(error);
                        }
                      )
                    );
                  } else {
                    setUserAllPersonalizeCourses([]);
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
    }
    
  };

  useEffect(() => {
    setUserAllPersonalizeCourses(userPersonalizeCourses);
  }, [userPersonalizeCourses]);

  console.log('userAuthenticate', userAuthenticateData);
  useEffect(() => {

    
    if(user_id){
      allPersonaliseCourses();
    }
  }, [user_id]);

  console.log("print", userPersonalizeData);
  useEffect(() => {
    if (selectedCourse?.course_outcomes?.length > 0) {
      const subarrays = [];

      for (let i = 0; i < selectedCourse?.course_outcomes?.length; i += 3) {
        subarrays.push(selectedCourse?.course_outcomes?.slice(i, i + 2));
      }

      setSlicedOutComes(subarrays);
    }
  }, [user_id, selectedCourse]);

  const settings = {
    dots: false,
    slidesToShow:
      userAllPersonalizeCourses?.length >= 4
        ? 4
        : userAllPersonalizeCourses?.length,
    rows: 1,
    speed: 300,
    cssEase: "linear",
    infinite: true,
    dots: false,
    arrows: true,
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
          slidesToShow: 2,
          infinite: true,
          dots: false,
          arrows: false,
          swipeToSlide: true,
        },
      },
    ],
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

  const testimonialSettings = {
    dots: false,
    slidesToShow: 5,
    rows: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    cssEase: "linear",
    arrows: false,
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
          slidesToShow: 1.2,
          infinite: true,
          dots: false,
          arrows: false,
          swipeToSlide: true,
        },
      },
    ],
  };

  console.log("test", userAllPersonalizeCourses);
  if (!user_id) {
    return <></>;
  } else if (userAllPersonalizeCourses?.length >= 0) {
    return (
      <div className="mt-7 -mb-7 flex w-full flex-col items-center justify-center p-4 md:-mb-0  md:mt-16 md:p-0">
        <div className="flex w-full flex-col items-start justify-center md:flex-row md:items-center md:justify-between">
          <div className="flex items-center justify-start md:justify-between ">
            <IKImage
              urlEndpoint="https://ik.imagekit.io/238r9emirjj/"
              src="https://ik.imagekit.io/238r9emirjj/Learntube/Group%2010100.svg?updatedAt=1705835753580"
              className="mr-1 h-6 w-6 md:mr-2 md:h-8 md:w-8 "
              transformation={[
                {
                  height: "50",
                  width: "50",
                },
              ]}
            />
            <h1 className="text-[18px] font-bold md:text-[24px]">
              Personalise Courses
            </h1>
          </div>
          <div className="mt-2 w-full md:mt-0 md:w-[30%]">
            {!(userAllPersonalizeCourses?.length === 0) && (
              <SearchBar
                token={userPersonalizeData?.access_token}
                type={2}
                count={userAllPersonalizeCourses?.length > 0 ? true : false}
                dropdownResult={dropdownResult}
                setDropdownResult={setDropdownResult}
                utmSource={"personalize-homePage"}
              />
            )}
          </div>
        </div>
        {userAllPersonalizeCourses?.length > 0 && (
          <div className="arrow-scroll -z-99999 mt-4 w-full md:mt-2">
            <Slider {...settings}>
              {userAllPersonalizeCourses?.length > 0 &&
                userAllPersonalizeCourses?.map((item, index) => (
                  <PersonaliseCards
                    item={item}
                    setOpenModal={setOpenModal}
                    setSelectedCourse={setSelectedCourse}
                    userPersonalizeData={userPersonalizeData}
                    allPersonaliseCourses={allPersonaliseCourses}
                  />
                ))}
            </Slider>
          </div>
        )}
        {userAllPersonalizeCourses?.length === 0 && (
          <div
            className="mt-2 w-full rounded-xl bg-[#D4F4FF] p-4 md:mt-4 md:p-8 default-box-shadow "
          >
            <div className="flex flex-col items-center justify-between md:flex-row ">
              <div className=" flex flex-row items-center justify-center">
                <IKImage
                  urlEndpoint="https://ik.imagekit.io/238r9emirjj/"
                  src="https://ik.imagekit.io/238r9emirjj/Learntube/Group%2010115.svg?updatedAt=1705911336153"
                  className="mr-4 h-[69px] w-[70px]"
                  transformation={[
                    {
                      height: "50",
                      width: "50",
                    },
                  ]}
                />
                <div className="text-[16px] md:text-[24px] ">
                  <span className="font-semibold text-[#1F90CF]">
                    Learn Any Subject{" "}
                  </span>{" "}
                  You Like With Personalised Courses Created Just For You!
                </div>
              </div>
              <div className="mt-4 w-full  md:mt-0 md:w-[50%]">
                <div className="mb-2 text-[14px] font-semibold text-[#12546B]">
                  Search Or Add Any Course
                </div>
                <SearchBar
                  token={userPersonalizeData?.access_token}
                  type={2}
                  count={userAllPersonalizeCourses?.length > 0 ? true : false}
                  dropdownResult={dropdownResult}
                  setDropdownResult={setDropdownResult}
                  utmSource={"personalize-homePage"}
                />
              </div>
            </div>
            <div className="mt-6 text-[16px]">
              <span className="font-semibold text-[#1F90CF]">Every minute</span>{" "}
              a new course is created on LearnTube
            </div>
            <div className="mt-2 w-full">
              <Slider {...testimonialSettings}>
                {testimonials?.length > 0 &&
                  testimonials?.map((item, index) => (
                    <img
                      src={item}
                      alt="testimonials"
                      className="p-2"
                      width="auto"
                      height={"auto"}
                    ></img>
                  ))}
              </Slider>
            </div>
          </div>
        )}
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
              <IKImage
                urlEndpoint="https://ik.imagekit.io/238r9emirjj/"
                src="https://ik.imagekit.io/238r9emirjj/Learntube/Group%2010096.svg?updatedAt=1705591577259"
                className="w-[232px] h-[120px]"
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
                On {selectedCourse?.course_name}
              </div>
              <div className="mt-4 flex w-full items-center justify-start">
                <IKImage
                  urlEndpoint="https://ik.imagekit.io/238r9emirjj/"
                  src="https://ik.imagekit.io/238r9emirjj/Learntube/Group%2010097.svg?updatedAt=1705730765771"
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
                              <IKImage
                                urlEndpoint="https://ik.imagekit.io/238r9emirjj/"
                                src="https://ik.imagekit.io/238r9emirjj/Learntube/Group%2010098.svg?updatedAt=1705731539324"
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
                <IKImage
                  urlEndpoint="https://ik.imagekit.io/238r9emirjj/"
                  src="https://ik.imagekit.io/238r9emirjj/Learntube/Features.svg?updatedAt=1705730765841"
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
                    <IKImage
                      urlEndpoint="https://ik.imagekit.io/238r9emirjj/"
                      src="https://ik.imagekit.io/238r9emirjj/Learntube/Group%2010099.svg?updatedAt=1705733157919"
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
                {!isUserSubscription && <div className="mt-1 flex items-center justify-center text-[12px] font-medium">
                  <div className="mr-1">Buy @ ₹299</div>
                  <div className="text-[#E06064] line-through">₹999</div>
                </div>}
              </div>
            </div>
          </Dialog>
        )}
      </div>
    );
  } else {
    return <Spinner />;
  }
};

export default Personalise;
