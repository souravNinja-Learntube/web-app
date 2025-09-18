import React from "react";
import { Dialog } from "@headlessui/react";
import { IKImage } from "imagekitio-react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { requestedJob } from "../../../redux/actions/userActivity";
import { toast } from "react-toastify";
import { createLeadScore } from "../../../redux/actions/pricing";
import Constants, { leadScoringActivity, userActivity } from "../../../common/constants";
import { Mixpanel } from "../../../config/Mixpanel";
import { useEffect } from "react";
import { addUserActivity } from "../../../redux/actions/profileDetails";
import './index.css'


const UpgradeModal = ({
  isModalActive,
  setIsModalActive,
  skillCertificates,
  activeJob,
  jobsData,
  setJobsData,
}) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user_role = useSelector((store) => store?.userSubscription?.user_role);
  const user_id = useSelector(
    (store) => store?.profileDetails?.user_coins_data?.[0]?.user_id
  );
  const email = useSelector((store) => store?.profileDetails?.email)
   
  useEffect(()=> {

    dispatch(addUserActivity(user_id , userActivity.JOB_APPLICATION_ATTEMPT,"",false,null));

  } ,[])
  
  if (user_role !== 4 && user_role !== 6 || user_role === 7 ) {
    return (
      <Dialog
        open={isModalActive}
        onClose={() => {
          setIsModalActive(false);
        }}
        as="div"
        className="fixed inset-0 z-10 flex h-full w-full flex-col items-center justify-center overflow-y-auto md:mt-28 md:justify-start"
      >
        <Dialog.Overlay className="fixed inset-0 z-10 bg-black opacity-70" />
        <Dialog.Title />
        <Dialog.Description />
        <div className="z-10 flex w-4/5 flex-col items-center justify-center rounded-2xl bg-white px-4 py-5 shadow-2xl  md:w-2/5  lg:w-[375px]">
          <img
            urlEndpoint="https://assets.learntube.ai/files/"
            src={
              "https://assets.learntube.ai/files/homepage-banner/webinar.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1666176870150"
            }
            transformation={[
              {
                height: "100",
                width: "100",
              },
            ]}
            className=" h-[137px] w-[137px]  "
          />
          <div className=" mt-2 text-lg font-bold">This is a premium feature!</div>
          <div className="mt-4 text-sm font-medium text-center">
            To apply for this job upgrade to <b>LearnTubeX or Max.</b>
          </div>

          <div className="mt-5 flex justify-center items-center w-full">
            <button
              className="  rounded-3xl px-4  py-2 text-sm font-medium text-white button-gradient-background "
              onClick={(event) => navigate("/pricing")}
            >
              Know More
            </button>
          </div>
        </div>
      </Dialog>
    );
  } else if (skillCertificates?.certificates.length >= 5) {
    return (
      <Dialog
        open={isModalActive}
        onClose={() => {
          setIsModalActive(false);
        }}
        as="div"
        className="fixed inset-0 z-10 flex h-full w-full flex-col items-center justify-center overflow-y-auto md:mt-28 md:justify-start"
      >
        <Dialog.Overlay className="fixed inset-0 z-10 bg-black opacity-70" />
        <Dialog.Title />
        <Dialog.Description />
        <div className="z-10 flex w-4/5 flex-col items-center justify-center rounded-2xl bg-white px-4 py-5 shadow-2xl md:w-2/5  lg:w-[375px]">
          <img
            urlEndpoint="https://assets.learntube.ai/files/"
            src={
              "https://assets.learntube.ai/files/homepage-banner/image2.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667041810641"
            }
            transformation={[
              {
                height: "100",
                width: "100",
              },
            ]}
            className=" h-[137px] w-[137px]  "
          />
          <div className=" mt-2 text-center text-xl font-bold">
            Send application for review?
          </div>
          <div className="mt-4 text-center text-sm font-medium">
            Do you want to send your application for this job?
          </div>

          <div className="mt-5 flex w-full">
            <button
              className="mr-1  w-full rounded-3xl border-2  border-pricing_blue px-2 py-2 text-sm font-bold text-pricing_blue"
              onClick={(event) => setIsModalActive(false)}
            >
              Cancel
            </button>
            <button
              className="ml-1  w-full rounded-3xl px-2  py-2 text-sm font-medium text-white button-gradient-background "
              onClick={(event) => {
                dispatch(
                  requestedJob(
                    user_id,
                    activeJob?.id,
                    (successObj) => {
                      dispatch(createLeadScore(user_id , leadScoringActivity.APPLIED_JOB.type))
                      dispatch(addUserActivity(user_id , userActivity.JOB_APPLICATION_SUCCESS,"",false,null))
                      Mixpanel.track(Constants.Mixpanel.APPLIED_JOB, {
                        distinct_id: email,
                      });
                      let newJobs = jobsData.map((jobData) => {
                        if (jobData === activeJob) {
                          return { ...jobData, is_applied: true };
                        } else return { ...jobData };
                      });

                      setJobsData(newJobs);
                      setIsModalActive(false);
                      toast.success(`You have successfully Applied for a Job`, {
                        closeButton: false,
                      });
                    },
                    (err) => {}
                  )
                );
              }}
            >
              Apply Now
            </button>
          </div>
        </div>
      </Dialog>
    );
  } else {
    return (
      <Dialog
        open={isModalActive}
        onClose={() => {
          setIsModalActive(false);
        }}
        as="div"
        className="fixed inset-0 z-10 flex h-full w-full flex-col items-center justify-center overflow-y-auto md:mt-28 md:justify-start"
      >
        <Dialog.Overlay className="fixed inset-0 z-10 bg-black opacity-70" />
        <Dialog.Title />
        <Dialog.Description />
        <div className="z-10 flex w-4/5 flex-col items-center justify-center rounded-2xl bg-white px-4 py-5 shadow-2xl md:w-2/5  lg:w-[375px]">
          <img
            urlEndpoint="https://assets.learntube.ai/files/"
            src={
              "https://assets.learntube.ai/files/homepage-banner/image1.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667041810484"
            }
            transformation={[
              {
                height: "100",
                width: "100",
              },
            ]}
            className=" h-[137px] w-[137px]  "
          />
          <div className=" mt-2 text-center text-lg font-bold">
            You are not eligible for this job yet
          </div>
          <div className="mt-4 text-center text-sm font-medium">
            Please complete atleast <b>5 skills</b> to be eligible for applying
            to jobs.
          </div>

          <div className="mt-5 flex w-full items-center justify-center">
            <button
              className="ml-1  w-3/4 rounded-3xl px-2  py-2 text-sm font-medium text-white button-gradient-background "
              onClick={(event) => setIsModalActive(false)}
            >
              Continue Learning
            </button>
          </div>
        </div>
      </Dialog>
    );
  }
};

export default UpgradeModal;
