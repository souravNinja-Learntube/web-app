import { useNavigate } from "react-router-dom";
import { useSelector } from 'react-redux';
// import { Link } from "react-router-dom";
import './index.css'
import { IKImage } from "imagekitio-react";
import Slider from 'react-slick';
import { HomepageBanner } from "./constants";

const TopBanner = ({ scrollRef, featuredScrollRef }) => {
    const navigate = useNavigate();
    const user_id = useSelector(store => store?.profileDetails?.id);

    const handleMicroSkillBannerClick = (e) => {
        window.scrollTo({
            top: 1000,
            behavior: 'smooth'
        });
    }

    const settings = {
        dots: true,
        slidesToShow: 2,
        rows: 1,
        speed: 300,
        infinite: true,
        arrows: false,
        autoplay: true,
        autoplaySpeed: 3000,
        cssEase: "linear",
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    dots: true,
                    arrows: false,
                    swipeToSlide: true,
                },
            },
        ],
    };

    function handleBannerClick(item) {
        if (item.isExternal) {
            window.open(item.ctaLink, "_blank")
        }
        else {
            if (item.isScroll) {
                if (item.index == 2 || item.index == 3)
                    featuredScrollRef?.current?.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" })
                else {
                    scrollRef?.current?.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" })
                }
            } else {

                if (!user_id) {
                    navigate('/login')
                }
                else {
                    navigate(item.ctaLink)
                }
            }
        }
    }


    return (
        <div className="w-full">
            {/* <Link to={'/my-profile/user/certificates'} className='h-32 w-28 md:h-56 md:w-96 rounded-md md:rounded-xl shadow-xl cursor-pointer md:hover:animate-wiggle flex flex-col md:flex-row items-center p-2 md:p-3 bg-gradient-to-r from-green-200 to-green-500'>
                <p className="text-xs md:text-xl text-center text-[#096A5C] font-semi-bold md:font-bold">Earn Free Certificates</p>
                <object type="image/svg+xml" data="/stocksvgs/earnCerts.svg" className="h-14 w-14 md:h-56 md:w-48"></object>
            </Link>
            <div className='h-32 w-28 md:h-56 md:w-96 rounded-md md:rounded-xl shadow-xl cursor-pointer md:hover:animate-wiggle flex flex-col md:flex-row items-center p-2 md:p-3 bg-gradient-to-tr from-blue-700 via-blue-800 to-gray-900'>
                <p className="text-xs md:text-xl text-center text-white font-semi-bold md:font-bold">Learn With LearnTube's Chatbot On WhatsApp</p>
                <object type="image/svg+xml" data="/stocksvgs/learnWhatsappChatbot.svg" className="h-14 w-14 md:h-56 md:w-48"></object>
            </div>
            <a href="https://chrome.google.com/webstore/detail/learntube-learn-100%20-skil/jeafpcbmaphhkcbdaknfaololcljmkfc" target="_blank" className='h-32 w-28 md:h-56 md:w-96 rounded-md md:rounded-xl shadow-xl cursor-pointer md:hover:animate-wiggle flex flex-col md:flex-row items-center p-2 md:p-3 bg-gradient-to-tr from-yellow-200 via-yellow-300 to-yellow-400'>
                <p className="text-xs md:text-xl text-center text-teal-600 font-semi-bold md:font-bold">Learn With LearnTube's Chrome Extension</p>
                <object type="image/svg+xml" data="/stocksvgs/learnLearnTubePlugin.svg" className="h-14 w-14 md:h-56 md:w-48"></object>
            </a> */}
            {/* <div onClick={handleMicroSkillBannerClick} className='h-32 w-28 md:h-56 md:w-96 rounded-md md:rounded-xl shadow-xl cursor-pointer md:hover:animate-wiggle flex flex-col md:flex-row items-center p-2 md:p-3 bg-gradient-to-tr from-yellow-200 via-yellow-300 to-yellow-400'>
                <p className="text-xs md:text-xl text-teal-600 md:font-bold flex flex-col items-start gap-2 md:gap-5"><span className="bg-black p-2 rounded-md text-white uppercase">Step 1.</span><span className="md:max-w-8">Enroll In Micro-Skills</span></p>
                <object type="image/svg+xml" data="/stocksvgs/learnLearnTubePlugin.svg" className="h-14 w-14 md:h-36 md:w-48"></object>
            </div>
            <div className='h-32 w-28 md:h-56 md:w-96 rounded-md md:rounded-xl shadow-xl cursor-pointer md:hover:animate-wiggle flex flex-col md:flex-row items-center p-2 md:p-3 bg-gradient-to-tr from-blue-700 via-blue-800 to-gray-900'>
                <p className="text-xs md:text-xl text-teal-600 md:font-bold flex flex-col items-start gap-2 md:gap-5"><span className="bg-black p-2 rounded-md text-white uppercase">Step 2.</span><span className="md:w-8 text-white">Complete All Quizzes</span></p>
                <object type="image/svg+xml" data="/stocksvgs/learnWhatsappChatbot.svg" className="h-14 w-14 md:h-36 md:w-48"></object>
            </div>
            <div className='h-32 w-28 md:h-56 md:w-96 rounded-md md:rounded-xl shadow-xl cursor-pointer md:hover:animate-wiggle flex flex-col md:flex-row items-center p-2 md:p-3 bg-gradient-to-r from-green-200 to-green-500'>
                <p className="text-xs md:text-xl text-teal-600 md:font-bold flex flex-col items-start gap-2 md:gap-5"><span className="bg-black p-2 rounded-md text-white uppercase">Step 3.</span><span className="md:w-8 text-[#096A5C]">Get Free Certificates!</span></p>
                <object type="image/svg+xml" data="/stocksvgs/earnCerts.svg" className="h-14 w-14 md:h-36 md:w-48"></object>
            </div> */}
            <Slider {...settings}>
                {HomepageBanner.map(item =>
                    <div className="w-full md:h-60 h-40 flex justify-between items-center relative" onClick={() => handleBannerClick(item)}>
                        <img
                            urlEndpoint="https://assets.learntube.ai/files/"
                            src={item.image}
                            className="md:w-full md:h-full"
                            transformation={[{
                                "height": "300",
                                "width": "700",
                            }]}
                        />
                        {/* <button className="absolute md:px-4 px-2 py-1 md:text-base text-sm rounded bg-amber-300 md:bottom-10 bottom-2 md:left-9 left-6 font-bold shadow-lg" onClick={handleMicroSkillBannerClick}>Explore skills</button> */}
                    </div>)}
            </Slider>
        </div>
    );
}

export default TopBanner;