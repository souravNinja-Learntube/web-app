import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faStar } from "@fortawesome/free-solid-svg-icons"
import Aos from "aos"
import { IKImage } from "imagekitio-react"
import "aos/dist/aos.css"
import { useEffect, useState } from "react"
import {
  FeaturedInImg2,
  HiringPartnersImg,
  InDemandLinksImg,
  LearnersImg,
  RewardImg,
} from "../LandingPage/imageLinks"
import Slider from "react-slick"
import { useDispatch, useSelector } from "react-redux"
import { useLocation, useNavigate } from "react-router-dom"
import GoogleLogin from "react-google-login"
import {
  XANO_GOOGLE_CLIENT_ID,
  XANO_FACEBOOK_APP_ID,
} from "../../config/api_config"
import Spinner from "../../components/Spinner"
import 'react-lazy-load-image-component/src/effects/blur.css'
import { PhoneNumberUtil } from "google-libphonenumber"
import {
  getXanoAuthToken,
  getXanoAuthFacebookToken,
  xanoUserSignup,
  setOnboardingPhase,
} from "../../redux/actions/authentication"
import { Mixpanel } from "../../config/Mixpanel"
import ReactPixel from "react-facebook-pixel"
import Constants from "../../common/constants"
import FooterLandingPage from "../LandingPage/FooterLandingPage"
import CountryCode from "../LandingPage/CountryCode"
import "../LandingPage/style.css"
import { toast } from "react-toastify"
import { countryPhoneCodes } from "../LandingPage/countryPhoneCode"
import FacebookLogin from "react-facebook-login/dist/facebook-login-render-props"
import LoginWithEmailModal from "../LandingPage/LoginWithEmailModal"
import OurLearnersWorkAt from "../../components/Carousel"
import './index.css'
import { fetchIsUserFromBetaProduct } from "../../redux/actions/personaliseCourse"
import { setActivationPhase } from "../../redux/actions/contentPayer"
import { SET_IS_ACTIVATION } from "../../redux/actions/types"

