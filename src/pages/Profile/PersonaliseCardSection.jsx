import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { fetchPersonalisedCurationStatus, fetchUnpaidCourseUUID } from '../../redux/actions/personalize';
import { IKImage } from 'imagekitio-react';
import {
    CircularProgressbarWithChildren,
    buildStyles,
  } from "react-circular-progressbar";
import { toast } from "react-toastify";
import './index.css'

const PersonaliseCardSection = ({ item,
    setOpenModal,
    setSelectedCourse,
    userPersonalizeData,
    allPersonaliseCourses,
  }) => {

        const email = useSelector((store) => store?.profileDetails?.email);
  const unlockedPersonalisedCoursesList = useSelector(
    (store) => store?.personaliseCourse?.userUnlockedPersonalisedCourses
  );


  const subscriptionType = useSelector(
    (store) => store?.userSubscription?.role_type
  );
  const personaliseRoles = ["x", "max"];
  const dispatch = useDispatch();
  
  const isLocked = () => {
    if (personaliseRoles?.includes(subscriptionType)) {
      if (item?.is_locked) {
        return true;
      } else {
        return false;
      }
    } else {
      if (item?.is_locked) {
        return true;
      } else {
        if (!unlockedPersonalisedCoursesList?.includes(item?.course_name)) {
          return true;
        }
        return false;
      }
    }
  };

  const isRedeem = () => {
    if (item?.is_locked) {
      return true;
    } else {
      return false;
    }
  };

  console.log('allpersonalize' , allPersonaliseCourses);

  return (
    <div
    className={`personalizecard-box-shadow rounded-lg bg-[#EEF3F8] ${ (item?.is_under_curation && !item?.is_locked) ? '': 'cursor-pointer' }`}
    
    onClick={(e) => {
        if (item?.is_under_curation === true) {
            //do nothing
            setOpenModal(false);
          } else if (personaliseRoles?.includes(subscriptionType)) {
            if (isRedeem()) {
              dispatch(
                fetchUnpaidCourseUUID(
                  userPersonalizeData?.uid || userPersonalizeData?.uuid,
                  item?.course_name,
                  item?.is_curation,
                  userPersonalizeData?.access_token,
                  (successData) => {
                    dispatch(
                      fetchPersonalisedCurationStatus(
                        userPersonalizeData?.user_name ||
                          userPersonalizeData?.name,
                        userPersonalizeData?.uid || userPersonalizeData?.uuid,
                        email,
                        item?.course_name,
                        item?.course_difficulty,
                        item?.is_curation,
                        successData?.course_uuid,
                        userPersonalizeData?.access_token,
                        () => {
                          toast.success(
                            "Preparing your Personalised course!.Check back in later or refresh the screen"
                          );
                          allPersonaliseCourses();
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
                `https://personalise.learntube.ai/welcome?email=${email}&skill_name=${encodeURIComponent(item?.course_name)}&utm_source=personalize-homePage&utm_medium=unlocked-course`,
                "_blank"
              );
            }
          } else if (isLocked()) {
            setOpenModal(true);
            setSelectedCourse(item);
          } else {
            window.open(
              `https://personalise.learntube.ai/welcome?email=${email}&skill_name=${encodeURIComponent(item?.course_name)}&utm_source=personalize-homePage&utm_medium=unlocked-course`,
              "_blank"
            );
          }
    }}
  >
    <div className="relative flex h-[99px] w-full items-center justify-center overflow-hidden rounded-t-lg md:h-[125px]">
      <img
        src={item?.thumbnail?.replace("default", "maxresdefault")}
        className="h-[110%] w-[110%] md:h-[140%] md:w-[110%]"
        height={window.innerWidth > 758 ? '140%': '140%'} 
        width={window.innerWidth > 758 ? '140%': '140%'}
        alt="thumbnail"
      ></img>
      {isLocked()  && !item?.is_under_curation  && (
        <div className="absolute top-0 h-full w-full bg-black opacity-[50%]"></div>
      )}
      {isLocked() && item?.is_under_curation && (
        <div
          className="absolute flex h-full w-full  flex-col items-center justify-center"
          
        >
          <img
            urlEndpoint="https://assets.learntube.ai/files/"
            src="https://assets.learntube.ai/files/Learntube/Group%2010116.svg?updatedAt=1706521240133"
            className=""
            transformation={[
              {
                height: "50",
                width: "50",
              },
            ]}
          />
          <div className="mt-1 font-montserrat text-[12px] font-bold text-white underline md:text-[16px]">
            Personalising Your Course...
          </div>
        </div>
      )}

      {isLocked()  && !item?.is_under_curation && (
        <div
          className="absolute flex h-full w-full flex-col items-center justify-center"
          
        >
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
          <div className="mt-1 font-montserrat text-[12px] font-bold text-white underline md:text-[16px]">
          {personaliseRoles?.includes(subscriptionType)
                  ? "Redeem Course Now"
                  : "Unlock Course Now"}
          </div>
        </div>
      )}
    </div>
    <div className="flex items-center justify-between rounded-b-lg bg-[#EEF3F8] p-3">
      <div className="bg-[#EEF3F8] text-[12px] font-medium text-black md:text-[14px]">
        {item?.course_name}
      </div>
      <div className="h-[34px] w-[34px] bg-[#EEF3F8]">
        <CircularProgressbarWithChildren
          value={parseInt(item?.course_progress)}
          strokeWidth={8}
          styles={buildStyles({
            pathTransitionDuration: 0.5,
            // Colors
            pathColor: `#2BBD13`,
            textColor: "white",
            trailColor: "#ECECEC",
          })}
        >
          <div className="text-[9px] font-medium">
            {item?.course_progress}%
          </div>
        </CircularProgressbarWithChildren>
      </div>
    </div>
  </div>
  )
}

export default PersonaliseCardSection
