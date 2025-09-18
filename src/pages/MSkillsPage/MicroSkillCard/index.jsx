import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { enrollMSkill } from "../../../redux/actions/skills.js";
import {
  enrollSkill,
  getUserActivity,
} from "../../../redux/actions/userActivity.js";
import { addUserActivity } from "../../../redux/actions/profileDetails";
import { Mixpanel } from "../../../config/Mixpanel";
import Constants from "../../../common/constants";
import { userActivity } from "../../../common/constants.js";
import CardHeader from "./CardHeader";
import Thumbnail from "./Thumbnail";
import MetaData from "./MetaData";
import CardActions from "./CardActions";
import CardButtons from "./CardButtons";
import { Dialog } from "@headlessui/react";
import { IKImage } from "imagekitio-react";
import { getCustomCourse } from "../../../redux/actions/personalize.js";

const MicroSkillCard = ({
  mSkill,
  user_id,
  user_token,
  wishlist,
  removeFromWishlist,
  handleWishlist,
  enrollMSkills,
  setEnrollMSkills,
  isHomepage,
  openModal,
  setOpenModal,
  setSelectedMskill,
  isBeta,
  setCourseDetails,
  setOpenBetaModal,
  setSlicedOutComes,
  isBetaUnlocked,
  skill,
  setSelectedSkill
}) => {
  const email = useSelector((store) => store?.profileDetails?.email);
  const [isEnrollLoader, setEnrollLoader] = useState(false);
  const [openShareModal, setOpenShareModal] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const name = useSelector((store) => store?.profileDetails?.name);
  const phone_number = useSelector(
    (store) => store?.profileDetails?.["phone-number"]
  );
  const user_role = useSelector((store) => store?.userSubscription?.user_role);

  const handleExploreClick = () => {
    navigate(
      `../${mSkill["course_slug"]}/${mSkill["skill_slug"]}/${mSkill["mskill_slug"]}/${mSkill["first_lesson"]}/new_user`
    );
  };

  const userEnrollHandler = async (mskill_slug = "default") => {
    await dispatch(enrollSkill(mSkill["skill_slug"], mskill_slug, user_id));
    // dispatch(addUserActivity(user_id, userActivity.COURSE_ENROLLED, '', false, mSkill['skill_slug']));
    await dispatch(
      getUserActivity(user_id, (successObj) => {
        Mixpanel.track(Constants.Mixpanel.SKILL_ENROLLED, {
          distinct_id: email,
        });
      })
    );
  };

  const handleMskillEnroll = async () => {
    setEnrollLoader(true);
    dispatch(
      enrollMSkill(
        user_id,
        mSkill["skill_slug"],
        mSkill["mskill_slug"],
        (res) => {
          setEnrollLoader(false);
          setEnrollMSkills([...enrollMSkills, res]);
          setTimeout(() => {
            navigate(
              `../${mSkill["course_slug"]}/${mSkill["skill_slug"]}/${mSkill["mskill_slug"]}/${mSkill["first_lesson"]}`
            );
          }, 100);
        }
      )
    );
    userEnrollHandler(mSkill["mskill_slug"]);
  };

  const isEnrolled = enrollMSkills.length
    ? enrollMSkills.find((item) => item.mskill_slug === mSkill.mskill_slug)
    : null;

  return (
    <>
      <div className="-z-1 mx-2 mt-2 flex flex-col overflow-hidden rounded-sm border-2 transition duration-300 ease-in-out hover:border-sky-200 hover:shadow">
        <CardHeader isHomepage={isHomepage} mSkill={mSkill} />
        <div
          className="cursor-pointer p-3"
          onClick={() =>
          {
            if(user_token){
              console.log('clicked',)
                if(isBeta){
                    if(isBetaUnlocked){
                        window.location.href = `https://personalise.learntube.ai/welcome?email=${email}&skill_name=${encodeURIComponent(skill?.['skill-name']?.value)}`;
                    }
                    else if(
                       enrollMSkills?.find(
                          (item) => item.mskill_slug === mSkill?.mskill_slug
                        )
                    ){
                        navigate(
                            `../${mSkill["course_slug"]}/${mSkill["skill_slug"]}/${
                              mSkill["mskill_slug"]
                            }/${mSkill["first_lesson"]}/${!user_token ? "new_user" : ""}`
                          )
                    }
                    else if(user_role ==4 || user_role == 6 || user_role==2 || user_role!==3){
                      setOpenModal({
                        value: true,
                        name: skill?.['skill-name']?.value,
                        type: "mskill",
                      });
                    }
                    else{
                      console.log('friday1' , skill)
                      setOpenBetaModal(true);
                      dispatch(
                        getCustomCourse(
                          name,
                          email,
                          phone_number,
                          skill?.['skill-name']?.value,
                          (successObj) => {
                            setCourseDetails({
                              ...successObj,
                              title: skill?.['skill-name']?.value,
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
                    }
                }
              else{

                navigate(
                    `../${mSkill["course_slug"]}/${mSkill["skill_slug"]}/${
                      mSkill["mskill_slug"]
                    }/${mSkill["first_lesson"]}/${!user_token ? "new_user" : ""}`
                  )
              }
            }
            else{
                navigate(
                    `../${mSkill["course_slug"]}/${mSkill["skill_slug"]}/${
                      mSkill["mskill_slug"]
                    }/${mSkill["first_lesson"]}/${!user_token ? "new_user" : ""}`
                  )
            }
          
          }
        }
        >
          {/* mskill thumbnail - thumbnail/share icon */}
          <Thumbnail
            isHomepage={isHomepage}
            mSkill={mSkill}
            openShareModal={openShareModal}
            setOpenShareModal={setOpenShareModal}
          />
          <div className="flex basis-2/3">
            {/* left column - mskill metadata - quiz/coins/videos/duration */}
            <MetaData isHomepage={isHomepage} mSkill={mSkill} />
            {/* right column buttons - wishlist/enrolled/free certificate */}
            <CardActions
              user_token={user_token}
              user_id={user_id}
              mSkill={mSkill}
              isHomepage={isHomepage}
              removeFromWishlist={removeFromWishlist}
              handleWishlist={handleWishlist}
              wishlist={wishlist}
            />
          </div>
          {/* start learning btn - enroll/explore */}
          <CardButtons
            user_id={user_id}
            isEnrolled={isEnrolled}
            isEnrollLoader={isEnrollLoader}
            handleMskillEnroll={handleMskillEnroll}
            handleExploreClick={handleExploreClick}
            openModal={openModal}
            setOpenModal={setOpenModal}
            setSelectedMskill={setSelectedMskill}
            mSkill={mSkill}
            isBeta={isBeta}
            setCourseDetails={setCourseDetails}
            setOpenBetaModal={setOpenBetaModal}
            setSlicedOutComes={setSlicedOutComes}
            isBetaUnlocked={isBetaUnlocked}
            skill={skill}
            setSelectedSkill={setSelectedSkill}
          />
        </div>
      </div>
    </>
  );
};

export default MicroSkillCard;
