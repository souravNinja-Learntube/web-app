import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { PhoneNumberUtil } from "google-libphonenumber";
import { toast } from "react-toastify";
import { checkUserAccess, sendVerificationMessage, updateProfileDetails } from "../../../redux/actions/authentication";
import CountryCode from "../../LandingPage/CountryCode";
import Success from "./Success";
import Failure from "./Failure";
import { SET_MOBILE_NUMBER } from "../../../redux/actions/types";
import { useNavigate } from "react-router";
import { useSearchParams } from "react-router-dom";

const OtpVerification = ({
  selectedCountry,
  setSelectedCountry,
  phoneNumber,
  setPhoneNumber,
  scrollRef
}) => {
  const phoneUtil = PhoneNumberUtil.getInstance();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [validNumber, setValidNumber] = useState(true);
  const [renderComponent, setRenderComponent] = useState("default");
  const phoneNumberInStore = useSelector(
    (store) => store?.profileDetails?.["phone-number"]
  );
  const [disableButton , setDisableButton] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams()

  const navigate = useNavigate();
  useEffect(()=>{
    scrollRef.current.scrollIntoView({ behavior: 'smooth'})
  },[])
  const regex = /^\d+$/;
  
  function onSubmit(phoneNumber, countryCode) {
   
    if(phoneNumber[0] === '+' && regex.test(phoneNumber.slice(1))){  
      if (
        !phoneUtil.isValidNumberForRegion(
          phoneUtil.parse(phoneNumber, countryCode),
          countryCode
        )
      ) {
        setValidNumber(false);
        return;
      } else {
        setValidNumber(true);
        setIsLoading(true);
        setDisableButton(true);
        dispatch(
          sendVerificationMessage(
            "sms_otp",
            phoneNumber,
            (successObj) => {
              setIsLoading(false);
              if (successObj?.result === "success") {
                dispatch({type : SET_MOBILE_NUMBER , payload: { phone_number : phoneNumber , verified : false}});
                setRenderComponent("success");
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
                setRenderComponent("failure");
              }
              setDisableButton(false);
            },
            (errorObj) => {
              setIsLoading(false);

              toast.error(errorObj.message);
              setDisableButton(false);
            }
          )
        );
      }
  }
  else {
    setValidNumber(false);
  }
}

  if (renderComponent === "default") {
    return (
      <>
        <h2 className="mt-3 text-xl font-bold text-white" ref={scrollRef} >
          Mobile Verification
        </h2>
        <h3 className="mt-1 text-sm font-bold text-white/80">
          Verify your number to unlock free access.
        </h3>
        <div className="mt-6 flex w-full flex-col justify-center text-gray-500">
                <label htmlFor="phone-number" className="ml-1 text-sm text-white/80">
                  Phone Number*
                </label>
          <div className="mb-2 flex w-full flex-col items-center gap-2 md:flex-row md:items-center md:justify-center">
                
            <div className="w-full md:w-1/3">
                
              <CountryCode
                selected={selectedCountry}
                setSelected={setSelectedCountry}
                disable={false}
              />
                {!validNumber && (
              <span className="hidden md:inline-block"><br /></span>)}
            </div>
            <div className="flex w-full flex-col mt-1">
              <div className="flex justify-between">
              </div>
              <input
                id="phone-number"
                name="phone"
                type="tel"
                onChange={(e) => setPhoneNumber(e.target.value)}
                pattern="[0-9.]+"
                required
                disabled={false}
                value={phoneNumber}
                className={`w-full bg-[#223548] text-white appearance-none rounded-md ${
                  validNumber ? `border-gray-400` : `border-['#E5303E']`
                } border  px-3 py-2   focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 disabled:text-gray-400 sm:text-sm`}
              />
              {!validNumber && (
                <span className="text-sm font-medium text-[#E5303E]">
                  Enter a valid Number
                </span>
              )}
            </div>
          </div>
          <button
            className="mt-4 w-full rounded-lg bg-[#13B284] py-2 px-2 text-white disabled:opacity-[0.3]"
            disabled={disableButton}
            onClick={(e) =>
              onSubmit(
                selectedCountry?.dial_code + phoneNumber,
                selectedCountry?.code
              )
            }
          >
            Send OTP
          </button>
        </div>
      </>
    );
  } else if (renderComponent === "success") {
    return (
      <Success
        selectedCountry={selectedCountry}
        setSelectedCountry={setSelectedCountry}
        phoneNumber={phoneNumber}
        setPhoneNumber={setPhoneNumber}
        setRenderComponent={setRenderComponent}
        scrollRef={scrollRef}
      />
    );
  } else {
    return (
      <Failure
        selectedCountry={selectedCountry}
        setSelectedCountry={setSelectedCountry}
        phoneNumber={phoneNumber}
        setPhoneNumber={setPhoneNumber}
        setRenderComponent={setRenderComponent}
        scrollRef={scrollRef}
      />
    );
  }
};

export default OtpVerification;
