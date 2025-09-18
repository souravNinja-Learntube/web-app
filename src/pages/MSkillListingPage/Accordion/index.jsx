import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";
import {
  faStopwatch,
  faPlus,
  faMinus,
} from "@fortawesome/free-solid-svg-icons";
import { useDispatch, useSelector } from "react-redux";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { fetchUnqiueUserUUID } from "../../../redux/actions/personaliseCourse";
import { getCustomCourse } from "../../../redux/actions/personalize";
const Accordion = ({
  title,
  children,
  progress,
  id,
  isEnrolled,
  duration,
  handleMskillEnroll,
  handleExploreClick,
  setOpenModal,
  setSelectedMskill,
  mskill,
  isBeta,
  setCourseDetails,
  setOpenBetaModal,
  setSlicedOutComes,
  isBetaUnlocked,
  skill,
}) => {
  const [isActive, setIsActive] = useState(false);
  const dispatch = useDispatch();
  const user_id = useSelector((store) => store?.profileDetails?.id);
  const name = useSelector((store) => store?.profileDetails?.name);
  const email = useSelector((store) => store?.profileDetails?.email);
  const phone_number = useSelector(
    (store) => store?.profileDetails?.["phone-number"]
  );
  const user_role = useSelector((store) => store?.userSubscription?.user_role);
  useEffect(() => {
    if (id === 0) {
      setIsActive(true);
    }
  }, [id]);

  const handleAccordionChange = () => {
    setIsActive(!isActive);
  };
  return (
    <div>
      <div
        className={`flex  cursor-pointer items-center justify-between rounded border-2 bg-[#FBFBFB] p-2 font-bold shadow-lg md:flex-row ${
          parseInt(progress) === 100 && "border-[#12B890]"
        } ${
          isActive ? "border-[#F39507]" : ""
        } transition-all duration-200 ease-in-out hover:shadow-xl`}
        onClick={handleAccordionChange}
      >
        <div className="z-100 flex w-full items-center justify-between text-left text-xs md:w-auto md:text-base ">
          <h2 className={`w-auto ${isActive ? "text-[#F39507]" : ""}`}>
            {title}
            {parseInt(progress) === 100 && (
              <img
                src="https://assets.learntube.ai/files/skill_page/tick.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1657190235956"
                alt="tick"
                className="ml-2 inline-block"
              />
            )}
          </h2>
        </div>
        <div className="relative ml-1 flex  w-full items-center justify-end md:w-auto md:justify-center">
          <div className={`mt-1 flex items-center justify-around md:my-0 `}>
            {isActive && (
              <div className="flex items-center justify-between ">
                {/* <p className="text-xs md:mx-4 w-16 text-[#414141] absolute right-0 top-16">
                  <FontAwesomeIcon icon={faStopwatch} />{' '}
                  {Math.floor(duration / 60)} min
                </p> */}
                {user_id ? (
                  <button
                    className={` ${
                      isEnrolled || (isBeta && isBetaUnlocked)
                        ? "text-white"
                        : "text-[#252525]"
                    }  mr-1 rounded bg-[#FDBF48] py-1 px-3 text-center text-[11px] font-semibold shadow-lg hover:bg-[#eeb242] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-orange-200 disabled:bg-slate-400 md:text-base`}
                    onClick={(e) => {
                      console.log("propagates");
                      e.stopPropagation();
                      setSelectedMskill(mskill);
                      if (
                        isBeta &&
                        !isBetaUnlocked &&
                        user_role != 4 &&
                        user_role != 6 && user_role!=2 && user_role!=3
                      ) {
                        //dispatch(fetchUnqiueUserUUID(name , email, phone_number ,title, (successObj)=>{
                        setOpenBetaModal(true);

                        // }, (errorObj)=>{}))
                      } else {
                        setOpenModal((prev) => ({
                          ...prev,
                          value: true,
                          type: "skill",
                          name: title,
                        }));
                      }

                      // navigate('/login');
                    }}
                    disabled={isEnrolled || (isBeta && isBetaUnlocked)}
                  >
                    {isBeta
                      ? isBetaUnlocked || isEnrolled
                        ? "Enrolled"
                        : user_role != 4 && user_role != 6 && user_role!=2 && user_role!=3
                        ? "Unlock"
                        : "Enroll This"
                      : isEnrolled
                      ? "Enrolled"
                      : "Enroll This"}
                  </button>
                ) : (
                  <button
                    className="mr-1 rounded border-2 border-[#FDBF48] py-1 px-3 text-center text-[11px] font-semibold shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-orange-200 disabled:bg-slate-400 md:text-base"
                    onClick={handleExploreClick}
                  >
                    Explore
                  </button>
                )}
              </div>
            )}
            {Boolean(progress) && (
              <div className="h-8 w-8 md:h-10 md:w-10">
                <CircularProgressbar
                  value={parseInt(progress)}
                  text={`${progress}%`}
                  strokeWidth={9}
                  styles={buildStyles({
                    textSize: "24px",
                    pathTransitionDuration: 0.5,
                    // Colors
                    pathColor: `${isActive ? "#F1870A" : "#12B890"}`,
                    textColor: `${isActive ? "#F1870A" : "#12B890"}`,
                    trailColor: "#d6d6d6",
                  })}
                />
              </div>
            )}
          </div>
          <button className="ml-4 cursor-pointer  text-center  ">
            <FontAwesomeIcon
              icon={isActive ? faMinus : faPlus}
              className={`${isActive ? "text-[#F1870A]" : ""}`}
            />
          </button>
        </div>
      </div>
      {isActive && (
        <div className=" border-x-2 py-1 shadow-lg md:py-2">{children}</div>
      )}
    </div>
  );
};

export default Accordion;
