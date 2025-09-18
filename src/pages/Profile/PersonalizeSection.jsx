import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  fetchPersonalisedCurationStatus,
  fetchPersonalisedRazorpayStatus,
  fetchUnpaidCourseUUID,
  generatePersonalisedOrderID,
  getAllPersonalizeCourses,
  getCustomCourse,
  getPersonaliseSubscription,
  getPersonaliseUnlockedCourses,
  getPersonalizeUserData,
  getUserCourseNames,
  getUserPurchaseDetails,
  getUserUUid,
} from "../../redux/actions/personalize";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  CircularProgressbarWithChildren,
  buildStyles,
} from "react-circular-progressbar";
import { IKImage } from "imagekitio-react";
import "./profileStyle.css";
import { Dialog } from "@headlessui/react";
import Slider from "react-slick";
import { RAZORPAY_KEY } from "../../config/api_config";
import useRazorpay from 'react-razorpay';
import { SET_USER_PERSONALISE_COURSE, SET_USER_UNLOCKED_PERSONALISE_COURSES } from "../../redux/actions/types";
import PersonaliseCardSection from "./PersonaliseCardSection";
import './index.css'



const PersonalizeSection = () => {
  const dispatch = useDispatch();
  const email = useSelector((store)=> store?.profileDetails?.email);
  const [userPersonalizeData, setUserPersonalizeData] = useState({});
  const [userAllPersonalizeCourses, setUserAllPersonalizeCourses] = useState(
    []
  );
  const [userPurchaseData, setUserPurchaseData] = useState({});
  const [openModal, setOpenModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState({});
  const first_name = useSelector((store) => store?.profileDetails?.first_name);
  const [slicedOutcomes, setSlicedOutComes] = useState([]);
  const Razorpay = useRazorpay();
  const [isLoading , setIsLoading] = useState(false);
  const [isError , setIsError] = useState(false);
  const user_id = useSelector((store) => store?.profileDetails?.id);
  const [isUserSubscription , setIsUserSubscription] = useState(false);
  const [currentSuccessObj , setCurrentSuccessObj] = useState(false);
  const spinner = () => {
    return (
      <div
        className={`mr-1 h-4  w-4 animate-spin rounded-full border-2 border-white border-t-transparent`}
      ></div>
    );
  };

  const features = ['Industry Recognised Certifications' , 'Practical Projects & Assessments' , 'Live Doubt Solving' , 'Interview Training & Feedback' , 'Lifetime Access'];

  console.log('course' , userPersonalizeData)
  const getOrderStatusSuccess = (response , succesObj)=>{

    console.log('>>>successData<<<', succesObj);
    dispatch(
      fetchPersonalisedRazorpayStatus(
        userPersonalizeData?.uid || userPersonalizeData?.uuid,
        response?.razorpay_payment_id,
        response?.razorpay_order_id,
        false,
        response?.razorpay_signature,
        {},
        userPersonalizeData?.access_token,(result)=>{ 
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
                setIsLoading(false)
              },
              errorObj => {setIsLoading(false);},
            ),
          );
          
          
          } , (errorObj)=>{setIsLoading(false)}
      ),
    );
   
  }


  const getOrderStatusFailure = (errorData)=>{

    console.log(errorData);
    dispatch(
      fetchPersonalisedRazorpayStatus(
        userPersonalizeData?.uid || userPersonalizeData?.uuid,
        errorData?.error?.metadata?.payment_id,
        errorData?.error?.metadata?.order_id,
        true,
        '',
        { ...errorData?.error},
        userPersonalizeData?.access_token
      ),(succesObj)=>{setIsLoading(false)} ,(errorObj)=>{setIsLoading(false)}
    );

  }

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
          userPersonalizeData?.uid || userPersonalizeData?.uuid ,
          selectedCourse?.course_name,
          selectedCourse?.is_curation,
          userPersonalizeData?.access_token,
          successData => {
            dispatch(
              generatePersonalisedOrderID(
                successData?.course_uuid,
                299,
                // PERSONALISED_COURSE_PRICING, // TODO: Uncomment this
                'Personalised Course',
                userPersonalizeData?.access_token,
                (successObj) => {
                  // console.log('course1' , successObj);
                  // setUserPersonalizeData((prev)=> ({...prev , course_uid : successObj?.uuid}))
                  const options = {
                    key: RAZORPAY_KEY,
                    amount: `${299 * 100}`,
                    currency: "INR",
                    name: `Personalised ${selectedCourse?.course_name} Course`,
                    description: '',
                    image: '',
                    order_id: successObj?.razorpay_order_id,
                    modal: {
                      "ondismiss": function (response) {
                        console.log('dissmised');
                        console.log(response);
                        setIsLoading(false);
                       // getOrderStatusFailure(response)
                      }
                    },
                    handler: (response) => {
                      getOrderStatusSuccess(response , successObj)
                      callback();
                    },
                    prefill: {
                      name: first_name,
                      email: email,
                      contact: userPersonalizeData?.user_phone || userPersonalizeData?.phone_number,
                    },
                    // notes: {
                    //     address: "Razorpay Corporate Office"
                    // },
                    theme: {
                      color: "#26CBA7"
                    }
                  }
            
            
                  const razorpayInitializor = new Razorpay(options)
            
                  razorpayInitializor.on("payment.failed", function (response) {
                    getOrderStatusFailure(response)
                    callback()
                  });
              
            
                  razorpayInitializor.open()
                  setOpenModal(false);
            
                }))
          },
          errorObj => {
            // setIsCreatingOrder(false);
            setIsLoading(false);
            console.log('>>>error fetchUnpaidCourseUUID<<<', errorObj);
          },
        ),
      );
    }
        }
    catch (error) {
      console.log('>>>error onUnlockCourse<<<', error);
    }
  };

  const allPersonaliseCourses = () => {
    dispatch(
      getPersonalizeUserData(
        email,
        (succesObj) => {

          dispatch(getUserCourseNames(succesObj?.uid , succesObj?.access_token , (res)=>{
            dispatch({
              type: SET_USER_UNLOCKED_PERSONALISE_COURSES,
              payload: res?.['subject_names'],
            });
          } , (err)=>{}))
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
  };

  useEffect(() => {
    if(user_id){
  

    allPersonaliseCourses();
     
  }
  


    
    dispatch(getPersonaliseSubscription(email , (succesObj)=>{
      if(succesObj?.is_locked  ===  false && succesObj?.type === 'subscription'){
        setIsUserSubscription(true);
      }
      else
      setIsUserSubscription(false);
      

    }, (erroObj)=>{}))
  }, [user_id]);

  useEffect(() => {
    if (selectedCourse?.course_outcomes?.length > 0) {
      const subarrays = [];

      for (let i = 0; i < selectedCourse?.course_outcomes?.length; i += 3) {
        subarrays.push(selectedCourse?.course_outcomes?.slice(i, i + 2));
      }

      setSlicedOutComes(subarrays);
    }
  }, [selectedCourse]);


  

  const settings = {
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

  console.log("print", slicedOutcomes);

  
  return (
    <div className="flex w-full items-center justify-center">
      <div
        className="w-full py-6 px-4 md:w-11/12 md:px-10 personalize-box-shadow " 
      >
        <div className="flex items-center justify-between">
          <h1 className="text-[20px] font-semibold text-[#838383] md:text-[24px]">
            My Personalised Courses
          </h1>
          <button className="rounded-lg border-2 border-[#13B284] p-1 text-[14px] font-medium text-[#13B284] md:text-[16px]" onClick={(e)=>window.open(`https://personalise.learntube.ai?utm_source=personalize-profilePage&utm_medium=add-more`,'_blank')}>
            +Add More
          </button>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 ">
          {userAllPersonalizeCourses?.map((item, index) => (
           <PersonaliseCardSection 
           item={item}
           setOpenModal={setOpenModal}
           setSelectedCourse={setSelectedCourse}
           userPersonalizeData={userPersonalizeData}
           allPersonaliseCourses={allPersonaliseCourses}
           isUserSubscription={isUserSubscription}
          />
           
          ))}
        </div>
      </div>
      {openModal && (
        <Dialog
          open={openModal}
          onClose={() => setOpenModal(false)}
          as="div"
          style={{ zIndex: "9999999999" }}
          className="fixed inset-0 z-10 flex flex-col items-center justify-center overflow-auto md:justify-start my-2"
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
            <div className="mt-2 text-[24px] text-center">
              {first_name},{" "}
              <span className="text-[#3BA3DD] font-semibold">
                Unlock Your Personalised Course
              </span>{" "}
              On {selectedCourse?.course_name}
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
              <div className="text-[16px] md:text-[20px] font-semibold ">
                What Will You Learn?
              </div>
            </div>
            <div className="w-full">
              <Slider {...settings}>
                {slicedOutcomes?.length > 0 &&
                  slicedOutcomes?.map((item, index) => (
                    <div className="w-full">
                      <div className="w-[99%] grid grid-cols-1 grid-rows-2 ">
                      {item?.map((text, index) => (
                        <div className="flex bg-[#D7FFD1] overflow-auto h-[60px]  md:h-[60px] mt-2 rounded-lg p-2 justify-start items-start">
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
                          <span className="w-full text-start text-[14px] md:text-[16px]">{text?.slice(2)}</span>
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
              <div className="text-[16px] md:text-[20px] font-semibold ">
              Packed With Exclusive Features
              </div>
            </div>

            <div className="w-full mt-2 flex flex-col justify-start items-center overflow-auto h-[130px]">
                {
                  features?.map((item,index)=>(
                    <div className="w-full bg-[#E5FCFF] flex justify-start items-center my-1 p-2 rounded-xl">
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
                      <div className="text-[14px] md:text-[16px] font-normal">
                        {item}
                      </div>
                      
                      </div>
                  )
                  
                  )
                }
            </div>
            <div className="w-[95%] flex flex-col justify-center items-center mt-6">
              <button className="text-[16px] font-semibold flex justify-center items-center bg-[#13B284] rounded-lg text-white w-full p-2" onClick={(e)=> onUnlockCourse()}>{
                isLoading ? spinner() : 
                'Unlock Personalise Course' } 
              </button>
              {!isUserSubscription && <div className="flex justify-center mt-1 items-center text-[12px] font-medium">
                <div className="mr-1">Buy @ ₹299</div>
                <div className="text-[#E06064] line-through">₹999</div>
              </div>}
            </div>
          </div>
        </Dialog>
      )}
    </div>
  );
};

export default PersonalizeSection;
