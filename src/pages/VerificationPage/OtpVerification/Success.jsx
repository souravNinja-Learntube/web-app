import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { PhoneNumberUtil } from "google-libphonenumber";
import {
  checkOtp,
  checkUserAccess,
  sendVerificationMessage,
  setOnboardingPhase,
  updateProfileDetails,
} from "../../../redux/actions/authentication";
import CountryCode from "../../LandingPage/CountryCode";
import { SET_IS_ACTIVATION, SET_MOBILE_NUMBER } from "../../../redux/actions/types";
import { useEditor } from "@tiptap/react";
import { fetchIsUserFromBetaProduct } from "../../../redux/actions/personaliseCourse";
import { getAllPersonalizeCourses, getPersonalizeUserData } from "../../../redux/actions/personalize";
import { setActivationPhase } from "../../../redux/actions/contentPayer";
import { useSearchParams } from "react-router-dom";

const Success = ({
  selectedCountry,
  setSelectedCountry,
  phoneNumber,
  setPhoneNumber,
  setRenderComponent,
  scrollRef
}) => {
  const [otp, setOtp] = useState("");
  const [isVerify, setIsVerify] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [sendCount, setSendCount] = useState(0);
  const phoneUtil = PhoneNumberUtil.getInstance();
  const [textColor, setTextColor] = useState("black");
  const phoneNumberInStore = useSelector(
    (store) => store?.profileDetails?.["phone-number"]
  );
  const email = useSelector((store)=> store?.profileDetails?.email);
  const [disableButton , setDisableButton] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams()
  
  useEffect(()=>{
    scrollRef.current.scrollIntoView({ behavior: 'smooth'})
  },[])


  function verifyOtp() {
    if (otp.length === 4) {
      setIsVerify(true);
      dispatch(
        checkOtp(
          otp,
          sendCount === 0
            ? "sms_otp"
            : sendCount === 1
            ? "sms_otp_retry"
            : "sms_otp_retry_call",
          (successObj) => {
            if (successObj?.result === "success") {
              dispatch({type : SET_MOBILE_NUMBER , payload: { phone_number :  selectedCountry?.dial_code + phoneNumber , verified : true}});
              dispatch(fetchIsUserFromBetaProduct((successObj)=>{

                const isPersonalizeUser = successObj?.data?.is_ninjacurate_user;
                console.log('personalize' , isPersonalizeUser , successObj );


                if(isPersonalizeUser){
                    dispatch(getPersonalizeUserData(
                        email,
                        (succesObj) => {
                          if(!succesObj?.Error){
                          dispatch(
                            getAllPersonalizeCourses(
                              succesObj?.uid,
                              succesObj?.access_token,
                              (result) => {
                                if(result?.length){
                                    
                                    dispatch(setOnboardingPhase((res1)=>{

                                        dispatch(setActivationPhase((res2)=>{
                                            dispatch({type : SET_IS_ACTIVATION ,payload : false});
                                            if(searchParams.get("course")){
                                              navigate(`/popular-course/${searchParams?.get("course")}`);
                                            }
                                            else{
                                       navigate('/courses')}
                                            

                                        } , (err2)=>{}))


                                    } , (err1)=>{}))
                                }
                                else{
                                  if(searchParams.get("course")){
                                    navigate(`/onboarding/${searchParams?.get("course")}`);
                                  }
                                  else{
                                    navigate('/onboarding')
                                  }
                                }
                              },
                              (err) => {
                                toast.error(err);
                              }
                            )
                          );
                            }}))
                }
                else{
                  if(searchParams.get("course")){
                    navigate(`/onboarding/${searchParams?.get("course")}`);
                  }
                  else{
                    navigate('/onboarding')
                  }
                }



                } , (errorObj)=>{}))
              setIsVerify(false);
            }
            else if(successObj?.result === "error" && successObj?.message === "User Already Verified"){
              dispatch({type : SET_MOBILE_NUMBER , payload: { phone_number :  phoneNumberInStore , verified : true}});
              dispatch(updateProfileDetails());
              dispatch(checkUserAccess((successObj)=>{ 
                if(successObj?.is_onboarded){
                    if(searchParams.get("course")){
                        navigate(`/popular-course/${searchParams?.get("course")}`);
                      }
                      else{
                 navigate('/courses')}
                      }
                 else{

                    if(searchParams.get("course")){
                        navigate(`/onboarding/${searchParams?.get("course")}`);
                      }
                      else{
                        navigate('/onboarding')
                      }
               
              }  }))
            }
            else if(successObj?.result === "failed" && successObj?.message === 'Phone already in use')
            {
              toast.error(successObj?.message)
            }
             else {
              setIsVerify(false);
              toast.error("Enter valid OTP");
            }
          },
          (errorObj) => {
            setIsVerify(false);
            toast.error(errorObj.message);
          }
        )
      );
    } else {
      toast.error("Enter valid OTP");
    }
  }
  function onSubmit(phoneNumber, countryCode, type) {
    if (
      !phoneUtil.isValidNumberForRegion(
        phoneUtil.parse(phoneNumber, countryCode),
        countryCode
      )
    ) {
      return;
    } else {
      setDisableButton(true);
      dispatch(
        sendVerificationMessage(
          type,
          phoneNumber,
          (successObj) => {
            if (successObj?.result === "success") {
              setSendCount((prev) => prev + 1);
            } else {
              setRenderComponent("failure");
            }
            setDisableButton(false);
          },
          (errorObj) => {
            toast.error(errorObj.message);
            setDisableButton(false);
          }
        )
      );
    }
  }

  return (
    <>
      <h2 className="mt-3 text-xl font-bold text-white" ref={scrollRef} >
        Mobile Verification
      </h2>
      <h3 className="mt-1 text-sm font-bold text-white/80">
        Verify your number to unlock free access.
      </h3>
      <div className="mt-6 flex w-full flex-col items-center justify-center text-gray-500">
        <div className="w-full flex justify-between">
            <label htmlFor="phone-number" className="ml-1 text-white text-sm">
              Phone Number*
            </label>
            <div
              className="text-sm md:text-xs text-white/80 underline cursor-pointer"
              onClick={(e) => {
                setRenderComponent("default");
              }}
            >
              Edit Number
            </div>
          </div>
        <div className="mb-2 flex w-full flex-col items-center gap-2 md:flex-row md:items-center md:justify-center">
          <div className="w-full md:w-1/3">
            <CountryCode
              selected={selectedCountry}
              setSelected={setSelectedCountry}
              disable={false}
            />
          </div>
          <div className="flex w-full flex-col">
            <input
              id="phone-number"
              name="phone"
              type="tel"
              onChange={(e) => setPhoneNumber(e.target.value)}
              pattern="[0-9.]+"
              required
              disabled={true}
              value={phoneNumber}
              className={`w-full bg-[#223548] text-white appearance-none border-gray-400 rounded-md
                px-3 py-2   focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 disabled:text-gray-400 sm:text-sm`}
            />
          </div>
        </div>
        <button
          className="mt-4 w-full rounded-lg bg-[#13B284] py-2 px-2 text-white disabled:opacity-[0.3]"
          disabled={true}
          onClick={(e) =>
            onSubmit(
              selectedCountry?.dial_code + phoneNumber,
              selectedCountry?.code
            )
          }
        >
          OTP Sent
        </button>
        {sendCount === 0 ? (
          <button
            className="text-md md:text-sm mt-2 text-white/80 underline cursor-pointer"
            disabled={disableButton}
            onClick={(e) =>
              onSubmit(
                selectedCountry?.dial_code + phoneNumber,
                selectedCountry?.code,
                "sms_otp_retry"
              )
            }
          >
            Resend OTP
          </button>
        ) : sendCount === 1 ? (
          <button
            className="text-md md:text-sm mt-2 text-white/80 underline cursor-pointer"
            disabled={disableButton}
            onClick={(e) =>
              onSubmit(
                selectedCountry?.dial_code + phoneNumber,
                selectedCountry?.code,
                "sms_otp_retry_call"
              )
            }
          >
            Resend OTP via Call
          </button>
        ) : (
          <div
            className="text-md md:text-sm mt-2 text-[#086788] underline cursor-pointer"
            onClick={(e) =>
              window.open("https://wa.me/919642751247?text=Signup",'signup',"width=1000,height=800,top=100,left=100")
            }
          >
            Signup on WhatsApp
          </div>
        )}
        <div className="mt-4 flex w-full flex-col items-start justify-center">
          <label htmlFor="phone-number" className="ml-1 text-sm text-white/80">
            OTP
          </label>
          <input
            id="otp-number"
            name="otp"
            type="tel"
            maxLength={4}
            onChange={(e) => setOtp(e.target.value)}
            pattern="[0-9.]+"
            required
            disabled={isVerify}
            value={otp}
            className={`w-full appearance-none rounded-md border   px-3 py-2   focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 disabled:border-gray-400 disabled:text-gray-400 sm:text-sm`}
          />
          <button
            className="mt-4 w-full rounded-lg bg-[#13B284] py-2 px-2 text-white disabled:opacity-[0.3]"
            disabled={isVerify}
            onClick={(e) => verifyOtp()}
          >
            Verify OTP
          </button>
        </div>
      </div>
    </>
  );
};

export default Success;
