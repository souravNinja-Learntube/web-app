import { IKImage } from "imagekitio-react";
import React, { useState } from "react";
import ReactPlayer from "react-player";
import ProductAnnualModal from "../ProductAnnualModal";
import { useSelector } from "react-redux";
import PriceTag1 from "./PriceTag1";
import PriceButton1 from "./PriceButton1";
import './index.css'

const PlanInformation1 = ({
  activeCard,
  activeChildProduct,
  setActiveChildProduct,
  activeChildButton,
  setActiveChildButton,
  bookingProduct,
  razorpayHandler,
  setDowngradeModal,
  setIsCheckModal,
  proPlusData
}) => {
  const [isModalEnabled, setIsModalEnabled] = useState(false);
  const user_role = useSelector((store) => store?.userSubscription?.user_role);
  const isBlocked = useSelector(store=> store?.userActivity?.user_trial_blocked);
  const pointers = { 'LearnTube Pro' : ['Unlimited Free Certificates (Skill & Micro-skill)',
    'Unlimited Access to all 250+ Courses',
   ' Verified Certification with Lifetime Validity',
   'Lifetime Access to Completed Courses'
   ] , 'LearnTubeX' : ['Unlimited Weekly Workshops & Doubt Solving',
    'Live Projects with Guidance',
    'Placement Training',
    'Unlimited Free Certificates (Skill & Micro-skill)'] , 'LearnTube Max':['100% Placement Support',
      'LinkedIn Endorsement & Recommendation Letter',
      'Unlimited Live Workshops & Projects',
      'Unlimited Free Certificates (Skill & Micro-skill)'] , 'Downgrade' :[]}
  return (
    <div className="mt-10 w-full bg-[#F5FEFF] flex flex-col justify-center items-center  rounded-lg py-2 md:mt-8 md:px-2  planInformation1-box-shadow" >
      <div className="w-full flex flex-col px-3  py-2 md:py-4 justify-center items-center bg-white rounded-lg" >
        <div className="self-start  text-[16px] md:text-[24px] font-medium">
        Get All Above Features, Including:
        </div>
        <div className="grid mt-1 w-full self-start md:self-center md:grid-cols-2 md:gap-x-5">
          {pointers[activeCard?.plan_name]?.map((point, idx) => (
            <div className="mt-1 flex w-full items-center  md:mt-2">
                <img
                  urlEndpoint="https://assets.learntube.ai/files/"
                  src="https://assets.learntube.ai/files/PRICING/img10.svg?updatedAt=1658938810160"
                  transformation={[
                    {
                      height: "150",
                      width: "150",
                    },
                  ]}
                  className="h-4 w-4 md:h-5 md:w-5"
                />
              <div className="ml-2 text-[12px] md:text-[18px]">{point}</div>
            </div>
          ))}
        </div>

        <PriceTag1
          activePlanProducts={activeCard?.plan_products}
          activeChildProduct={activeChildProduct}
          setActiveChildProduct={setActiveChildProduct}
        />
        <PriceButton1
          activePlanButtons={activeCard?.plan_button_states}
          activeChildButton={activeChildButton}
          setActiveChildButton={setActiveChildButton}
          activeChildProduct={activeChildProduct}
          activeCard={activeCard}
          bookingProduct={bookingProduct}
          razorpayHandler={razorpayHandler}
          setDowngradeModal={setDowngradeModal}
          setIsCheckModal={setIsCheckModal}
        />
      </div>
     
      {activeCard?.plan_video?.length > 0 && (
        <div className="mt-6 w-full  px-3 md:mt-10">
          <div className="text-md md:text-[24px] mb-2 font-medium ">
            Not Convinced Yet? Watch Our Video
          </div>
          <ReactPlayer
            url={activeCard?.plan_video}
            config={{
              file: {
                attributes: {
                  preload: 'auto',
                },
              },
              youtube: {
                playerVars: { modestbranding: 1, rel: 0 },
              },
            }}
            width={"100%"}
            height={
              window.innerWidth > 768
                ? window.innerWidth * (9 / 16) * (5 / 12)
                : window.innerWidth * (9 / 16)
            }
            controls={true}
            playing={false}
            onPlay={(e) => {
              // Mixpanel.track(Constants.Mixpanel.VIDEO_PLAYER_PLAY, {
              //     distinct_id: email
              // });
            }}
            onPause={(e) => {
              // Mixpanel.track(Constants.Mixpanel.VIDEO_PLAYER_PAUSE, {
              //     distinct_id: email
              // });
            }}
            //onError={(e)=> {console.log('videoPlayer' , e); dispatch(markVideoUnplayable(lessonId))}}
          />
        </div>
      )}
      {isModalEnabled && <ProductAnnualModal activeCard={activeCard} isModalEnabled={isModalEnabled} setIsModalEnabled={setIsModalEnabled} proPlusData={proPlusData} bookingProduct={bookingProduct}/>}
    </div>
  );
};

export default PlanInformation1;
