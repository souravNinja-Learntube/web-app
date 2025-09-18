import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { IKImage } from "imagekitio-react";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import {
  getAggregatedCertificateCount,
  getCertificateReviews,
} from "../../redux/actions/certificate";
import { images } from "../Profile/imagelinks";
import "./slider.css";
import { Dialog } from "@headlessui/react";
import './index.css'

const MskillBanner = ({isOverlay , setIsOverlay}) => {
  const user_role = useSelector((store) => store?.userSubscription?.user_role);
  const isEpsCalculated = useSelector(
    (store) => store?.userActivity?.eps_score?.is_eps_calculated
  );

  const [aggregatedCertificateCount, setAggregatedCertificateCount] =
    useState("");
  const [certificateReviews, setCertificateReviews] = useState([]);
  const [selectedImage , setSelectedImage] = useState('');
  const [overlayedImages, setOverlayedImages] = useState([]);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      getAggregatedCertificateCount(
        30,
        (successObj) => setAggregatedCertificateCount(successObj[0]?.count),
        (errObj) => {}
      )
    );

    dispatch(
      getCertificateReviews((successObj) => setCertificateReviews(successObj))
    );
  }, []);

  function modifiedArray() {
    const newArray = images.sort((a, b) => 0.5 - Math.random());
    return newArray.slice(0, 4);
  }

  function handleImages (id) {
    const firstArray = certificateReviews.slice(id, certificateReviews.length)
    const secondArray = certificateReviews.slice(0, id)
    const newImageArray = firstArray.concat(secondArray)
    // console.log(newImageArray);
    setOverlayedImages(newImageArray)
    setIsOverlay(true)
  }

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay:true,
    slidesToShow: 4,
    slidesToScroll: 1,
    adaptiveHeight: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          speed: 500,
          infinite: true,
          autoplay:true,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          infinite: true,
          dots: true,
          arrows: false,
          // swipeToSlide: true,
          autoplay:true,
          speed: 500,
          adaptiveHeight: true,
        },
      },
    ],
  };

  const newSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    autoplay:false,
    
    slidesToScroll: 1,
    adaptiveHeight: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          speed: 500,
          infinite: true,
          autoplay:true,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          infinite: true,
          dots: true,
          arrows: true,
          swipeToSlide: true,
          autoplay:true,
          speed: 500,
          adaptiveHeight: true,
        },
      },
    ],
  };
 
  return (
    <>
    <Dialog
        open={isOverlay}
        onClose={() => {
          setIsOverlay(false);
        }}
        as="div"
        className="fixed inset-0 z-10 flex h-full w-full flex-col items-center justify-center md:my-auto"
      >
        <Dialog.Overlay className="fixed inset-0 z-10 bg-black opacity-70" />
        <Dialog.Title />
        <Dialog.Description />
        <div className="z-10 flex w-[90%] flex-col items-center justify-center rounded-2xl bg-white px-3 py-4 shadow-2xl  md:w-2/5  lg:w-[600px]">
          <div className="lg:w-4/5 w-full">
            <Slider {...newSettings}>
              {overlayedImages.map((review, idx) => (
                <div className="">
                  <div className="h-auto cursor-pointer"
                  onClick={()=> handleImages(idx)}
                  >
                    <img src={review?.review_image?.url} width={'100%'} height={100} alt="review images"></img>
                  </div>
                </div>
              ))}
            </Slider>
        </div>
        </div>
      </Dialog>
      <div className="mt-6 flex items-center justify-center">
        <img
          urlEndpoint="https://assets.learntube.ai/files/"
          src="https://assets.learntube.ai/files/banner/skill.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1672041829172"
          className=" w-full md:w-2/5"
          transformation={[
            {
              height: "50",
              width: "50",
            },
          ]}
        />
      </div>
      {user_role === 1 && (
        <div className=" mt-6 flex items-center justify-center">
          <div
            className="flex w-full flex-col justify-center rounded-lg px-4  py-4 md:w-2/5 mskillbanner-basic-linear-gradient"
          >
            <button
              className="text-md rounded-lg py-2 font-semibold mskillbanner-basic-unlock-background-gradient"
              onClick={(e) => navigate("/pricing")}
            >
              Unlock All Certificates
            </button>
            <div className="mt-2 text-sm text-white">
              With <span className="font-semibold">LearnTube Pro</span>&nbsp;(&
              higher plans)
            </div>
            <div className="flex flex-col py-1">
              <div className="mt-2 flex items-center justify-start">
                <FontAwesomeIcon
                  icon={faCheck}
                  className="text-md rounded-md bg-white px-1 py-1 text-[#1CB05E]"
                />
                <span className="text-md ml-2 text-white">
                  Unlimited Free Certification
                </span>
              </div>
              <div className="mt-2 flex items-center justify-start">
                <FontAwesomeIcon
                  icon={faCheck}
                  className="rounded-md bg-white px-1 py-1 text-[#1CB05E]"
                />
                <span className="text-md ml-2 text-white">
                  Access to All 200+ Courses
                </span>
              </div>
              <div className="mt-2 flex items-center justify-start">
                <FontAwesomeIcon
                  icon={faCheck}
                  className="rounded-md bg-white px-1 py-1 text-[#1CB05E]"
                />
                <span className="text-md ml-2 whitespace-nowrap text-white">
                  Micro Skills & Skills Certificates
                </span>
              </div>
              {isEpsCalculated && (
                <div className="mt-2 flex items-center justify-start">
                  <FontAwesomeIcon
                    icon={faCheck}
                    className="text-md rounded-md bg-white px-1 py-1 text-[#1CB05E]"
                  />
                  <span className="text-md ml-2 text-white">
                    Boost Job Eligibility to 67%+
                  </span>
                </div>
              )}
              <div className="mt-4 flex flex-col items-start justify-center">
                <h1 className="text-xs  font-semibold text-white">
                  Certificates Earned This Week
                </h1>
                <div className="flex items-center justify-center">
                  <div className="mr-2 text-lg font-black text-white md:mr-3 md:text-2xl">
                    {aggregatedCertificateCount}
                  </div>
                  <div className="flex">
                    {modifiedArray().map((e) => (
                      <img
                        src={e}
                        className="-ml-1 h-6 w-6 rounded-full outline outline-2 outline-white"
                        width={24}
                        height={24}
                        alt="images"
                      ></img>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <h2 className="md:text-md mt-8 text-center text-lg font-bold lg:text-lg">
        How These Can Help
      </h2>
      {certificateReviews.length > 0 && <div className="corousel mb-10 w-full">
        <Slider {...settings}>
          {certificateReviews.map((review, idx) => (
            <div className="">
              <div className="flex h-[350px] flex-col items-center  justify-center px-1 md:h-[100px] md:p-2 lg:h-[260px] cursor-pointer"
              onClick={()=> handleImages(idx)}
              >
                <img src={review?.review_image?.url} width={'100%'} height={100} alt="review images"></img>
              </div>
            </div>
          ))}
        </Slider>
      </div>}
      
      {!isEpsCalculated && (
        <div className="mt-6  flex flex-col items-center justify-center ">
          <div className="text-sm font-semibold">How Job Ready Are You?</div>
          <button
            className="mt-2 flex items-center justify-center rounded-3xl px-3 py-2 mskillbanner-job-background-gradient"
            
            onClick={(e) => navigate("/my-profile/user")}
          >
            <img
              urlEndpoint="https://assets.learntube.ai/files/"
              src="https://assets.learntube.ai/files/Profile-section/thumbUp.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1666696717785"
              className="mr-2 h-6 w-6 md:h-8 md:w-8"
              transformation={[
                {
                  height: "50",
                  width: "50",
                },
              ]}
            />
            <div className="text-[14px] font-semibold text-white">
              Get Free Profile Review
            </div>
          </button>
        </div>
      )}
    </>
  );
};

export default MskillBanner;
