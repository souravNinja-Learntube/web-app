import { faAngleDown, faAngleRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { IKImage } from 'imagekitio-react'
import React, { useEffect } from 'react'
import { useState } from 'react'
import BenefitSliders from './BenefitSliders'

const BenefitAccordian = ({point, index ,benefitData}) => {
    const [isActive , setIsActive] = useState(false);
    useEffect(()=>{
      if(index === 0){
        setIsActive(true);
      }
    },[])
    console.log('key' , index , isActive);
  return (
    <>
       <div className={`text-[16px] md:text-[24px] font-semibold mt-2 flex flex-row items-center justify-between cursor-pointer ${ isActive ? 'rounded-t' : 'rounded-lg'}  bg-[#C2F0FF] px-4 py-4  text-[#086788]`} onClick={(e)=> {setIsActive(!isActive)}}>
            <div className="flex flex-row items-center justify-start w-[90%] md:w-full">
              {" "}
              <img
                urlEndpoint="https://assets.learntube.ai/files/"
                src="https://assets.learntube.ai/files/PRICING/img10.svg?updatedAt=1658938810160"
                transformation={[
                  {
                    height: "150",
                    width: "150",
                  },
                ]}
                className="h-5 w-5"
              />
              <p className="ml-2 ">{point}</p>
            </div>
            <FontAwesomeIcon icon={isActive ? faAngleDown :faAngleRight} />
          </div>
          {
            isActive && <BenefitSliders point={point} benefitData={benefitData}/>
          }
    </>
  )
}

export default BenefitAccordian
