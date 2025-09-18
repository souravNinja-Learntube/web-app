import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import Aos from "aos";
import { IKImage } from "imagekitio-react";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import {
  FeaturedInImg,
  HiringPartnersImg,
  InDemandLinksImg,
  LearnersImg,
  RewardImg,
} from "./imageLinks";
import Slider from "react-slick";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import GoogleLogin from "react-google-login";
import {
  XANO_GOOGLE_CLIENT_ID,
  XANO_FACEBOOK_APP_ID,
} from "../../config/api_config";
import Spinner from "../../components/Spinner";
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import { PhoneNumberUtil } from "google-libphonenumber";
import {
  getXanoAuthToken,
  getXanoAuthFacebookToken,
  xanoUserSignup,
  setOnboardingPhase,
} from "../../redux/actions/authentication";
import { Mixpanel } from "../../config/Mixpanel";
import ReactPixel from "react-facebook-pixel";
import Constants from "../../common/constants";
import FooterLandingPage from "./FooterLandingPage";
import CountryCode from "./CountryCode";
import "./style.css";
import { toast } from "react-toastify";
import { countryPhoneCodes } from "./countryPhoneCode";
import FacebookLogin from "react-facebook-login/dist/facebook-login-render-props";
import LoginWithEmailModal from "./LoginWithEmailModal";
import OurLearnersWorkAt from "../../components/Carousel";
import { fetchIsUserFromBetaProduct } from "../../redux/actions/personaliseCourse";


