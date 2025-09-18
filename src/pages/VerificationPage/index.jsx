import { useEffect, useRef, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import {
  locationWithoutPermission,
  locationWithPermission,
} from "../../redux/actions/location"
import { countryPhoneCodes } from "../LandingPage/countryPhoneCode"
import WhatsAppVerification from "./WhatsAppVerification/index"
import OtpVerification from "./OtpVerification/index"
import { IKImage } from "imagekitio-react"
import { HiringPartnersImg, InDemandLinksImg, LearnersImg, RewardImg } from "../LandingPage/imageLinks"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faStar } from "@fortawesome/free-solid-svg-icons"
import ReactPixel from "react-facebook-pixel"
import FooterLandingPage from "../LandingPage/FooterLandingPage"
import Logo from "../OnboardingRevampPage/Logo"
import './index.css'

export default function VerificationPage() {
    const dispatch = useDispatch()
    const user_id = useSelector((store) => store?.profileDetails?.id)
    const [selectedCountry, setSelectedCountry] = useState(
        countryPhoneCodes.find((el) => el?.name === "India")
    )
    const [phoneNumber, setPhoneNumber] = useState("")
    const [isWhatsApp ,setIsWhatsApp] = useState(true)
    const scrollRef = useRef()
    const [isOnboarded , setIsOnboarded] = useState(false)


  
    useEffect(() => {
        dispatch(locationWithoutPermission(user_id));

        const successCallback = async (data) => {
            const latitude = data.coords.latitude;
            const longitude = data.coords.longitude;
            dispatch(locationWithPermission(user_id, latitude, longitude));
        }
        setTimeout(() => { navigator.geolocation.getCurrentPosition(successCallback, (error) => {})}, 1000)

        setTimeout(() => { scrollRef.current.scrollIntoView({ behavior: 'smooth'})}, 100)

        ReactPixel.pageView();

    }, [dispatch, user_id]); 

  return (
    <div className="flex  w-full flex-col items-center justify-start overflow-x-clip text-white parent-custom-radial-gradient" >
        <div className={`flex w-full items-center mt-4 justify-center gap-4 px-7 md:px-16`}>
        <div className='w-fit bg-white flex items-center p-2  rounded-md gap-2'>
                    <img src="https://assets.learntube.ai/files/post-payment-updates/image%2011.svg?updatedAt=1728356261811" loading="eager" alt="" width={31} height={31} className='xl:w-[35px] xl:h-[35px] w-full h-full'/>
                    <p className='font-medium text-md text-black'>LearnTube.ai</p>
                </div>
        </div>
        <div className="w-full flex flex-col md:flex-row">
            <div className="w-full md:px-10 md:ml-14">
                <h2 className="px-3 text-center mt-8 text-[32px] font-semibold leading-10 md:mt-14 md:w-[90%] md:text-left md:text-[44px] md:leading-[3rem]"><span className="text-[#00C1FF]">Get Certified </span>By Learning <span className="text-[#00C1FF]">200+ Skills For Free </span> on YouTube.</h2>  
                <div className="mt-10">
                <div className="flex flex-col items-center justify-start md:flex-row">
                    <div className="flex">
                        {InDemandLinksImg?.map((item) => (
                            <img
                            urlEndpoint="https://assets.learntube.ai/files/"
                            className="mx-0.5 h-6 w-6 md:h-6 md:w-6"
                            src={item}
                            loading="eager"
                            transformation={[
                                {
                                height: "26",
                                width: "26",
                                },
                            ]}
                            />
                        ))}
                    </div>
                    <p className="ml-4 md:text-xl font-semibold">210+ In-Demand Skills</p>
                    </div>
                    <div className="mt-4 flex flex-col items-center justify-start md:flex-row">
                        <div className="flex">
                            {LearnersImg.map((item) => (
                                <img
                                urlEndpoint="https://assets.learntube.ai/files/"
                                className="mx-0.5 h-6 w-6 rounded-full md:h-6 md:w-6"
                                src={item}
                                loading="eager"
                                transformation={[
                                    {
                                    height: "26",
                                    width: "26",
                                    },
                                ]}
                                />
                            ))}
                        </div>
                        <p className="ml-4 md:text-xl font-semibold">8,00,000+ Learners</p>
                    </div>
                    <div className="mt-4 flex flex-col items-center justify-start md:flex-row">
                        <div className="flex ">
                            {HiringPartnersImg?.map((item, index) => (
                                <img
                                urlEndpoint="https://assets.learntube.ai/files/"
                                className="mx-0.5 h-6 w-6 md:h-6 md:w-6 "
                                src={item}
                                loading="eager"
                                transformation={[
                                    {
                                    height: "26",
                                    width: "26",
                                    },
                                ]}
                                />
                            ))}
                        </div>
                        <p className="ml-4 md:text-xl font-semibold">1100+ Hiring Partners</p>
                    </div>
                    <div className="mt-4 flex flex-col items-center justify-start md:flex-row">
                        <div className="flex">
                            <FontAwesomeIcon
                                icon={faStar}
                                className="mx-0.5 h-6 w-6 text-yellow-500 md:h-6 md:w-6"
                            />
                            <FontAwesomeIcon
                                icon={faStar}
                                className="mx-0.5 h-6 w-6 text-yellow-500 md:h-6 md:w-6"
                            />
                            <FontAwesomeIcon
                                icon={faStar}
                                className="mx-0.5 h-6 w-6 text-yellow-500 md:h-6 md:w-6"
                            />
                            <FontAwesomeIcon
                                icon={faStar}
                                className="mx-0.5 h-6 w-6 text-yellow-500 md:h-6 md:w-6"
                            />
                            <FontAwesomeIcon
                                icon={faStar}
                                className="mx-0.5 h-6 w-6 text-yellow-500 md:h-6 md:w-6"
                            />
                        </div>
                        <p className="ml-4 md:text-xl font-semibold">4.8/5 Average Course Rating</p>
                    </div>
                    <div className="mt-4 flex flex-col items-center justify-start md:flex-row">
                        <div className="flex">
                            {RewardImg?.map((item) => (
                                <img
                                urlEndpoint="https://assets.learntube.ai/files/"
                                className="mx-0.5 h-6 w-6 md:h-6 md:w-6"
                                src={item}
                                transformation={[
                                    {
                                    height: "26",
                                    width: "26",
                                    },
                                ]}
                                />
                            ))}
                        </div>
                        <p className="ml-4 md:text-xl font-semibold">Unlock Rs. 1 Lakh+ Rewards</p>
                    </div>
                </div>
            </div>
            <div className="w-full flex flex-col items-center">
                <div className="mt-16 flex w-[93%] flex-col border-2 border-[#1CB05E] rounded-lg bg-[#2D4F71] p-4 md:w-2/3 card-box-shadow " >
                    {isWhatsApp ? (
                    <WhatsAppVerification
                        selectedCountry={selectedCountry}
                        setSelectedCountry={setSelectedCountry}
                        phoneNumber={phoneNumber}
                        setPhoneNumber={setPhoneNumber}
                        setIsWhatsApp={setIsWhatsApp}
                        scrollRef={scrollRef}
                        isOnboarded={isOnboarded}
                    />
                    ) : (
                    <OtpVerification
                        selectedCountry={selectedCountry}
                        setSelectedCountry={setSelectedCountry}
                        phoneNumber={phoneNumber}
                        setPhoneNumber={setPhoneNumber}
                        setIsWhatsApp={setIsWhatsApp}
                        scrollRef={scrollRef}
                        isOnboarded={isOnboarded}
                    />
                    )}
                </div>
            </div>
        </div>
        <div className="w-full mt-10">
            <FooterLandingPage/>
        </div>
    </div>
  );
}
