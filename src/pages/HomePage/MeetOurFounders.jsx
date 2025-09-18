import React from "react";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import './LoggedOutNavbar.css'

const MeetOurFounders = () => {
  const navigate = useNavigate();
  const founders = [
    {
      id: 1,
      name: "Shronit Ladhani",
      bio: [
        "Angel Investor",
        "30 Under 30",
        "Triathlete",
        "2x TEDx Speaker",
        "CNBC Featured",
      ],
      photo:
        "https://assets.learntube.ai/files/About-us/shronit_profile.png?updatedAt=1685422556321",
      speech:
        "Shronit Ladhani is a Maharashtra State Topper turned Angel Investor turned Social Entrepreneur with a focus on educational innovation. As Founder of LearnTube, he's accelerated 2.1M careers through AI-driven education and collaborative learning methods. A 2x TEDx speaker, he's featured at global conferences like TechCrunch Disrupt discussing Careers, Education & AI applications. An Ironman Ultra-Triathlete, he also serves on the Board of AIESEC Mumbai.",
    },
    {
      id: 2,
      name: "Gargi Ruparelia",
      bio: [
        "Scaling Expert",
        "Brand Strategist",
        "People-First Leader",
        "Classical Singer",
        "CNBC Featured",
      ],
      photo:
        "https://assets.learntube.ai/files/About-us/IMG_2173%20(1)%20(1).webp?updatedAt=1728909665965",
      speech:
        "Gargi Ruparelia is a scaling expert with deep consumer insights that drive her approach to brand, sales, people and growth. As LearnTube Co-founder, she's accelerated 2.1M careers & was a featured speaker at the 1 Billion Follower Summit on disrupting education through AI. Previously, she led product & marketing at Sweet Dreams, India's largest public sleepwear brand. A Classical Hindustani singer, she infuses creativity into all her endeavors.",
    },
  ];

  const exploreSettings = {
    dots: false,
    slidesToShow: 1,
    rows: 1,
    speed: 300,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    cssEase: "linear",
    arrows: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          infinite: false,
          dots: false,
          arrows: false,
          swipeToSlide: true,
          autoplaySpeed: 3000,
        },
      },
    ],
  };

  return (
    <div className="flex w-full flex-col md:mt-2 px-2">
      <div className="w-full arrow-scroll">
        <Slider {...exploreSettings}>
          {founders?.map((founder, index) => (
            <div className="p-1">
                <div className="relative border-2 p-6 h-[1200px] md:h-[460px] bg-white w-full  flex  flex-col gap-3 md:flex-row items-center justify-start rounded-xl  md:items-start">
                <div className="flex flex-col items-center">
                    <div className="h-auto w-full md:h-[12rem] md:w-[18rem]">
                    <img
                        src={founder?.photo}
                        alt="shronit photo"
                        className="h-[314px] w-full rounded-xl object-cover md:h-[240px] md:object-top"
                        width={"100%"}
                        height="auto"
                    />
                    </div>
                    <div className="mt-3 md:mt-16 w-full text-center">
                    <h2 className="w-full text-2xl font-semibold">
                        {founder?.name}
                    </h2>
                    <div className="w-full flex gap-0.5 leading-tight justify-center flex-wrap">
                        {
                            founder?.bio?.map((bio, index) => (
                                <p key={index} className="text-[#787878]  text-base font-medium">
                                    {bio} {index !== founder?.bio?.length - 1 &&  "|"}
                                </p>
                            ))
                        }
                   </div>
                    </div>
                </div>
                <div className="flex h-full flex-col md:mx-14 md:justify-between">
                    <div className="relative px-2 pt-9 pb-3 text-left md:pt-4">
                    <p className="text-lg font-normal italic leading-8 tracking-wide text-black">
                        {founder?.speech}
                    </p>
                    <img
                        src="https://assets.learntube.ai/files/About-us/Quote_3.svg?updatedAt=1685426930758"
                        alt="about us quote"
                        className="absolute top-0 -left-1 md:-left-9"
                        width={"auto"}
                        height={"auto"}
                    />
                    <img
                        src="https://assets.learntube.ai/files/About-us/Quote_4.svg?updatedAt=1685426983824"
                        alt="about us quote"
                        className="absolute bottom-1.5 -right-1 md:bottom-0"
                        width={"auto"}
                        height={"auto"}
                    />
                    </div>
                    <div className="mt-2 absolute bottom-0 md:relative  md:-ml-6">
                    <p className="text-lg font-medium md:text-xl">
                        With Investors Like:
                    </p>
                    <div className="my-3 flex flex-wrap items-center justify-start gap-2 pb-2 md:my-2 md:gap-1">
                        <div className="w-[28%] md:w-[12%]">
                        <img
                            src="https://assets.learntube.ai/files/AI_Syllabus_generator/Sequoia_Capital_-_png_0__1_.png?updatedAt=1685427874314"
                            alt="ai syllabus generator company logo"
                            className="h-auto w-full"
                            width={"100%"}
                            height={"auto"}
                        />
                        </div>
                        <div className="w-[36%] md:w-[18%]">
                        <img
                            src="https://assets.learntube.ai/files/About-us/logo_1.png?updatedAt=1685423014301"
                            alt="ai syllabus generator company logo"
                            className="h-auto w-full"
                            width={"100%"}
                            height={"auto"}
                        />
                        </div>
                        <div className="w-[28%] md:w-[17%]">
                        <img
                            src="https://assets.learntube.ai/files/About-us/Google_-_png_0.png?updatedAt=1685423063995"
                            alt="ai syllabus generator company logo"
                            className="h-auto w-full"
                            width={"100%"}
                            height={"auto"}
                        />
                        </div>
                        <div className="w-[35%] md:w-[18%]">
                        <img
                            src="https://assets.learntube.ai/files/About-us/AngelList_Venture_-_png_0.png?updatedAt=1685423104345"
                            alt="ai syllabus generator company logo"
                            className="h-auto w-full"
                            width={"100%"}
                            height={"auto"}
                        />
                        </div>
                        <div className="w-[35%] md:w-[18%]">
                        <img
                            src="https://assets.learntube.ai/files/About-us/Wellfound_-_png_0__1_.png?updatedAt=1685423349281"
                            alt="ai syllabus generator company logo"
                            className="h-auto w-full"
                            width={"100%"}
                            height={"auto"}
                        />
                        </div>
                        <div className="w-[24%] md:w-[12%]">
                        <img
                            src="https://assets.learntube.ai/files/About-us/Wellfound_-_png_1__1_.png?updatedAt=1685423469853"
                            alt="ai syllabus generator company logo"
                            className="h-auto w-full"
                            width={"100%"}
                            height={"auto"}
                        />
                        </div>
                    </div>
                    </div>
                </div>
                </div>
            </div>
          ))}
        </Slider>
      </div>
      <div
        className="mx-auto mt-6 flex w-3/4 cursor-pointer items-center justify-center rounded-2xl bg-[#13B284] py-2 md:mt-8 md:w-1/3"
        onClick={() => {
          navigate("/about-us");
        }}
      >
        <img
          src="https://assets.learntube.ai/files/About-us/Team_Moral_1.svg?updatedAt=1685427068324"
          alt="ai syllabus generator company logo"
          className="mr-2 w-[40px]"
          width={40}
          height={"auto"}
        />
        <p className="text-base font-semibold uppercase text-white">
          Know more about us
        </p>
      </div>
    </div>
  );
};

export default MeetOurFounders;
