import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import {
  DOMAIN_CLOUD_COMPUTING,
  DOMAIN_BUSINESS_AND_MANAGEMENT,
  DOMAIN_DATA_SCIENCE_AND_ANALYTICS,
  DOMAIN_DESIGN_ART_AND_TOOLS,
  DOMAIN_DEFAULT,
  DOMAIN_DEVELOPMENT_TOOLS_NO_CODE,
  DOMAIN_DIGITAL_MARKETING,
  DOMAIN_FILM_MAKING,
  DOMAIN_FINANCE_AND_INVESTMENTS,
  DOMAIN_HARDWARE_AND_SECURITY,
  DOMAIN_LANGUAGES,
  DOMAIN_MUSIC,
  DOMAIN_OS_AND_DB,
  DOMAIN_PROGRAMMING,
  DOMAIN_UI_UX,
  DOMAIN_WEB_3,
} from "../../../../../common/constants";
import Slider from "react-slick";
import { useState } from "react";
import { IKImage } from "imagekitio-react";
import CNLogo from "../../../../../components/CNLogo";
import { faBriefcaseClock } from "@fortawesome/free-solid-svg-icons";

const CertificatePerk = () => {
  const lastEnrolled = useSelector(
    (store) => store?.userActivity?.user_enrolled_skills
  );
  const [selectedDomain, setSelectedDomain] = useState(
    DOMAIN_DEFAULT
  );
  const user_name = useSelector((store) => store?.profileDetails?.name);
  const last_enrolled_skills = useSelector((store)=> store?.userActivity?.user_enrolled_skills);
console.log('certificate' , last_enrolled_skills?.[last_enrolled_skills?.length - 1]?.course_slug)
  useEffect(()=>{

    switch (last_enrolled_skills?.[last_enrolled_skills?.length - 1]?.course_slug) {
      case 'programming-courses':
        setSelectedDomain(DOMAIN_PROGRAMMING)
        break;
      case 'uiux-courses':
        setSelectedDomain(DOMAIN_UI_UX)
        break;
      case 'business-management-courses':
        setSelectedDomain(DOMAIN_BUSINESS_AND_MANAGEMENT)
        break;
      case 'digital-marketing-courses':
        setSelectedDomain(DOMAIN_DIGITAL_MARKETING)
        break;
      case 'data-science-analytics-courses':
        setSelectedDomain(DOMAIN_DATA_SCIENCE_AND_ANALYTICS)
        break;
      case 'design-art-tools-courses':
        setSelectedDomain(DOMAIN_DESIGN_ART_AND_TOOLS)
        break;
      case 'music-courses':
        setSelectedDomain(DOMAIN_MUSIC)
        break;
      case 'cloud-computing-courses':
        setSelectedDomain(DOMAIN_CLOUD_COMPUTING);
        break;
      case 'web-3-courses':
        setSelectedDomain(DOMAIN_WEB_3)
        break;
      case 'operating-system-and-databases-courses':
        setSelectedDomain(DOMAIN_OS_AND_DB);
        break;
      case 'development-tools-and-no-code-courses':
        setSelectedDomain(DOMAIN_DEVELOPMENT_TOOLS_NO_CODE)
        break;
      case 'finance-investments-courses':
        setSelectedDomain(DOMAIN_FINANCE_AND_INVESTMENTS)
        break;
      case 'hardware-and-network-security-courses':
        setSelectedDomain(DOMAIN_HARDWARE_AND_SECURITY);
        break;
      case 'film-making-courses':
        setSelectedDomain(DOMAIN_FILM_MAKING)
        break;
      default:
        setSelectedDomain(DOMAIN_DEFAULT)
        break;
    }






  },[])
  const settings = {
    dots: false,
    slidesToShow: 3.5,
    rows: 1,
    speed: 300,
    cssEase: "linear",
    infinite: false,
    dots: false,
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
          slidesToShow: 1.5,
          infinite: false,
          dots: false,
          arrows: false,
          swipeToSlide: true,
        },
      },
    ],
  };

  // useEffect(()=>{

  // },[lastEnrolled])

  return (
    <div className="bg-[#C2F0FF]">
      <Slider {...settings}>
        {selectedDomain?.length > 0 &&
          selectedDomain?.map((item, index) => (
            <div className="relative mt-2 ml-2 bg-[#C2F0FF] flex h-full flex-col items-center justify-center   text-center font-light text-white md:py-2">
              <img
                urlEndpoint="https://assets.learntube.ai/files/"
                src={
                  "https://assets.learntube.ai/files/PRICING/Group_7719.svg?updatedAt=1684572338778"
                }
                transformation={[
                  {
                    height: "100",
                    width: "100",
                  },
                ]}
                className="w-[97%] rounded-lg"
              />
              <div className="absolute w-[97%] top-2 md:top-4 flex flex-col items-center justify-center">
                <img
                  src="/img/learntube.png"
                  className=" w-10 md:w-12 self-center  "
                  alt="learntube logo"
                  width={window.innerWidth > 758 ? '48px': '40px'}
                  height={100}
                ></img>
                <div className="absolute top-5 md:top-6 self-center text-xs md:text-sm">
                  Certificate of Completion
                </div>
                <div className="certificate absolute top-[36px] md:top-10 text-[5px] md:text-[8px] italic">
                  This Certificate is presented to
                </div>
                <div className="text-sm md:text-md absolute top-[42px] md:top-12">{user_name}</div>
                <div className="certificate absolute  top-[64px] md:top-[68px] text-[6px] md:text-[8px] italic " >
                  for successfully completing
                </div>
                <div className="certificate absolute  top-[72px] md:top-[76px] text-[6px] md:text-[8px] italic">
                  {item}
                </div>
                <img
                  src="https://assets.learntube.ai/files/Optimized_premium_folder/CEOSign.webp?updatedAt=1689922083254"
                  className=" absolute top-[80px] md:top-[90px] w-14 self-center "
                  alt="signature"
                  width={56}
                  height={100}
                />
                <div className=" absolute text-[6px] md:text-[8px] top-[98px] md:top-[108px]">Shronit Ladhani</div>
                <div className="font-medium absolute text-[6px] md:text-[8px] top-[108px] md:top-[118px]">Founder and CEO ,CAREERNINJA</div>
                <div className=" absolute text-[5px] md:text-[6px] top-[120px] md:top-[130px] ">Id: Dat183643992473</div>
                <div className=" absolute text-[5px] md:text-[6px] top-[128px] md:top-[138px] ">Date: {new Date().toLocaleDateString("en-US")}</div>
              </div>
            </div>
          ))}
      </Slider>
    </div>
  );
};

export default CertificatePerk;
