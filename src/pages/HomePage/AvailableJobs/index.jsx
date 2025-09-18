import React from "react";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { getAvailableJobs } from "../../../redux/actions/userActivity";
import Slider from "react-slick";
import UpgradeModal from "./UpgradeModal";
import { useSelector } from "react-redux";
import { getSkillCertificateProfileSection } from "../../../redux/actions/certificate";
import "./index.css";
import { IKImage } from "imagekitio-react";
import { useNavigate } from "react-router-dom";
import Spinner from "../../../components/Spinner";
import { Mixpanel } from "../../../config/Mixpanel";
import Constants from "../../../common/constants";
import PremiumButton from "../../../components/PremiumButton";


const AvailableJobs = () => {
  const [jobsData, setJobsData] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isModalActive, setIsModalActive] = useState(false);
  const [skillCertificates, setSkillCertificates] = useState([]);
  const [activeJob, setActiveJob] = useState([]);
  const user_id = useSelector(
    (store) => store?.profileDetails?.user_coins_data?.[0]?.user_id
  );
  const email = useSelector((store) => store?.profileDetails?.email)

  const settings = {
    dots: false,
    slidesToShow: 3,
    rows: 1,
    speed: 300,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    cssEase: "linear",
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
          slidesToShow: 2.05,
          infinite: true,
          dots: false,
          arrows: false,
          swipeToSlide: true,
        },
      },
    ],
  };

  useEffect(() => {
    dispatch(
      getAvailableJobs(
        user_id,
        (successObj) => {
          setJobsData(successObj);
        },
        (err) => {}
      )
    );
  }, [user_id]);

  useEffect(() => {
    if (user_id !== 0 && user_id !== null && user_id !== undefined) {
      dispatch(
        getSkillCertificateProfileSection(
          user_id,
          (successObj) => {
            setSkillCertificates(successObj);
          },
          (err) => {}
        )
      );
    }
  }, [user_id]);

  function getRndInteger(min, max) {
    return Math.floor(Math.random() * (max - min) ) + min;
  }

  return (
    <div className=" flex w-[100%] flex-col md:w-3/4 ">
      <div className="flex justify-between items-start mr-2">
            <h2 className=" ml-3 text-lg font-bold md:text-2xl">
              Available Jobs
            </h2>
            <div className="flex flex-col-reverse items-start md:flex-row">
                <div className="flex justify-center self-center items-center mb-2 md:mr-3">
                  <span className="flex h-3 w-3 mr-2">
                    <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-[#2BBD13] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-400"></span>
                  </span>
                  <div className=" text-sm md:text-md  font-bold text-[#2BBD13]">{getRndInteger(11,31)} Recruiters Online</div>
                </div>
                <div className="mb-2">
                  <PremiumButton/>
                </div>
            </div>
      </div>
      {isModalActive && (
        <UpgradeModal
          isModalActive={isModalActive}
          setIsModalActive={setIsModalActive}
          skillCertificates={skillCertificates}
          activeJob={activeJob}
          jobsData={jobsData}
          setJobsData={setJobsData}
        />
      )}
      <div className="job-scroll h-full w-full mt-1 ml-3 md:mx-0 md:mt-2">
        {jobsData.length > 0 ? (
          <Slider {...settings}>
            {jobsData.length > 0 &&
              jobsData.map((item, index) => (
                <div className="h-full border-2 border-[#FFFFFF] md:py-2">
                  <div className="flex h-full flex-col rounded-lg border-2 py-2 md:mx-2 md:px-5 md:py-2 px-1">
                    <img
                      src={item?.["job_company_logo"]?.url}
                      className="h-[78px] w-[78px] object-contain"
                      alt="job company logo"
                      width={78}
                      height={78}
                    ></img>
                    <div className="text-md mt-2 overflow-hidden text-ellipsis whitespace-nowrap font-bold md:text-lg">
                      {item?.["job_name"]}
                    </div>
                    <div className="mt-1 text-sm font-medium md:text-sm">
                      {item?.["job_company_name"]}
                    </div>
                    <div className="mt-2 text-xs text-[#939393]">
                      {item?.["job_salary"]}
                    </div>
                    <button
                      className={`${
                        item?.is_applied
                          ? "mt-4 rounded-md  bg-[#BABABA] py-2 text-white"
                          : "mt-4 rounded-md  bg-[#F87E2F] py-2 text-white"
                      }`}
                      onClick={(event) => {
                         if(item?.is_applied === false){
                          Mixpanel.track(Constants.Mixpanel.JOB_APPLICATION_ATTEMPT, {
                            distinct_id: email,
                          });
                         }

                        if (
                          user_id === 0 ||
                          user_id === null ||
                          user_id === undefined
                        ) {
                          navigate("/login");
                        } else {
                          setActiveJob(item);
                          setIsModalActive(true);
                        }
                      }}
                      disabled={item?.is_applied}
                    >
                      {item?.is_applied ? (
                        <div className="flex items-center justify-center">
                          <img
                            urlEndpoint="https://assets.learntube.ai/files/"
                            src={
                              "https://assets.learntube.ai/files/PRICING/img10.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1658938810160"
                            }
                            transformation={[
                              {
                                height: "100",
                                width: "100",
                              },
                            ]}
                            className="mr-1 h-4 w-4 rounded-full bg-white"
                          />
                          <div className="text-xs md:ml-1 md:text-lg">
                            ALREADY APPLIED
                          </div>
                        </div>
                      ) : (
                        <div className="text-xs md:text-lg">APPLY NOW</div>
                      )}
                    </button>
                  </div>
                </div>
              ))}
          </Slider>
        ) : (
          <Spinner />
        )}
      </div>
    </div>
  );
};

export default AvailableJobs;
