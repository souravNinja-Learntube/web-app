import { faYoutube } from "@fortawesome/free-brands-svg-icons";
import { faPlay } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Dialog } from "@headlessui/react";
import React, { useState } from "react";
import ReactPlayer from "react-player";
import { placementData } from "../Data";
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import './VideoPlayer.css'

const PlacementSupport = () => {
    const [modalEnabled , setModalEnabled] = useState({is_show : false , video_details : ""});
  return <div className="w-full px-2 py-2 bg-[#C2F0FF] flex flex-col justify-center items-center">

    {
      window.innerWidth > 768 ?  
        placementData?.map((item,index)=> <div className="bg-white w-full mt-2 px-2 py-2 md:pr-4 flex justify-center md:justify-start items-center  rounded-lg">
            <div className="w-[51%] relative py-2 mr-1 rounded-lg cursor-pointer hover:opacity-[90%]">
              <ReactPlayer
                url={item?.video_link}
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
                height={ window.innerWidth > 768 ? "22vh" : "9vh"}
                controls={true}
                playing
                className="react-player"
                playIcon={<FontAwesomeIcon icon={faYoutube} className="absolute top-[40%] left-[40%] text-[#FF0000] shadow-2xl" size="2xl"/>}
                light={item?.thumbnail}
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
            <div className="flex flex-col justify-center md:flex-row items-start md:items-center w-full">
                <div className="text-[14px] md:text-xl md:w-1/5   text-pricing_blue font-medium">{item?.label}</div>
                <div className="md:w-3/5">
                  <div className="font-bold text-[11px]    md:text-lg">{item?.title}</div>
                  <div className="text-[11px] md:text-lg">{item?.subtitle}</div>
                </div>
            </div>
        </div>)
     :  
      placementData?.map((item,index)=> <div className="bg-white w-full mt-2 px-2 py-2 md:pr-4 flex justify-center md:justify-start items-center  rounded-lg">
          <div className="w-6/12 md:w-3/12  relative" onClick={(e)=> setModalEnabled((prev)=> ({...prev , is_show : true , video_details : item?.video_link}))}>
              <img src={item?.thumbnail} width={'100%'} height={'100%'} className="w-full  rounded-lg" alt="thumbnail"></img>
              <FontAwesomeIcon icon={faYoutube} className="absolute top-[38%] left-[38%] text-[#FF0000]" size="xl"/>
          </div>
          <div className="flex flex-col justify-center ml-2 md:ml-0 md:flex-row items-start md:items-center w-full">
              <div className="text-[14px] md:text-xl md:w-1/5   text-pricing_blue font-medium">{item?.label}</div>
              <div className="md:w-3/5">
                <div className="font-bold text-[11px]    md:text-lg">{item?.title}</div>
                <div className="text-[11px] md:text-lg">{item?.subtitle}</div>
              </div>
          </div>
      </div>)
    }

   
     {
      window.innerWidth < 768 &&  modalEnabled?.is_show &&   <Dialog open={modalEnabled?.is_show} onClose={() => {
          setModalEnabled((prev)=> ({...prev , is_show : false}));
      }}
          as="div"
          style={{ zIndex: '9999999999' }}
          className="fixed inset-0 z-10 overflow-y-auto flex md:justify-start md:mt-20 -mt-10 justify-center flex-col items-center">
          <Dialog.Overlay className="fixed inset-0 bg-black opacity-70 z-10" />
          <Dialog.Title />
          <Dialog.Description />
          <div className='relative bg-white z-10 md:w-2/3 lg:w-1/3  w-5/6 rounded-xl flex flex-col justify-center py-2 px-2 items-center md:p-4  shadow-2xl'>
       
          <ReactPlayer
            url={modalEnabled?.video_details}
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
            playing={true}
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
      </Dialog>
      }
  </div>;
};

export default PlacementSupport;