export default function LandingPage() {
    const phoneUtil = PhoneNumberUtil.getInstance();
    const token = useSelector((store) => store?.authentication?.user_token);
    const [formData, setFromData] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        otp: "",
    });
    const [isGoogleLoading, setIsGoogleLoading] = useState(false)
    const [isformSubmit, setIsFormSubmit] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState(
        countryPhoneCodes.find((el) => el?.name === "India")
    );
    const [isLoading, setIsLoading] = useState(false);
    const [isLoginWithEmail, setIsLoginWithEmail] = useState(false);
    

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const location = useLocation();

    useEffect(() => {
        localStorage.setItem("savedLandingPageURL", window.location.href);
        ReactPixel.pageView();

    }, []);

    useEffect(() => {
        Aos.init();
        Aos.refresh();
    }, []);

    useEffect(() => {
        if (!token) Mixpanel.track(Constants.Mixpanel.LANDING_PAGE_VISIT);
        if (token) {
        navigate("/courses");
        }
    }, []);

 

    async function authResponse(response) {
        setIsGoogleLoading(true)
        if (response.error || (response.status && response.status === "unknown")) {
        setIsGoogleLoading(false)
        console.log("Auth Failed: ", response.error);
        } else {
        const tokenID = response?.tokenObj?.access_token;
       
        await dispatch(
            getXanoAuthToken(tokenID, (successObj) => {
            Mixpanel.identify(successObj?.email);
            Mixpanel.track(Constants.Mixpanel.LOG_IN, {
                distinct_id: successObj?.email,
            });
            Mixpanel.people.set({
                $first_name: successObj?.first_name,
                $last_name: successObj?.last_name,
            });
            if (successObj?.number_verification) {
                navigate(
                location?.state?.from?.pathname
                    ? location?.state?.from?.pathname
                    : "/courses",
                { replace: true }
                );
                setIsGoogleLoading(false)
            } else {
                if(successObj?.show_toast){
                toast.error(successObj?.message);
                setIsLoading(false);
                setIsGoogleLoading(false)
                }
                else{
                const userId = successObj?.id;
                navigate('/verification');
                }
            }
            })
        )}
    }

    async function authFacebookResponse(response) {
        setIsGoogleLoading(true)
        console.log('facebook' , response)
        if (response.error || (response.status && response.status === "unknown")) {
        setIsGoogleLoading(false)
        console.log("Auth Failed: ", response.error);
        } else {
        console.log(response);
        const tokenID = response?.accessToken;
        await dispatch(
            getXanoAuthFacebookToken(tokenID, (successObj) => {
            console.log(successObj);
            Mixpanel.identify(successObj?.email);
            Mixpanel.track(Constants.Mixpanel.LOG_IN, {
                distinct_id: successObj?.email,
            });
            Mixpanel.people.set({
                $first_name: successObj?.first_name,
                $last_name: successObj?.last_name,
            });
            if (successObj.number_verification) {
                navigate(
                location?.state?.from?.pathname
                    ? location?.state?.from?.pathname
                    : "/courses",
                { replace: true }
                )
                setIsGoogleLoading(false)
            } else {
                if(successObj?.show_toast){
                toast.error(successObj?.message);
                setIsLoading(false);
                setIsGoogleLoading(false)
                }
                else{
                const userId = successObj?.id;
                navigate('/verification');
                }
            }
            })
        )}
    }

    const featuredInsettings = {
        dots: false,
        slidesToShow: 5,
        rows: 1,
        speed: 2000,
        autoplay: true,
        autoplaySpeed: 2000,
        easing: "linear",
        cssEase: "linear",
        infinite: true,
        arrows: false,
        responsive: [
        {
            breakpoint: 768,
            settings: {
            slidesToShow: 4,
            },
        },
        {
            breakpoint: 480,
            settings: {
            slidesToShow: 3,
            infinite: true,
            dots: false,
            arrows: false,
            swipeToSlide: true,
            },
        },
        ],
    };

    const featureList = [
        {
            heading: "Top 1% Content",
            content: "Curated from across the world. No more time wasted looking for the best learning material.",
            img: "https://assets.learntube.ai/files/Optimized_LandingPagev3/features/mission.webp?updatedAt=1689939518455",
        },
        {
            heading: "Certified Learning",
            content: "Assessments & Certification for 2170+ micro-skills across 210+ in-demand skill domains.",
            img: "https://assets.learntube.ai/files/Optimized_LandingPagev3/features/variety.webp?updatedAt=1689939518587",
        },
        {
            heading: "Get Paid to Learn",
            content: "Earn coins for learning & redeem them for cash rewards & even iPhones",
            img: "https://assets.learntube.ai/files/Optimized_LandingPagev3/features/free_delivery.webp?updatedAt=1689939518456",
        },
        {
            heading: "Placement Support",
            content: "Interview preparation, portfolio & CV guidance and access to our network of 900+ employers.",
            img: "https://assets.learntube.ai/files/Optimized_LandingPagev3/features/certified.webp?updatedAt=1689939518435",
        },
        {
            heading: "Industry Expert Led Workshops",
            content: "From Brands like Google and Facebook! Ask a doubt & get guaranteed responses.",
            img: "https://assets.learntube.ai/files/Optimized_LandingPagev3/features/expert.webp?updatedAt=1689939518546",
        },
        {
            heading: "Learn From Whatsapp",
            content: "Sign up and Learn On The Go And Get Certified Right Inside Your Whatsapp!",
            img: "https://assets.learntube.ai/files/Optimized_LandingPagev3/features/easy.webp?updatedAt=1689939518540",
        },
    ]

    const onChange = (e) => setFromData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = () => {
        setIsLoading(true);
        if (
        formData.name !== "" &&
        formData.phone !== "" &&
        formData.email !== "" &&
        formData.password !== ""
        ) {
        const regex = /^\d+$/;
        if(regex.test(formData.phone)){
            if(!phoneUtil.isValidNumberForRegion(
            phoneUtil.parse(selectedCountry.dial_code + formData.phone, selectedCountry?.code),
            selectedCountry?.code)){
                setIsLoading(false);
                console.log('gg');
                return toast.error("Enter a Valid phone number!!");
            }
            else {
                dispatch(
                    xanoUserSignup(
                    { ...formData, phone: selectedCountry.dial_code + formData.phone },
                    (successObj) => {
                        if (successObj.number_verification) {
                        navigate(
                            location?.state?.from?.pathname
                            ? location?.state?.from?.pathname
                            : "/courses",
                            { replace: true }
                        );
                        } else {
                        if(successObj?.show_toast){
                            toast.error(successObj?.message);
                            setIsLoading(false);
                        }
                        else{
                            const userId = successObj?.id;
                            //sendUtmData(userId);
                            navigate('/verification');
                        }
                        }
                    },
                    (errObj) => {
                        toast.error(errObj?.message);
                        setIsLoading(false);
                    }
                    )
                );
            } 
        }
        else{
            toast.error('Enter a valid WhatsApp Number');
            setIsLoading(false);
        }
        } else {
            setIsLoading(false);
        if (formData.name === "")
            return toast.error('"Full Name" field is empty!!');
        if (formData.phone === "")
            return toast.error('"WhatsApp Number" field is empty!!');
        if (formData.email === "") return toast.error('"Email" field is empty!!');
        if (formData.password === "")
            return toast.error('"Password" field is empty!!');
        }
    };
  

  return (
    <div className="absolute top-0 z-10 flex h-full w-full flex-col items-center justify-start overflow-x-clip font-montserrat text-white" style={{background: 'radial-gradient(50% 50% at 50% 50%, #26496A 0%, #182C3F 100%)'}}>
        {isGoogleLoading && <Spinner/>}
        <div className={`flex w-full justify-between md:justify-between items-center gap-4 px-7 md:px-16`}>
            <div className="mt-4 rounded-lg bg-white px-1" >
                <div className="flex flex-row justify-center p-1 cursor-pointer" onClick={()=>navigate('/courses')}>
                    <img className="m-2 h-10 w-10 md:h-10 md:w-10" src={"/img/learntubelogo.png"} alt="LearnTube"/>
                    <div className={`flex flex-col self-center font-sans text-black`}>
                        <span className="text-lg font-bold md:text-lg">LearnTube</span>
                        <span className="text-xs font-semibold">by CareerNinja</span>
                    </div>
                </div>
            </div>
            <button className="mb-4 mt-7 cursor-pointer rounded-lg bg-[#1C233D] py-2 px-3  text-xs font-medium md:mt-3 md:px-3 md:py-1 md:text-lg" onClick={(event) => setIsLoginWithEmail(!isLoginWithEmail)}>
                Login with Email
            </button>
        </div>
        {isLoginWithEmail && (<LoginWithEmailModal isModalEnabled={isLoginWithEmail} setIsModalEnabled={setIsLoginWithEmail}/>)}
  
        <div className={`flex flex-col md:flex-row md:pb-24 ${!isformSubmit ? "" : "justify-center"} mt-10 w-full px-4 md:mx-12 md:mt-20 md:px-24`} style={{background: 'radial-gradient(50% 50% at 50% 50%, #26496A 0%, #182C3F 100%)'}}>
        {!isformSubmit && (
            <div className="w-full text-left md:ml-20 md:w-2/3" data-aos="fade-right" data-aos-delay="500">
                <h2 className="px-1 text-center text-3xl font-bold md:mt-14 md:w-4/5 md:text-left md:text-[40px] md:leading-[3rem]">
                    <span className="text-[#54d15a]">Get Certified</span> While Learning{" "}<span className="text-[#54d15a]">200+ Skills For Free</span> on YouTube.
                </h2>
            <div className="mt-20" data-aos="fade-right" data-aos-delay="650">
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
                    <p className="text-md ml-4 md:text-lg">210+ In-Demand Skills</p>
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
                <p className="text-md ml-4 md:text-lg">5,00,000+ Learners</p>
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
                <p className="text-md ml-4 md:text-lg">900+ Hiring Partners</p>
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
                <p className="text-md ml-4 md:text-lg">4.8/5 Average Course Rating</p>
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
                <p className="text-md ml-4 md:text-lg">Earn ₹ 1 Lakh Worth Rewards</p>
            </div>
        </div>
            <div className="block md:hidden">
                <GoogleLogin
                    clientId={XANO_GOOGLE_CLIENT_ID}
                    render={(renderProps) => {
                        return (
                        <button onClick={renderProps.onClick} disabled={renderProps.disabled} className="mt-6 w-full rounded-md bg-[#54d15a] px-2 py-2 text-sm font-semibold text-white md:text-lg"
                        >
                            <div className="flex flex-row gap-2 ">
                                <object
                                    type="image/svg+xml"
                                    data="/stocksvgs/googleicon.svg"
                                    className="p-1/2 h-6 w-6 self-start bg-white md:h-6 md:w-6"
                                ></object>
                                <span className="mx-auto text-center text-white">Start Learning For Free</span>
                            </div>
                        </button>)}}
                    onSuccess={authResponse}
                    onFailure={authResponse}
                    cookiePolicy={"single_host_origin"}
                />
            </div>
        </div>)}
        <div className="my-8 flex w-full items-center justify-center self-start text-black md:my-0 md:w-1/2" data-aos="fade-left" data-aos-delay="800">
            {!isformSubmit && (
                <div className="flex w-full flex-col items-center justify-around rounded-lg bg-white p-7 md:-mt-20 md:w-full">
                    <LazyLoadImage
                        src={'/img/certificate.png'}
                        alt=""
                        effect="blur"
                        className="w-full"
                        style={{ display: 'block', objectPosition: 'center', objectFit: 'cover' }}
                        placeholderSrc={'/img/certificate-small.webp'}
                    />
                    <h2 className="my-3 text-center text-lg font-bold text-[#4D4D4D]">This Certificate Could Be{" "}<span className="text-green-500">Yours!</span>
                    </h2>
                    {isLoading ? <Spinner/> :
                    <GoogleLogin
                        clientId={XANO_GOOGLE_CLIENT_ID}
                        render={(renderProps) => {
                        return (
                            <button
                            onClick={renderProps.onClick}
                            className="w-full rounded-md bg-blue-500 px-4 py-2 text-sm font-semibold text-white md:text-lg"
                            >
                                <div className="flex flex-row gap-2">
                                <object
                                    type="image/svg+xml"
                                    data="/stocksvgs/googleicon.svg"
                                    className="p-1/2 h-6 w-6 self-start bg-white"
                                ></object>
                                <span className="text-md mx-auto md:text-base">
                                    Sign In with Google
                                </span>
                                </div>
                            
                            </button>
                        );
                        }}
                        onSuccess={authResponse}
                        onFailure={authResponse}
                        cookiePolicy={"single_host_origin"}
                    />}
                {/* <FacebookLogin
                    appId={XANO_FACEBOOK_APP_ID}
                    fields="name,email,picture"
                    autoLoad={false}
                    disableMobileRedirect={true}
                    callback={authFacebookResponse}
                    render={(renderProps) => {
                    return (
                        <button onClick={renderProps.onClick} disabled={renderProps.isDisabled} className="mt-2 w-full rounded-md bg-blue-700 px-4 py-2 text-sm font-semibold text-white md:text-lg"
                        >
                            {!renderProps.isDisabled ? (
                                <div className="flex flex-row gap-2 ">
                                <object
                                    type="image/svg+xml"
                                    data="/stocksvgs/facebookicon.svg"
                                    className="p-1/2 h-6 w-6 self-start bg-blue-700 bg-white"
                                ></object>
                                <span className="text-md mx-auto md:text-lg">
                                    Sign In with Facebook
                                </span>
                                </div>
                            ) : (
                                <Spinner className={"flex h-4 w-4 scale-125 items-center justify-evenly"}
                                ></Spinner>
                            )}
                        </button>)
                    }}
                /> */}
                <span className="mt-3 text-sm">OR</span>
                <div className="w-full text-gray-500">
                    <div className="mb-2">
                        <label htmlFor="name" className="ml-1 text-sm">Full Name*</label>
                        <input
                            id="name"
                            name="name"
                            onChange={onChange}
                            type="text"
                            required
                            className="w-full appearance-none rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                        />
                    </div>
                <div className="mb-2 flex items-center gap-2">
                    <div>
                        <CountryCode
                        selected={selectedCountry}
                        setSelected={setSelectedCountry}
                        disable={true}
                        />
                    </div>
                    <div>
                        <label htmlFor="phone-number" className="ml-1 text-sm">WhatsApp Number*</label>
                        <input
                            id="phone-number"
                            name="phone"
                            type="tel"
                            onChange={onChange}
                            pattern="[0-9.]+"
                            required
                            className="w-full appearance-none rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                        />
                    </div>
                </div>
                <div className="mb-2">
                    <label htmlFor="email-address" className="ml-1 text-sm">Email*</label>
                    <input
                        id="email-address"
                        name="email"
                        type="email"
                        onChange={onChange}
                        required
                        className="w-full appearance-none rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                    />
                </div>
                <div className="mb-2">
                    <label htmlFor="password" className="ml-1 text-sm">Password*</label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        onChange={onChange}
                        required
                        className="w-full appearance-none rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                    />
                </div>
                <div>
                    <button
                        className="mt-2 w-full rounded-md bg-green-500 px-4 py-2 text-sm font-semibold text-white md:text-lg"
                        disabled={isLoading}
                        onClick={onSubmit}
                    >
                        <span className="text-md mx-auto md:text-lg">{isLoading ? "Registering..." : "Start Learning For Free"}</span>
                    </button>
                </div>
            </div>
        </div>)}
        </div>
    </div>
    <div className="z-10 h-10 w-full md:h-40"><br /></div>
        {!isformSubmit && (
        <>
            <div className="flex w-full flex-col items-center justify-center bg-white text-[#4D4D4D] md:mt-3">
                <h2 className="my-8 w-full text-center text-2xl font-extrabold md:my-16 md:w-2/3 md:text-4xl" data-aos="fade-up">
                    LearnTube is a Freemium Learning Platform That Provides
                </h2>
                <div className="grid grid-cols-1 gap-y-10 gap-x-8 px-8 py-8 md:grid-cols-3 md:gap-y-20">
                    {featureList.map((item, idx) => (<div className={`relative flex flex-col items-center justify-center rounded-lg bg-[#E8F0FD] p-8 pt-12 text-center`} data-aos="fade-up" data-aos-delay={idx * 100}>
                        <div className="absolute -top-8 flex items-center justify-center rounded-full bg-[#1C233D] p-4 md:-top-14">
                            <img
                                urlEndpoint="https://assets.learntube.ai/files/"
                                src={item.img}
                                className="h-10 w-10 md:h-16 md:w-16"
                                transformation={[
                                    {
                                        height: "60",
                                        width: "60",
                                    },
                                ]}
                            />
                        </div>
                        <h4 className="mb-4 text-lg font-bold md:text-2xl">{item.heading}</h4>
                        <p className="text-xs md:text-lg">{item.content}</p>
                    </div>))}
                </div>
            </div>
        <div className="w-full bg-neutral-100 text-[#4D4D4D] p-2 flex flex-col">
            <h2 className="my-2 ml-7 pt-4 w-full md:w-3/4 md:mx-auto text-lg font-bold md:text-2xl text-black "
            data-aos="fade-right">Our Learners Work At </h2>
            <div className="mx-auto p-1.5 w-[85%] md:w-3/4 flex flex-col justify-center items-center">
                <OurLearnersWorkAt/>
            </div>
        </div>
        <div className="mt-10 flex w-full flex-col items-center justify-center bg-white text-[#4D4D4D]">
            <h2 className="my-8 w-full text-lg font-extrabold md:my-16 md:w-2/3 md:text-2xl" data-aos="fade-left">We Have Been Featured In</h2>
            <div className="w-full" data-aos="fade-right">
                <Slider {...featuredInsettings}>
                    {FeaturedInImg.map((item) => (
                    <div className="w-full">
                        <img
                        urlEndpoint="https://assets.learntube.ai/files/"
                        src={item}
                        transformation={[
                            {
                            height: "150",
                            width: "150",
                            cropMode: "pad_resize",
                            },
                        ]}
                        />
                    </div>
                    ))}
                </Slider>
            </div>
        </div>
        <div className="flex w-full flex-col items-center justify-center bg-neutral-100 pb-12 text-[#4D4D4D]">
            <h2 className="mt-8 mb-2 w-full text-center text-2xl font-extrabold md:my-16 md:w-2/3 md:text-4xl" data-aos="fade-down">What Are You Waiting For?</h2>
            <GoogleLogin
                clientId={XANO_GOOGLE_CLIENT_ID}
                render={(renderProps) => {
                    return (
                    <button
                        onClick={renderProps.onClick}
                        disabled={renderProps.disabled}
                        className="mt-2 w-3/4 rounded-md bg-[#54d15a] px-4 py-2 text-sm font-semibold text-white md:w-1/4 md:text-lg"
                    >
                        {!renderProps.disabled ? (
                        <div className="flex flex-row gap-2">
                            <object
                            type="image/svg+xml"
                            data="/stocksvgs/googleicon.svg"
                            className="p-1/2 h-6 w-6 self-start bg-white md:h-6 md:w-6"
                            ></object>
                            <span className="text-md mx-auto md:text-lg">
                            Start Learning For Free
                            </span>
                        </div>
                        ) : (
                        <Spinner
                            className={
                            "flex h-4 w-4 scale-125 items-center justify-evenly"
                            }
                        ></Spinner>
                        )}
                    </button>)
                }}
                onSuccess={authResponse}
                onFailure={authResponse}
                cookiePolicy={"single_host_origin"}
            />
        </div>
            <div className="w-full">
                <FooterLandingPage />
            </div>
    </>)}
</div>)}
