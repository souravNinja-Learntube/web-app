import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams, useNavigate } from "react-router-dom";

import { Tab } from "@headlessui/react";

import Accordion from "./Accordion";
import {
  faCirclePlay,
  faCirclePause,
} from "@fortawesome/free-regular-svg-icons";

import {
  faCoins,
  faUserCircle,
  faStopwatch,
  faLock,
} from "@fortawesome/free-solid-svg-icons";

import CertifcateSection from "./CertifcateSection";
import TaskMskill from "./TaskMskill";
import { fetchIsUserFromBetaProduct } from "../../redux/actions/personaliseCourse";
import { setOnboardingPhase } from "../../redux/actions/authentication";
import { setActivationPhase } from "../../redux/actions/contentPayer";
import { SET_IS_ACTIVATION } from "../../redux/actions/types";
import { useEffect, useState } from "react";
import { getCustomCourse } from "../../redux/actions/personalize";
// import UpgradeToPremium from '../../components/UpgradeToPremium';

export default function CourseSection({
  mskills,
  userProgress,
  skill,
  enrollMSkills,
  handleMskillEnroll,
  tasks,
  setOpenModal,
  setSelectedMskill,
  setOpenBetaModal,
  setCourseDetails,
  setSlicedOutComes,
  unlockedCourses,
  isBetaUnlocked,
  isBeta,
}) {
  const user_token = useSelector((store) => store?.authentication?.user_token);
  const profImg = useSelector((store) => store?.profileDetails?.profile_image);
  const user_name = useSelector((store) => store?.profileDetails?.name);

  const email = useSelector((store) => store?.profileDetails?.email);
  const items = ["Micro Skills", "Leader Board", "Certificates"];
  const dispatch = useDispatch();
  function classNames(...classes) {
    return classes.filter(Boolean).join(" ");
  }
  const { skill_slug, course_slug } = useParams();
  const navigate = useNavigate();
  const user_role = useSelector((store) => store?.userSubscription?.user_role);
  const name = useSelector((store) => store?.profileDetails?.name);
  const userRank = [
    {
      profile_image: profImg,
      name: user_name,
      coins_earned: skill?.user_coins_in_skill,
      rank: skill?.user_rank_in_skill,
    },
  ];
  const phone_number = useSelector(
    (store) => store?.profileDetails?.["phone-number"]
  );

  return (
    <Tab.Group>
      <Tab.List className="flex cursor-pointer space-x-2 p-0.5 ">
        {items.map((item) => (
          <Tab
            key={item}
            className={({ selected }) =>
              classNames(
                "mt-4 w-full rounded border-2 py-2.5 px-2 text-[11px] font-semibold leading-5 md:w-fit md:text-[16px]",
                selected
                  ? "bg-[#10A786] font-bold text-white"
                  : "border-2 border-[#E6E6E6] bg-[#FBFBFB] text-black md:hover:bg-[#F3F3F3]"
              )
            }
          >
            {item}
          </Tab>
        ))}
      </Tab.List>
      <Tab.Panels className="mt-1">
        <Tab.Panel className={classNames("rounded-xl bg-white p-1")}>
          <h2 className=" py-1 font-medium text-[#494949]">
            Enroll in 1 or more Micro-skills for free!
          </h2>

          <div className="space-y-2">
            {mskills.map((mskill, id, index) => (
              <Accordion
                title={mskill["mSkill-name"]}
                duration={mskill["mskill_duration"]}
                progress={
                  userProgress?.length
                    ? userProgress.find(
                        (item) => item.mskill_slug === mskill.mskill_slug
                      )?.progress
                    : null
                }
                isEnrolled={
                  enrollMSkills?.length
                    ? enrollMSkills.find(
                        (item) => item.mskill_slug === mskill.mskill_slug
                      )
                    : null
                }
                handleMskillEnroll={() =>
                  handleMskillEnroll(
                    mskill.mskill_slug,
                    mskill?.lessons_of_mskill[0]?.id
                  )
                }
                handleExploreClick={() =>
                  navigate(
                    `../${course_slug}/${skill_slug}/${mskill.mskill_slug}/${mskill?.lessons_of_mskill[0]?.id}/new_user`
                  )
                }
                key={mskill.mskill_slug}
                id={id}
                lastplayedLessonId={skill?.lastplayed?.lesson_id}
                setOpenModal={setOpenModal}
                setSelectedMskill={setSelectedMskill}
                mskill={mskill}
                isBeta={isBeta}
                setCourseDetails={setCourseDetails}
                setOpenBetaModal={setOpenBetaModal}
                setSlicedOutComes={setSlicedOutComes}
                isBetaUnlocked={isBetaUnlocked}
                skill={skill}
              >
                <ul>
                  {mskill["lessons_of_mskill"].map((lesson, idx) => (
                    <div
                      onClick={(e) => {
                        if (user_token) {
                          if (isBeta) {
                            if (
                              unlockedCourses?.includes(skill["skill-name"])
                            ) {
                              window.location.href = `https://personalise.learntube.ai/welcome?email=${email}&skill_name=${encodeURIComponent(
                                skill?.["skill-name"]
                              )}`;
                            } else if (
                              enrollMSkills?.find(
                                (item) =>
                                  item.mskill_slug === mskill.mskill_slug
                              )
                            ) {
                              navigate(`${mskill.mskill_slug}/${lesson.id}`);
                            } else if (
                              user_role == 4 ||
                              user_role == 6 ||
                              user_role == 3 ||
                              user_role == 2
                            ) {
                              setOpenModal({
                                value: true,
                                name: skill?.["skill-name"]?.value,
                                type: "skill",
                              });
                            } else {
                              setOpenBetaModal(true);
                            }
                          } else {
                            navigate(`${mskill.mskill_slug}/${lesson.id}`);
                          }
                        } else {
                          navigate(
                            `${mskill.mskill_slug}/${lesson.id}/new_user`
                          );
                        }
                      }}
                      key={lesson.id}
                    >
                      <li
                        // className="flex cursor-pointer items-center justify-between px-3 py-1 text-xs hover:bg-neutral-100 md:text-base"
                        className="flex cursor-pointer items-center justify-between px-3 py-1 text-xs hover:bg-neutral-100 md:text-base"
                      >
                        <h3
                          className={` ${
                            lesson?.completed
                              ? "text-[#1BDA50]"
                              : skill?.lastplayed?.lesson_id === lesson?.id
                              ? "text-[#F39508]"
                              : "text-[#636363]"
                          }`}
                        >
                          <FontAwesomeIcon
                            className={`mt-1 mr-1 ${
                              lesson?.completed
                                ? "text-[#1BDA50]"
                                : skill?.lastplayed?.lesson_id === lesson?.id
                                ? "text-[#F39508]"
                                : "text-[#636363]"
                            }
                             `}
                            icon={
                              // mskill?.urp_is_locked
                              //   ? faLock
                              //   :
                              skill?.lastplayed?.lesson_id === lesson?.id
                                ? faCirclePause
                                : faCirclePlay
                            }
                          />
                          {lesson["lesson-name"]}
                        </h3>
                        {idx === 0 && (
                          <p
                            // className="basis-[25%] text-right text-xs font-semibold text-[#9A9A9A] md:mx-4 md:text-base"
                            className="basis-[25%] text-right text-xs font-semibold text-[#9A9A9A] md:mx-4 md:text-base"
                          >
                            <FontAwesomeIcon icon={faStopwatch} />{" "}
                            {Math.floor(mskill["mskill_duration"] / 60)} min
                          </p>
                        )}
                      </li>
                    </div>
                  ))}
                </ul>

                {tasks
                  .filter((val) => val?.mskill_slug === mskill.mskill_slug)
                  .map((item, id) => (
                    <div
                      onClick={(e) => {


                        if (user_token) {
                          if (isBeta) {
                            if (
                              unlockedCourses?.includes(skill["skill-name"])
                            ) {
                              window.location.href = `https://personalise.learntube.ai/welcome?email=${email}&skill_name=${encodeURIComponent(
                                skill?.["skill-name"]
                              )}`;
                            } else if (
                              enrollMSkills?.find(
                                (item) =>
                                  item.mskill_slug === mskill.mskill_slug
                              )
                            ) {
                              navigate(
                                `/${skill?.course_slug}/${skill?.skill_slug}/${item?.mskill_slug}/${item?.first_lesson.id}`,
                                { replace: true }
                              )
                            } else if (
                              user_role == 4 ||
                              user_role == 6 ||
                              user_role == 3 ||
                              user_role == 2
                            ) {
                              setOpenModal({
                                value: true,
                                name: skill?.["skill-name"]?.value,
                                type: "skill",
                              });
                            } else {
                              setOpenBetaModal(true);
                            }
                          } else {
                            navigate(
                              `/${skill?.course_slug}/${skill?.skill_slug}/${item?.mskill_slug}/${item?.first_lesson.id}`,
                              { replace: true }
                            )
                          }
                        } else {
                          navigate(
                            `/${skill?.course_slug}/${skill?.skill_slug}/${item?.mskill_slug}/${item?.first_lesson.id}/new_user`,
                            { replace: true }
                          );
                        }
                      }}
                    >
                      <TaskMskill taskSubmitted={item} />
                    </div>
                  ))}
              </Accordion>
            ))}
          </div>
        </Tab.Panel>
        <Tab.Panel className={classNames("rounded-xl bg-white p-1")}>
          {!Boolean(skill?.real_leaderboard?.length) && (
            <h1 className="py-2 text-xl text-gray-600 md:text-xl">
              No leaderboard rankings yet
            </h1>
          )}
          {Boolean(skill?.real_leaderboard?.length) && (
            <>
              <h1 className="py-2 text-2xl font-bold md:text-2xl">
                Leaderboard
              </h1>
              <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                  <div className="overflow-hidden border-b border-gray-200 shadow sm:rounded-lg">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-[#30CDEF]">
                        <tr>
                          <th
                            scope="col"
                            className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider text-white md:px-6"
                          >
                            Rank
                          </th>
                          <th
                            scope="col"
                            className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider text-white md:px-6"
                          >
                            Name
                          </th>

                          <th
                            scope="col"
                            className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider text-white md:px-6"
                          >
                            Coins
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {skill?.real_leaderboard
                          ?.slice(
                            0,
                            Math.min(skill?.real_leaderboard.length, 10)
                          )
                          .map((item, idx) => (
                            <tr key={idx}>
                              <td className="px-2 py-4 md:px-6 ">
                                <div className="text-sm text-gray-900">
                                  {idx + 1}
                                </div>
                              </td>
                              <td className="px-2 py-4 md:px-6 ">
                                <div className="flex items-center">
                                  <div className="h-10 flex-shrink-0 md:w-10">
                                    {item.profile_image ? (
                                      <img
                                        className="h-10 w-10 rounded-full"
                                        width={40}
                                        height={40}
                                        src={item.profile_image}
                                        alt="profile image"
                                      />
                                    ) : (
                                      <FontAwesomeIcon
                                        icon={faUserCircle}
                                        size={"lg"}
                                        className={"h-10 w-10 rounded-full"}
                                      />
                                    )}
                                  </div>
                                  <div className="ml-4">
                                    <div className="text-sm font-medium text-gray-900">
                                      {item.name}
                                    </div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-2 py-4 text-sm  text-gray-500 md:px-6">
                                <FontAwesomeIcon
                                  icon={faCoins}
                                  size={"lg"}
                                  className={"ml-1 text-amber-500"}
                                />
                                &nbsp;
                                {item?.coins_earned}
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                  {Boolean(skill?.user_coins_in_skill) &&
                    Boolean(skill?.user_rank_in_skill) && (
                      <>
                        <div className="my-2 flex items-center justify-center">
                          <img
                            src="https://assets.learntube.ai/files/skill_page/dots.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1660711526141"
                            alt="dots"
                          />
                        </div>
                        <h2 className="md:text-md py-2 px-1 text-sm font-semibold text-[#10A786] underline decoration-2 underline-offset-2 md:text-lg">
                          Your rank{" "}
                        </h2>
                        <div className="overflow-hidden border-b border-gray-200 shadow sm:rounded-lg">
                          <table className="min-w-full divide-y divide-gray-200">
                            <tbody className="divide-y divide-gray-200 bg-white">
                              {userRank.map((item, idx) => (
                                <tr key={idx}>
                                  <td className="px-2 py-4 md:px-6 ">
                                    <div className="text-sm text-gray-900">
                                      {item?.rank}
                                    </div>
                                  </td>
                                  <td className="px-2 py-4 md:px-6 ">
                                    <div className="flex items-center">
                                      <div className="h-10 flex-shrink-0 md:w-10">
                                        {item.profile_image ? (
                                          <img
                                            className="h-10 w-10 rounded-full"
                                            src={item.profile_image}
                                            width={40}
                                            height={40}
                                            alt="profile image"
                                          />
                                        ) : (
                                          <FontAwesomeIcon
                                            icon={faUserCircle}
                                            size={"lg"}
                                            className={"h-10 w-10 rounded-full"}
                                          />
                                        )}
                                      </div>
                                      <div className="ml-4">
                                        <div className="text-sm font-medium text-gray-900">
                                          {item.name}
                                        </div>
                                      </div>
                                    </div>
                                  </td>
                                  <td className="px-2 py-4 text-sm  text-gray-500 md:px-6">
                                    <FontAwesomeIcon
                                      icon={faCoins}
                                      size={"lg"}
                                      className={"ml-1 text-amber-500"}
                                    />
                                    &nbsp;
                                    {item?.coins_earned}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </>
                    )}
                </div>
              </div>
            </>
          )}
        </Tab.Panel>
        <Tab.Panel className={classNames("rounded-xl bg-white p-1")}>
          <CertifcateSection mskills={mskills} />
        </Tab.Panel>
      </Tab.Panels>
    </Tab.Group>
    // <UpgradeToPremium
    //   openModal={usePremiumModal}
    //   onCloseFunction={() => setUsePremiumModal(false)}
    // />
    // </>
  );
}
