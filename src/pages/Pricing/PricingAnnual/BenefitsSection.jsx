import { faAngleRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IKImage } from "imagekitio-react";
import React from "react";
import BenefitAccordian from "./BenefitAccordian.jsx/index.jsx";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { useState } from "react";
import { getBenefitsSection } from "../../../redux/actions/pricing.js";

const accordian = [
  "Get Unlimited Certifications",
  "Work on Practical Projects",
  "Placement Support",
  "CV & LinkedIn Review",
  "Doubt & Interview Feedback Bot",
  "Access to our 900+ Hiring Partners",
  "Live Weekly Workshops",
  "Access To All Courses"
]; 

const BenefitsSection = ({activeCard}) => {
  const [benefitData , setBenefitData] = useState([]);
  const [accordian , setAccordian] = useState([ 
    "Get Unlimited Certifications",
  "Work on Practical Projects",
  "Placement Support",
  "CV & LinkedIn Review",
  "Doubt & Interview Feedback Bot",
  "Access to our 900+ Hiring Partners",
  "Live Weekly Workshops",
  "Access To All Courses"])
  const dispatch = useDispatch();
  const user_id = useSelector(store => store?.profileDetails?.id)

  useEffect(()=>{
  

    dispatch(getBenefitsSection(user_id,(successObj)=>{ setBenefitData(successObj)} , (errObj)=>{}))

  },[])

  useEffect(()=>{

    if(activeCard?.plan_name === 'LearnTube Pro'){
      setAccordian([ "Get Unlimited Certifications","Work on Practical Projects","Access To All Courses"])
    }
    else if(activeCard?.plan_name === 'LearnTubeX'){
      setAccordian(["Get Unlimited Certifications","Work on Practical Projects","Placement Support","CV & LinkedIn Review","Doubt & Interview Feedback Bot","Access To All Courses"])
    }
    else{
      setAccordian(["Get Unlimited Certifications",
      "Work on Practical Projects",
      "Placement Support",
      "CV & LinkedIn Review",
      "Doubt & Interview Feedback Bot",
      "Access to our 900+ Hiring Partners",
      "Live Weekly Workshops",
      "Access To All Courses"])
    }

  },[activeCard])


console.log('benefit',activeCard)
  return (
    <div className="mt-10 flex w-full md:w-7/12 flex-col items-center justify-center">
      <h1 className="w-full bg-[#C2F0FF] py-2 text-center text-[20px] md:text-[32px] font-semibold text-[#086788]">
        Here’s How We Do It
      </h1>
      <div className="mt-10 w-11/12 md:w-full">
        {accordian?.map((point,index) => (
            <div className="w-full">
                <BenefitAccordian point={point} index={index} benefitData={benefitData}/>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BenefitsSection;