const NewLandingPage = () => {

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
    const [isPhoneError , setPhoneError] = useState(false);
    const [isEmailError , setEmailError] = useState(false);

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
                        navigate('/verification');
                    }
                }})
            )
        
            dispatch(fetchIsUserFromBetaProduct((res)=>{
                console.log('monday' , res)
                if(res?.data?.is_ninjacurate_user ||
                res?.data?.ninjacurate_is_paid){
    
                    dispatch(setOnboardingPhase((res1)=>{} , (err1)=>{}));
                    dispatch(
                        setActivationPhase((successObj) =>
                          dispatch({ type: SET_IS_ACTIVATION, payload: false })
                        )
                      );
                }
    
            },(err)=>{}))
        
        }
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
                        { replace: true })
                    setIsGoogleLoading(false)
                } else {
                    if(successObj?.show_toast){
                        toast.error(successObj?.message);
                        setIsLoading(false);
                        setIsGoogleLoading(false)
                    }
                    else{
                        navigate('/verification');
                    }
                }
                })
            )
            dispatch(fetchIsUserFromBetaProduct((res)=>{
                console.log('monday' , res)
                if(res?.data?.is_ninjacurate_user ||
                res?.data?.ninjacurate_is_paid){
    
                    dispatch(setOnboardingPhase((res1)=>{} , (err1)=>{}));
                    dispatch(
                        setActivationPhase((successObj) =>
                          dispatch({ type: SET_IS_ACTIVATION, payload: false })
                        )
                      );
                }
    
            },(err)=>{}))
        }
        }

    const featuredInsettings = {
        dots: false,
        slidesToShow: 8,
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
            slidesToShow: 2.5,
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

    const onChange = (e) => {setPhoneError(false); setEmailError(false); setFromData({ ...formData, [e.target.name]: e.target.value })};

    const onSubmit = async () => {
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
            await dispatch(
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
                            if(successObj?.message === "Phone already in use"){
                                setPhoneError(true);
                            }
                            else if(successObj?.message === "Email already in use"){
                                setEmailError(true);
                            }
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

                
            dispatch(fetchIsUserFromBetaProduct((res)=>{
                console.log('monday' , res)
                if(res?.data?.is_ninjacurate_user ||
                res?.data?.ninjacurate_is_paid){
    
                    dispatch(setOnboardingPhase((res1)=>{} , (err1)=>{}));
                    dispatch(
                        setActivationPhase((successObj) =>
                          dispatch({ type: SET_IS_ACTIVATION, payload: false })
                        )
                      );
                }
    
            },(err)=>{}))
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
    }

    return (
        <div className="text-white overflow-x-clip flex flex-col radial-gradient-background" >
            {isGoogleLoading && <Spinner/>}
            <div className="mx-auto flex items-center bg-white py-2 px-2 xl:py-2 xl:pl-2.5 xl:pr-3 rounded-lg mt-6">
                <div className='w-fit bg-white/10 flex items-center  rounded-md gap-2'>
                    <img src="https://assets.learntube.ai/files/post-payment-updates/image%2011.svg?updatedAt=1728356261811" loading="eager" alt="" width={31} height={31} className='xl:w-[35px] xl:h-[35px] w-full h-full'/>
                    <p className='font-medium text-md text-black'>LearnTube.ai</p>
                </div>
            </div>
            {isLoginWithEmail && (<LoginWithEmailModal isModalEnabled={isLoginWithEmail} setIsModalEnabled={setIsLoginWithEmail}/>)}
            {/* <button className="mb-4 md:absolute hidden md:block right-7 top-5 cursor-pointer rounded-lg py-2 px-3  text-xs font-medium md:mt-3 md:px-3 md:py-1 md:text-lg" onClick={(event) => setIsLoginWithEmail(!isLoginWithEmail)}>
                Login with Email
            </button> */}
            <div className={`flex flex-col md:items-baseline md:flex-row md:pb-12 ${!isformSubmit ? "" : "justify-center"} w-full px-4 md:mx-8 md:mt-12 md:px-24`}>
                {!isformSubmit && (<div className="w-full text-left mt-5 md:flex-1 md:ml-[5%]" data-aos="fade-right" data-aos-delay="500">
                    <h1 className="px-1 text-center text-[32px] font-semibold leading-10 md:mt-[10%] md:w-4/5 md:text-left md:text-[44px] md:leading-[130%]">
                        <span className="text-[#00C1FF]">Get Certified </span>& Accelerate Your Career By Learning <span className="text-[#00C1FF]">2000+ Skills For Free</span>
                    </h1>
                    <div className="mt-6 md:mt-12 flex flex-col gap-4 md:gap-6" data-aos="fade-right" data-aos-delay="650">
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
                            <p className="ml-4 md:text-xl font-semibold">2000+ In-Demand Skills</p>
                        </div>
                        <div className="flex flex-col items-center justify-start md:flex-row">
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
                            <p className="ml-4 md:text-xl font-semibold">19,00,000+ Learners</p>
                        </div>
                        <div className="flex flex-col items-center justify-start md:flex-row">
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
                        <div className="flex flex-col items-center justify-start md:flex-row">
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
                        <div className="flex flex-col items-center justify-start md:flex-row">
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
                            <p className="ml-4 md:text-xl font-semibold">Upto 3x Higher Salaries</p>
                        </div>
                    </div>
                    <div className="block md:hidden">
                        <GoogleLogin
                            clientId={XANO_GOOGLE_CLIENT_ID}
                            render={(renderProps) => {
                                return (
                                    <button onClick={renderProps.onClick} disabled={renderProps.disabled} className="mt-6 w-full rounded-md relative bg-[#1CA571] px-2 py-3 text-sm font-semibold text-white md:text-lg"
                                    >
                                        <div className="w-7 h-7 absolute top-2 left-2.5 bg-white rounded-full">
                                            <img src="https://assets.learntube.ai/files/Onboarding_Revamp/image%20479.png?updatedAt=1694429827511" width={28} height={28} alt="google icon" />
                                        </div>
                                        <p className="mx-auto text-center font-semibold text-white">Start Learning For Free</p>
                                    </button>)}}
                            onSuccess={authResponse}
                            onFailure={authResponse}
                            cookiePolicy={"single_host_origin"}
                        />
                    </div>
                </div>)}
                <div className="mt-10 rounded-xl flex w-full bg-[#2D4F71] mx-auto items-center justify-center self-start text-black md:my-0 md:w-[40%]" data-aos="fade-left" data-aos-delay="800">
                    {!isformSubmit && (<div className="flex w-full flex-col items-center justify-around rounded-lg p-5 md:w-full">
                        <div className="w-full h-full">
                            <img src="/img/certificate.png" loading="lazy" width={320} height={220} alt="demo certificate" className="w-full h-auto"/>
                        </div>
                        <h2 className="my-3 text-center text-xl font-semibold text-white">This Certificate Could Be <span className="text-[#00C1FF]">Yours!</span></h2>
                        {isLoading ? <Spinner/> :
                        <GoogleLogin
                            clientId={XANO_GOOGLE_CLIENT_ID}
                            render={(renderProps) => {
                            return (
                                <button
                                onClick={renderProps.onClick}
                                className="w-full h-11 rounded-md relative bg-[#3B82F6] py-3 text-sm font-semibold text-white md:text-base"
                                >
                                <div className="w-7 h-7 absolute inset-y-0 my-auto left-2.5 bg-white rounded-full">
                                        <img src="https://assets.learntube.ai/files/Onboarding_Revamp/image%20479.png?updatedAt=1694429827511" width={28} height={28} alt="google icon" />
                                    </div>
                                    <p className="mx-auto text-center font-semibold text-white">Sign In with Google</p>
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
                                <button onClick={renderProps.onClick} disabled={renderProps.isDisabled} className="mt-2 h-11 w-full rounded-md bg-[#1D4ED8] py-3 relative text-sm font-semibold text-white md:text-base"
                                >
                                    {!renderProps.isDisabled ? (
                                        <div className="flex flex-row gap-2 ">
                                            <div className="w-7 h-7 absolute inset-y-0 my-auto left-2.5 bg-white rounded-full">
                                                <img src="https://assets.learntube.ai/files/Onboarding_Revamp/Facebook%20logo%202019.png?updatedAt=1694432278188" width={28} height={28} alt="facebook icon" />
                                            </div>
                                            <p className="mx-auto text-center font-semibold text-white md:text-base">Sign In with Facebook</p>
                                        </div>
                                    ) : (
                                        <Spinner className={"flex h-4 w-4 scale-125 items-center justify-evenly"}
                                        ></Spinner>
                                    )}
                                </button>)
                            }}
                        /> */}
                        <p className="mt-3 text-white/80 font-semibold">or</p>
                        <div className="w-full text-white">
                            <div className="mb-2">
                                <label htmlFor="name" className="ml-1 font-semibold">Full Name</label>
                                <input
                                    id="name"
                                    name="name"
                                    onChange={onChange}
                                    type="text"
                                    placeholder="Full Name"
                                    required
                                    className="h-11 w-full bg-[#223548] mt-1.5 appearance-none rounded-lg border px-3 py-2 text-white/50 placeholder:text-sm placeholder:text-white/50 placeholder:font-semibold focus:z-10 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                                />
                            </div>
                            <div className="mt-3">
                                <label htmlFor="phone-number" className="ml-1 font-semibold whitespace-nowrap">WhatsApp Number{isPhoneError && <span className="text-[#E06064] ml-1 font-normal italic text-[14px] ">Already in use, try to login</span>}</label>
                                <div className="flex gap-2">
                                    <div className="w-[30%]">
                                        <CountryCode
                                            selected={selectedCountry}
                                            setSelected={setSelectedCountry}
                                            disable={false}
                                        />
                                    </div>
                                    <div className="mt-1 flex-1">
                                        <input
                                            id="phone-number"
                                            name="phone"
                                            type="tel"
                                            onChange={onChange}
                                            placeholder="Phone Number"
                                            pattern="[0-9.]+"
                                            required
                                            className={`h-11 w-full bg-[#223548] appearance-none rounded-md border px-3 py-2  
                                            ${isPhoneError ? 'text-[#E06064] border-1 border-[#E06064]': 'text-white/50'} placeholder:text-sm placeholder:text-white/50 placeholder:font-semibold focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm`}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="mt-3 ">
                                <label htmlFor="email-address" className="ml-1 font-semibold">Email{isEmailError && <span className="text-[#E06064] ml-1 font-normal italic text-[14px] ">Already in use, try to login</span>}</label>
                                <input
                                    id="email-address"
                                    name="email"
                                    type="email"
                                    onChange={onChange}
                                    placeholder="Email"
                                    required
                                    className={`h-11 w-full bg-[#223548] mt-1 appearance-none rounded-md border px-3 py-2 ${isEmailError ? 'text-[#E06064] border-1 border-[#E06064]': 'text-white/50'} placeholder:text-sm placeholder:text-white/50 placeholder:font-semibold focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm`}
                                />
                            </div>
                            <div className="mt-3">
                                <label htmlFor="password" className="ml-1 font-semibold">Password</label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    onChange={onChange}
                                    placeholder="Password"
                                    required
                                    className="h-11 w-full bg-[#223548] mt-1 appearance-none rounded-md border px-3 py-2 text-white/50 placeholder:text-sm placeholder:text-white/50 placeholder:font-semibold focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                                />
                            </div>
                            <div>
                                <button
                                    className="mt-5 w-full rounded-md bg-[#1CA571] py-3.5 text-sm font-semibold text-white md:text-lg"
                                    disabled={isLoading}
                                    onClick={onSubmit}
                                >
                                    <p className="font-semibold mx-auto md:text-base">{isLoading ? "Registering..." : "Start Learning For Free"}</p>
                                </button>
                            </div>
                            <div className={`text-center w-full mt-4 font-semibold ${ isPhoneError || isEmailError ? 'text-[#1CA571]' : 'text-white'} text-[14px] md:text-[16px]`}>
                                or <span className="underline cursor-pointer"  onClick={(event) => setIsLoginWithEmail(!isLoginWithEmail)}>Login with Email</span>
                            </div>
                        </div>
                    </div>)}
                </div>
            </div>
             
            <div className="h-10 w-full md:hidden"><br /></div>
            {!isformSubmit && (<>
                <div className="flex w-full flex-col items-center justify-center py-16 bg-[#2D4F71] text-[#4D4D4D] md:mt-3">
                    <h1 className=" w-full text-white  text-center text-[32px] leading-[40px] font-semibold px-4  md:w-[40%] md:text-4xl" data-aos="fade-up">LearnTube is a Freemium Learning Platform That Provides</h1>
                    <div className="grid grid-cols-1 gap-y-10 mt-20 gap-x-8 px-4 md:px-8  md:grid-cols-3 md:gap-y-20">
                        {featureList.map((item, idx) => (<div className={`relative flex flex-col items-center justify-center rounded-lg bg-[#D4E9FF] p-8 pt-12 text-center`} data-aos="fade-up" data-aos-delay={idx * 100}>
                            <div className="absolute -top-8 flex items-center justify-center rounded-full bg-[#3296FF] p-4 md:-top-14">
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
                            <h4 className="mb-4 text-xl text-[#214B74] font-semibold md:text-xl">{item.heading}</h4>
                            <p className="font-medium text-black md:text-base">{item.content}</p>
                        </div>))}
                    </div>
                </div>
                <div className="w-full p-2 flex flex-col">
                    <h1 className="my-2 text-center pt-4 w-full md:w-3/4 md:mx-auto text-[32px] font-semibold md:text-4xl " data-aos="fade-right">Our Learners Work At </h1>
                    <div className="mx-auto p-1.5 w-full mt-2 md:w-3/4 flex flex-col justify-center items-center">
                        <OurLearnersWorkAt/>
                    </div>
                </div>
            </>)}
            <div className="mt-5 flex w-full flex-col items-center justify-center bg-[#2D4F71]">
                <h1 className="my-8 leading-10 w-full text-[32px] text-center font-semibold md:w-2/3 md:text-4xl" data-aos="fade-left">We Have Been Featured In</h1>
                <div className="w-full" data-aos="fade-right">
                    <Slider {...featuredInsettings}>
                        {FeaturedInImg2.map((item) => (<div className="w-full">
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
                        </div>))}
                    </Slider>
                </div>
            </div>
            <div className="flex w-full flex-col items-center justify-center pb-12">
                <h2 className="mt-8 mb-2 w-full text-center text-[32px] font-semibold leading-8 md:my-8 md:w-2/3 md:text-4xl" data-aos="fade-down">What Are You Waiting For?</h2>
                <GoogleLogin
                    clientId={XANO_GOOGLE_CLIENT_ID}
                    render={(renderProps) => {
                    return (
                        <button
                            onClick={renderProps.onClick}
                            disabled={renderProps.disabled}
                            className="mt-2 w-[93%] rounded-md relative bg-[#1CA571] py-3 text-sm font-semibold text-white md:w-[35%] md:text-lg"
                        >
                            {!renderProps.disabled ? (
                            <>
                                <div className="w-7 h-7 absolute inset-y-0 my-auto left-2.5 bg-white rounded-full">
                                    <img src="https://assets.learntube.ai/files/Onboarding_Revamp/image%20479.png?updatedAt=1694429827511" width={28} height={28} alt="google icon" />
                                </div>
                                <p className="text-center font-semibold text-white md:text-xl">Start Learning For Free</p>
                            </>
                            ) : (
                            <Spinner
                                className={
                                "flex h-4 w-4 scale-125 items-center justify-evenly"
                                }
                            ></Spinner>
                            )}
                        </button>)}}
                    onSuccess={authResponse}
                    onFailure={authResponse}
                    cookiePolicy={"single_host_origin"}
                />
            </div>
            <div className="w-full">
                <FooterLandingPage />
            </div>    
        </div>)
        
}

export default NewLandingPage
