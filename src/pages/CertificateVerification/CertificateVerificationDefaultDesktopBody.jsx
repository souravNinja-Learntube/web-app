import React, { useEffect, useRef, useState } from "react";
import { IKImage } from "imagekitio-react";
import "./defaultStyle.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowTurnDown } from "@fortawesome/free-solid-svg-icons";
import { useDispatch, useSelector } from "react-redux";
import { validateCertificate, validateNewCertificate } from "../../redux/actions/certificate";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Constants from "../../common/constants";
import { Mixpanel } from "../../config/Mixpanel";

const CertificateVerificationDefaultDesktopBody = () => {
    const inputRef1 = useRef();
    const inputRef2 = useRef();
    const inputRef3 = useRef();
    const inputRef4 = useRef();
    const [enterActive , setEnterActive] = useState(false);
    const [inputState, setInputState] = useState({
      input1: "",
      input2: "",
      input3: "",
      input4: "",
    });
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isLastInputFocus , setIsLastInputFocus] = useState(false);
     const userDetails = useSelector(store => store?.certificateVerification?.userInfo);
   
    console.log(inputState);
       
  return (
    <div
    className="flex w-full flex-col  items-center justify-center pt-6 pb-20 leading-tight radial-gradient-background  " 
   
  >
    <div className="w-[80%] ">
      <div className="text-center">
        <div className="text-[44px] font-semibold text-white md:text-[44px]">
          Certification Verification Page
        </div>
      </div>
      <div className="w-full flex flex-row items-center justify-between">
        <div className="mt-10 leading-tight md:w-[70%]">
          <div className="w-full">
            <img
            alt="certificate image"
              src={
                "https://assets.learntube.ai/files/CertificateVerification/Group%209971%20(1).webp?updatedAt=1715151372713"
              }
              className="object-fit h-full w-full"
            ></img>
          </div>
          <div className="flex mt-2 flex-row gap-2 justify-center items-center">
          <div className="mt-4 relative flex md:h-[240px] lg:h-[220px] xl:h-[175px] ml-2 w-full flex-col items-center justify-center rounded-2xl bg-[#2D4F71] px-4 py-0">
                <div className="flex items-center justify-between ">
                <div className="text-[20px] text-white">
                    Take Our Quiz &{" "}
                    <span className="font-semibold text-[#00C1FF]">
                    Get Certified
                    </span>{" "}
                    In Any Skill Of Your Choice
                </div>
                <img
                    urlEndpoint="https://assets.learntube.ai/files/"
                    src={
                    "https://assets.learntube.ai/files/CertificateVerification/Group%209966.svg?updatedAt=1702543642116"
                    }
                    className="ml-0"
                />
                </div>
                <button className="bottom-0 mt-5 h-[43px] w-full rounded-lg bg-[#7FC241] text-[16px] font-semibold" onClick={(e)=> { Mixpanel.track(Constants.Mixpanel.GET_CERTIFIED_BUTTON_CLICKED);
                
                
                window.open('https://certified.learntube.ai?utm_source=certificate-verification&utm_medium=get-certified', '_blank')}
              }>
                Get Certified Quick
                </button>
            </div>
            <div className="mt-4 flex md:h-[240px] lg:h-[220px] xl:h-[175px] mr-2 w-full flex-col items-center justify-center rounded-2xl bg-[#2D4F71] px-4 py-0">
                <div className="flex items-center justify-between ">
                <img
                    urlEndpoint="https://assets.learntube.ai/files/"
                    src={
                    "https://assets.learntube.ai/files/CertificateVerification/Group%209965.svg?updatedAt=1702543641836"
                    }
                    className="mr-4"
                />

                <div className="text-[20px] text-white">
                    Build Your Own{" "}
                    <span className="font-semibold text-[#00C1FF]">
                    Personalised Course
                    </span>{" "}
                    For Any Subject
                </div>
                </div>
              <button className="mt-5 h-[43px] w-full rounded-lg bg-[#7FC241] text-[16px] font-semibold" onClick={(e)=>{    Mixpanel.track(Constants.Mixpanel.BUILD_PERSONALISED_COURSE_BUTTON_CLICKED);
      
      window.open('https://personalise.learntube.ai?utm_source=certificate-verification&utm_medium=build-course','_blank')}
    }>
                Build A Personalise Course
                </button>
            </div>
           
          </div>
        </div>
        <div className="-mt-20 ml-10 w-[40%]  bg-[#2D4F71] rounded-2xl p-8">
            <form onSubmit={(e) => {e.preventDefault(); 
            Mixpanel.track(Constants.Mixpanel.SUBMIT_BUTTON_CLICKED);
            if(inputState.input2 === "B"){
              dispatch(validateNewCertificate(inputState.input1 + "-" +inputState.input2 +  "-" + inputState.input3 + "-"+ inputState.input4 ,(link)=>{
                if(link.result === 'failed'){
                    toast.error(link.message);
                }
                else{
                localStorage?.setItem('userData' ,JSON.stringify(link?.data))
                navigate(`/verify/certificate/success`)
                }
          },(err)=>{} ))
            }
            else{
              dispatch(validateCertificate("","unique_certificate_id",inputState.input1 + "-" +inputState.input2 +  "-" + inputState.input3 + "-"+ inputState.input4 ,(link)=>{
                  if(link.result === 'failed'){
                      toast.error(link.message);
                  }
                  else{
                  localStorage?.setItem('userData' ,JSON.stringify(link?.data))
                  navigate(`/verify/certificate/success`)
                  }
            },(err)=>{} ))
          }
          
          }}>
                <div className=" text-[20px] font-bold text-white">
                Certification Id
                </div>
                <div className="mt-2 flex h-[47px] py-1 w-full items-start justify-start">
                <input
                    className="inputDefault1 mr-1 h-[47px] w-[30%] rounded-xl bg-[#15395E]"
                    placeholder="PIA"
                    ref={inputRef1}
                    maxLength={3}
                    onPaste={(e)=> {
                        let text = e.clipboardData.getData('text');
                        let splitText = text.split('-');
                        console.log(splitText);
                        if(splitText.length === 5){
                          setInputState((prev) => ({
                            ...prev,
                            input1: splitText?.[0]?.toUpperCase(),
                            input2: splitText?.[1]?.toUpperCase(),
                            input3: splitText?.[2]?.toUpperCase(),
                            input4: splitText?.[3]?.toUpperCase() + "-" + splitText?.[4]?.toUpperCase(),
    
                          }));
                          setEnterActive(true);
                        }
                        else{
                          setInputState((prev) => ({
                            ...prev,
                            input1: splitText?.[0]?.toUpperCase(),
                          }));
                        }
                    }}
                    onClick={(e) => {
                    inputRef1.current.focus();
                    inputRef1.current.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                    });
                    }}
                    value={inputState.input1}
                    onChange={(e) => {
                    if (e.target.value.length === 3) {
                        inputRef2.current.focus();
                    }
                    setInputState((prev) => ({
                        ...prev,
                        input1: e.target.value?.toUpperCase(),
                    }));
                    }}
                />

                <span className="text-[#84A8CB] self-center" >-</span>
                <input
                    className="inputDefault2 mx-1 h-[47px] w-[20%] rounded-xl bg-[#15395E]"
                    placeholder="M"
                    maxLength={1}
                    ref={inputRef2}
                    value={inputState.input2}
                    onClick={(e) => {
                    inputRef2.current.focus();
                    inputRef2.current.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                    });
                    }}
                    onChange={(e) => {
                    if (e.target.value.length === 1) {
                        inputRef3.current.focus();
                    }
                    setInputState((prev) => ({
                        ...prev,
                        input2: e.target.value?.toUpperCase(),
                    }));
                    }}
                />
                <span className="text-[#84A8CB] self-center">-</span>
                <input
                    className="inputDefault3 mx-1 h-[47px] w-[20%] rounded-xl bg-[#15395E]"
                    placeholder="2"
                    ref={inputRef3}
                    value={inputState.input3}
                    onClick={(e) => {
                    inputRef3.current.focus();
                    inputRef3.current.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                    });
                    }}
                    onChange={(e) => {
                    if (e.target.value.length === 1) {
                        inputRef4.current.focus();
                    }
                    setInputState((prev) => ({
                        ...prev,
                        input3: e.target.value?.toUpperCase()
                    }));
                    }}
                />
                <span className="text-[#84A8CB] self-center">-</span>
                <div className="flex flex-col ">
                  <input
                      className={`${!(inputState?.input4?.includes('-')) && inputState?.input4?.length > 0  ? 'inputDefaultRed' : 'inputDefault4'} ml-1 h-[47px] w-full rounded-xl bg-[#15395E]`}
                      placeholder="4446-699442"
                      ref={inputRef4}
                      value={inputState.input4}
                      onFocus={(e)=> setIsLastInputFocus(true)}
                      onBlur={(e)=>setIsLastInputFocus(false) }
                      onClick={(e) => {
                      inputRef4.current.focus();
                      inputRef4.current.scrollIntoView({
                          behavior: "smooth",
                          block: "center",
                      });
                      }}
                      onChange={(e) => {
                      if(e.target.value.includes('-')){
                          setEnterActive(true);
                      }
                      else{
                          setEnterActive(false);
                      }
                      setInputState((prev) => ({
                          ...prev,
                          input4: e.target.value?.toUpperCase(),
                      }));
                      }}

                  />
                  {isLastInputFocus && !(inputState?.input4?.includes('-')) && inputState?.input4?.length > 0  && <div className="text-[#FF4F55] text-[12px] mt-1  px-2">A hyphen is missing</div>}
                </div>
                </div>
                <button className={`mt-6 h-[51px]  w-[173px] ${!enterActive && 'opacity-50'} rounded-xl bg-[#7FC241] text-[16px] font-semibold`}>
                Submit
                </button>
                <div className={`mt-3 flex  items-center ${!enterActive && 'opacity-50'} tracking-wide text-white`}>
                <p className="mr-3">Press Enter</p>
                <FontAwesomeIcon
                    icon={faArrowTurnDown}
                    className="rotate-90 text-xl text-white"
                />
                </div>
            </form>
        </div>
      </div>
    </div>
  </div>
  )
}

export default CertificateVerificationDefaultDesktopBody
