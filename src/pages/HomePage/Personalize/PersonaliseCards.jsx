import { faCirclePlay, faClock } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IKImage } from "imagekitio-react";
import React from "react";
import {
  CircularProgressbarWithChildren,
  buildStyles,
} from "react-circular-progressbar";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPersonalisedCurationStatus,
  fetchUnpaidCourseUUID,
} from "../../../redux/actions/personalize";
import { toast } from "react-toastify";

const PersonaliseCards = ({
  item,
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

  return (
    <div
      className={`flex w-full flex-col items-center justify-center p-1 md:p-2 ${
        item?.is_under_curation ? "" : "cursor-pointer"
      }`}
      onClick={(e) => {
        console.log("clicked");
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
      <div className="w-full self-center overflow-hidden  rounded-lg  bg-[#EEF3F8]">
        <div className="relative flex h-[99px] w-full items-center justify-center overflow-hidden rounded-t-lg md:h-[125px]">
          <img
            src={item?.thumbnail?.replace("default", "maxresdefault")}
            alt="thumbnail"
            className="h-[110%] w-[110%] object-cover md:h-[140%] md:w-[110%]"
            width={window.innerWidth > 758 ? "140%" : "110%"}
            height={window.innerWidth > 758 ? "140%" : "110%"}
          ></img>
          {isLocked() && !item?.is_under_curation && (
            <div className="absolute top-0 h-full w-full bg-black opacity-[50%]"></div>
          )}

          {item?.is_under_curation === true && (
            <div
              className="absolute flex h-full w-full flex-col items-center justify-center"
              onClick={(e) => {
                setOpenModal(true);
                setSelectedCourse(item);
              }}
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

          {isLocked() && !item?.is_under_curation && (
            <div
              className="absolute flex h-full w-full flex-col items-center justify-center"
              onClick={(e) => {
                if (personaliseRoles?.includes(subscriptionType)) {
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
                            userPersonalizeData?.uid ||
                              userPersonalizeData?.uuid,
                            email,
                            item?.course_name,
                            item?.course_difficulty,
                            item?.is_curation,
                            successData?.course_uuid,
                            userPersonalizeData?.access_token,
                            () => {
                              toast.success(
                                "Preparing your Personalised course!." +
                                  "Check back in later or refresh the screen"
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
                  setOpenModal(true);
                  setSelectedCourse(item);
                }
              }}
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
        <div
          className={`flex flex-col items-start justify-between rounded-b-lg ${
            !isLocked() === true ? "bg-[#D4F4FF]" : "bg-[#F3F3F3]"
          } p-3`}
        >
          <div
            className={`text-[14px] font-medium text-black line-clamp-1 md:text-[16px] ${
              !isLocked() === true ? "bg-[#D4F4FF]" : "bg-[#F3F3F3]"
            } `}
          >
            {item?.course_name}
          </div>
          <div
            className={`mt-2 flex w-full flex-row items-center justify-between ${
              !isLocked() === true ? "bg-[#ABE9FF]" : "bg-[#D0D0D0]"
            } rounded-lg p-2 md:p-3 `}
          >
            <div>
              <div className="flex items-center justify-start ">
                <FontAwesomeIcon
                  icon={faCirclePlay}
                  size={window.innerWidth > 768 ? "md" : "sm"}
                  className={`mr-1 md:mr-2 ${
                    !isLocked() === true ? "text-[#1F90CF]" : "text-[#7F7F7F]"
                  } `}
                />
                <span className="text-[12px] font-medium md:text-[14px]">
                  {item?.total_lesson_count} Lessons
                </span>
              </div>
              <div className="flex items-center justify-start">
                <FontAwesomeIcon
                  icon={faClock}
                  size={window.innerWidth > 768 ? "md" : "sm"}
                  className={`mr-1 md:mr-2 ${
                    !isLocked() === true ? "text-[#1F90CF]" : "text-[#7F7F7F]"
                  }`}
                />
                <span className="text-[12px] font-medium md:text-[14px]">
                  14 hrs
                </span>
              </div>
            </div>
            <div
              className={`h-[34px] w-[34px] ${
                !isLocked() === true ? "bg-[#ABE9FF]" : "bg-[#D0D0D0]"
              }`}
            >
              <CircularProgressbarWithChildren
                value={parseInt(item?.course_progress)}
                strokeWidth={8}
                styles={buildStyles({
                  pathTransitionDuration: 0.5,
                  // Colors
                  pathColor: `#2BBD13`,
                  textColor: "white",
                  trailColor: `${!isLocked() === true ? "#5AD5FF" : "#7F7F7F"}`,
                })}
              >
                {item?.is_under_curation ? (
                  <img
                    urlEndpoint="https://assets.learntube.ai/files/"
                    src="https://assets.learntube.ai/files/Learntube/Group%2010116.svg?updatedAt=1706521240133"
                    className="h-[16px] w-[16px]"
                    transformation={[
                      {
                        height: "50",
                        width: "50",
                      },
                    ]}
                  />
                ) : isLocked() === true ? (
                  <img
                    urlEndpoint="https://assets.learntube.ai/files/"
                    src="https://assets.learntube.ai/files/Learntube/Group%2010117.svg?updatedAt=1706689449047"
                    className="h-[16px] w-[16px]"
                    transformation={[
                      {
                        height: "50",
                        width: "50",
                      },
                    ]}
                  />
                ) : (
                  <div className="text-[9px] font-semibold">
                    {item?.course_progress}%
                  </div>
                )}
              </CircularProgressbarWithChildren>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonaliseCards;
