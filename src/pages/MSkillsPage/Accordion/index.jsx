import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlusCircle, faMinusCircle } from "@fortawesome/free-solid-svg-icons";
import {
  enrollSkill,
  getUserActivity,
} from "../../../redux/actions/userActivity.js";
import { addUserActivity } from "../../../redux/actions/profileDetails";
import { Mixpanel } from "../../../config/Mixpanel";
import Constants from "../../../common/constants";
import { userActivity } from "../../../common/constants.js";
import { getCustomCourse } from "../../../redux/actions/personalize.js";

const Accordion = ({
  id,
  title,
  user_id,
  skillSlug,
  courseSlug,
  setEnrollMSkills,
  children,
  setOpenModal,
  setSelectedSkill,
  setOpenBetaModal,
  isBetaUnlocked,
  isBeta,
  setCourseDetails,
  setSlicedOutComes,
}) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const courses_enrolled = useSelector(
    (store) => store?.userActivity?.user_enrolled_skills
  );
  const email = useSelector((store) => store?.profileDetails?.email);
  const [isActive, setIsActive] = useState(false);
  const [isEnrollLoader, setEnrollLoader] = useState(false);
  const user_role = useSelector((store) => store?.userSubscription?.user_role);

  const name = useSelector((store) => store?.profileDetails?.name);
  const phone_number = useSelector(
    (store) => store?.profileDetails?.["phone-number"]
  );
  useEffect(() => {
    if (id === 0) {
      setIsActive(true);
    } else if (id === "open") {
      setIsActive(true);
    }
  }, [id]);

  const handleAccordionChange = () => {
    setIsActive(!isActive);
  };

  const isUserEnrolled = (courseSlug, skillSlug) => {
    if (courses_enrolled?.length > 0) {
      const index = courses_enrolled.findIndex(
        (item) =>
          item.course_slug === courseSlug && item.skill_slug === skillSlug
      );
      if (index < 0) return false;
      else return true;
    } else {
      return false;
    }
  };

  const userEnrollHandler = async (mskill_slug = "default") => {
    setEnrollLoader(true);
    await dispatch(
      enrollSkill(skillSlug, mskill_slug, user_id, (res) => {
        setEnrollMSkills(res);
      })
    );
    // dispatch(addUserActivity(user_id, userActivity.COURSE_ENROLLED, '', false, skillSlug));
    await dispatch(
      getUserActivity(user_id, (successObj) => {
        setEnrollLoader(false);
        Mixpanel.track(Constants.Mixpanel.SKILL_ENROLLED, {
          distinct_id: email,
        });
      })
    );
  };

  return (
    <div>
      <div
        className={`flex cursor-pointer items-center justify-between p-2 font-bold shadow-lg md:p-4 ${
          isActive
            ? "bg-teal-500 text-white"
            : "border-2 border-teal-500 bg-gray-100 text-gray-700"
        } rounded-lg`}
        onClick={handleAccordionChange}
      >
        <div className="md:text-2xl">{title}</div>
        <div className="align-center flex md:gap-2">
          <button
            className="mr-1 w-full rounded-md border-2 border-teal-600 bg-white py-1 px-2 text-xs font-medium text-black shadow hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:ring-offset-slate-200 disabled:bg-slate-300 md:px-6 md:text-base"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              navigate(`${skillSlug}`);
            }}
          >
            View
          </button>

          {user_id && (
            <button
              className="mr-1 w-full rounded-md bg-orange-400 py-1 px-2 text-xs font-medium text-white shadow hover:bg-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-orange-200 disabled:bg-slate-400 md:px-6 md:text-base"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setSelectedSkill(skillSlug);
                if (
                  isBeta &&
                  !isBetaUnlocked &&
                  user_role != 4 &&
                  user_role != 6 && user_role!=2 && user_role!=3
                ) {
                  //dispatch(fetchUnqiueUserUUID(name , email, phone_number ,title, (successObj)=>{
                  setOpenBetaModal(true);

                  dispatch(
                    getCustomCourse(
                      name,
                      email,
                      phone_number,
                      title,
                      (successObj) => {
                        setCourseDetails({
                          ...successObj,
                          title: title,
                          type: "skill",
                        });
                        const subarrays = [];
        
                        for (let i = 0; i < successObj?.outcome?.length; i += 3) {
                          subarrays.push(successObj?.outcome?.slice(i, i + 2));
                        }
        
                        setSlicedOutComes(subarrays);
                      },
                      (errorObj) => {}
                    )
                  );
                  // }, (errorObj)=>{}))
                } else {
                  setOpenModal((prev) => ({
                    ...prev,
                    value: true,
                    type: "skill",
                    name: title,
                  }));
                }
                // userEnrollHandler()
              }}
              disabled={isUserEnrolled(courseSlug, skillSlug) || (isBeta && isBetaUnlocked ) || isUserEnrolled(courseSlug, skillSlug)}
            >

{isBeta
                      ? isBetaUnlocked || isUserEnrolled(courseSlug, skillSlug)
                        ? "Enrolled"
                        : user_role != 4 && user_role != 6 && user_role!=2 && user_role!=3
                        ? "Unlock"
                        : "Enroll"
                      : isUserEnrolled(courseSlug, skillSlug)
                      ? "Enrolled"
                      : "Enroll"}
            </button>
          )}

          <div className="ml-2 flex pt-1 md:ml-10 md:mr-2 md:text-2xl">
            <div className="cursor-pointer">
              {isActive ? (
                <FontAwesomeIcon
                  icon={faMinusCircle}
                  className="rounded-full border border-slate-500 bg-slate-800 text-[#EEEEEE]"
                />
              ) : (
                <FontAwesomeIcon
                  icon={faPlusCircle}
                  className="rounded-full border border-slate-500 bg-slate-800 text-[#EEEEEE]"
                />
              )}
            </div>
          </div>
        </div>
      </div>
      {isActive && <div>{children}</div>}
    </div>
  );
};

export default Accordion;
