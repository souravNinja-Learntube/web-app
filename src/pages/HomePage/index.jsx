import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
// import CoursesTabs from "./CoursesTabs";

import { useSelector, useDispatch } from "react-redux";
// import GetStartedCourses from "./GetStartedCourses";

import { getLastPlayedLesson, getUserCoinsTally } from "../../redux/actions/userActivity";
// import FeaturedSkillsSection from "./FeaturedSkillsSection";

import { useEffect, useRef, useState, lazy , Suspense } from "react";
import { Mixpanel } from "../../config/Mixpanel";
import Constants from "../../common/constants";
// import TopPickForYouSection from "./TopPickForYouSection";

import ContinueLearningSection from "./ContinueLearningSection";
// import BecauseYouEnrolledSection from "./BecauseYouEnrolledSection";
// import BecauseYouSearched from "./BecauseYouSearched";
// import BasedOnYourSearch from "./BasedOnYourSearch";


// import RequestCourseSection from "./RequestNewCourseSection";

import ContinueWhereLeftSection from "./ContinueWhereLeftSection";
// import MostViewedSkills from "./MostViewedSkills";

import ReactPixel from "react-facebook-pixel";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import TopBanner from "./TopBanner";
import { Dialog } from "@headlessui/react";
import CN_Mascot from "../../components/Walkthrough/assets/CN_Mascot.png";
import { featuredInsettings, workAtsettings } from "./constants";
import { FeaturedInImg, LearnersWorkAtImg } from "../LandingPage/imageLinks";
import { IKImage } from "imagekitio-react";
import Aos from "aos";
import { getXanoAuthToken, getXanoAuthTokenFromUrl } from "../../redux/actions/authentication";
import { useCookies } from "react-cookie";
import { featureList } from "./constants";
import './index.css'
// import AppHighlights from "./AppHighlights";

// import WhatLearnersLoveAboutUs from "./WhatLearnersLoveAboutUs";

import DynamicChecklist from "../../components/Navbar/NavigationToggle/DynamicChecklist";
import {
  locationWithPermission,
  locationWithoutPermission,
} from "../../redux/actions/location";
import { getUserSearchedRecommendations } from "../../redux/actions/userActivity";
import learntubexdesktop from "./assets/learntubexdesktop.png";
import iphonebannerDesktop from "./assets/iphonebannerDesktop.png";
import iphonebannerMobile from "./assets/iphonebannerMobile.png";
import { setLocation } from "../../redux/actions/location";
import { locationCheck } from "../../utils/locationCheck";
import { getLeads } from "../../redux/actions/userSubscription";
import DynamicMeta from '../../components/DynamicMeta';
import PricingBanner from '../../components/banner'
// import WebinarLists from "./WebinarLists";

import { getWebinarData } from "../../redux/actions/userActivity";
import DiwaliSale from './assets/diwalisale.png';
// import AvailableJobs from "./AvailableJobs";

import { axiosNoAuth } from "../../config/axiosInstances";
import { generateCertificate } from "../../utils/generateCertificate";
import WelcomeUserModal from "../../components/EightDayJourneyComponents/WelcomeUserModal";
// import Leaderboard from "./Leaderboard";

import { useSearchParams } from "react-router-dom";
import { getAllCourses, getDynamicBannerData } from "../../redux/actions/courses";
import Spinner from "../../components/Spinner";
import _ from "lodash";
import ZohoSalesIQ from "../../components/ZohoSalesIQ";
// import OurLearnersWorkAt from "../../components/Carousel";

import PremiumButton from "../../components/PremiumButton";
// import AboutUs from "./AboutUs";

import { toast } from 'react-toastify';
import { getUserEnrolledSkills } from "../../redux/actions/profileDetails";
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import GoogleOneTapLogin from "../../components/GoogleOneTap";
import LazySpinner from "../../components/LazySpinner";
import LearnDrawer from "../../components/MobilePush/LearnDrawer";
import { SET_BLACK_OVERLAY } from "../../redux/actions/types";
const Personalise = lazy(()=> import('./Personalize/Personalise'))
const CoursesTabs = lazy(()=> import('./CoursesTabs'));
const MostViewedSkills = lazy(()=> import("./MostViewedSkills"))
const WebinarLists = lazy(()=> import("./WebinarLists"))
const AvailableJobs = lazy(()=> import("./AvailableJobs"))
const AppHighlights = lazy(()=> import('./AppHighlights'));
const AboutUs = lazy(()=> import('./AboutUs'));
const Leaderboard = lazy(()=> import('./Leaderboard'));
const BecauseYouEnrolledSection = lazy(()=> import('./BecauseYouEnrolledSection'));
const BecauseYouSearched = lazy(()=> import("./BecauseYouSearched"))
const BasedOnYourSearch = lazy(()=> import("./BasedOnYourSearch"))
const GetStartedCourses  = lazy(()=> import('./GetStartedCourses'));
const FeaturedSkillsSection = lazy(()=> import("./FeaturedSkillsSection"))
const TopPickForYouSection = lazy(()=> import("./TopPickForYouSection"))
const OurLearnersWorkAt = lazy(()=> import("../../components/Carousel"))
const WhatLearnersLoveAboutUs = lazy(()=> import("./WhatLearnersLoveAboutUs"))
const RequestCourseSection = lazy(()=> import("./RequestNewCourseSection"))
const Senja=  lazy(()=> import("./Senja"))
const MeetOurFounders = lazy(()=> import('./MeetOurFounders'))
// import Personalise from "./Personalize/Personalise";

const MentorSection = lazy(()=> import("./MentorsSection"))


const HomePage = () => {
    const slider = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        swipeToSlide: true,
        autoplay: true,
        autoplaySpeed: 3000,
        cssEase: "linear",
        arrows: false,
        responsive: [
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
              infinite: true,
              dots: true,
            },
          },
          {
            breakpoint: 480,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
            },
          },
        ],
    };

    const isUserTokenPresent = useSelector((store) =>
    store?.authentication?.user_token ? true : false
    );

    const email = useSelector((store) => store?.profileDetails?.email);
    const user_name = useSelector((store) => store?.profileDetails?.name);
    const user_lastPlayedLesson = useSelector((store) => store?.profileDetails?.["user-lastPlayed"]);
    const user_lastPlayedFromActivity = useSelector(store => store?.userActivity?.['last_played']);
    const betaProductUser = useSelector(store => store?.personaliseCourse?.betaUsers)
    const location = useLocation();
    let url;
    const [redirectModal, setRedirectModal] = useState(false);
    const [timer, setTimer] = useState(0);
    const [cookies, setCookie] = useCookies();
    const dispatch = useDispatch();
    const scrollRef = useRef();
    const featuredScrollRef = useRef();
    const navigate = useNavigate();
    const token = useSelector((store) => store?.authentication?.user_token);
    const userId = useSelector((store) => store?.profileDetails?.user_coins_data?.[0]?.user_id);
    const userLocation = useSelector((store) => store?.location);
    const role_type = useSelector(store => store?.userSubscription?.role_type)
    const [webinarData, setWebinarData] = useState([])
    const [feedData, setFeedData] = useState(<></>);
    const isEpsCalculated = useSelector(store => store?.userActivity?.eps_score?.is_eps_calculated);
    const isSkillLastLesson = useSelector(store => store?.userActivity?.user_continue_learning?.result);
    const [searchParams] = useSearchParams();
    const [dynamicBanner , setDynamicBanner] = useState({});
    const [searchedSkill, setSearchedSkill] = useState(null);
    const [userSearchedSkills, setuserSearchedSkills] = useState(null);
    const user_id = useSelector((store) => store?.profileDetails?.id);
    const webRef = useRef();
    const [dropdownResult , setDropdownResult] = useState([]);
    const userPersonalizeCourses = useSelector(store => store?.personaliseCourse?.userPersonalisedCourses)
    
    
    const [deviceInfo, setDeviceInfo] = useState({is_android : false , browser_name : 'default'});
    const isDesktop  = window.innerWidth > 758 ? true : false;
    const openMobileModal =  useSelector((store)=> store?.appTheme?.blackOverlay);


    useEffect(()=>{
      if(searchParams.get("course")){
        navigate(`/popular-course/${searchParams?.get("course")}`);
      }
    },[])

    useEffect(async () => {
      const { userAgent } = navigator;

      const getBrowserName = (userAgent) => {
        if (userAgent.indexOf("Firefox") > -1) {
          return "Firefox";
        } else if (userAgent.indexOf("Opera") > -1 || userAgent.indexOf("OPR") > -1) {
          return "Opera";
        } else if (userAgent.indexOf("Edge") > -1) {
          return "Edge";
        } else if (userAgent.indexOf("Chrome") > -1) {
          return "Chrome";
        } else if (userAgent.indexOf("Safari") > -1) {
          return "Safari";
        } else {
          return "Unknown";
        }
      };

      

      const getDeviceInfo = () => {
       
        // const isIOS = /iPad|iPhone|iPod/.test(userAgent);
        const isAndroid = /Android/.test(userAgent);
        let browser = "Unknown";
        browser =getBrowserName(userAgent);
        console.log('inside runner')
        setDeviceInfo((prev)=> ({...prev , is_android : isAndroid , browser_name : browser}));
      };
  
      getDeviceInfo();
  
      

  
    }, []);
  
    console.log('inside main' , deviceInfo);
    
    useEffect(() => {
     
      const { userAgent } = navigator;

      const getBrowserName = (userAgent) => {
        if (userAgent.indexOf("Firefox") > -1) {
          return "Firefox";
        } else if (userAgent.indexOf("Opera") > -1 || userAgent.indexOf("OPR") > -1) {
          return "Opera";
        } else if (userAgent.indexOf("Edg") > -1) {
          return "Edge";
        } else {
          return "Unknown";
        }
      };

      const getDeviceInfo = () => {
        const isAndroid = /Android/.test(userAgent);
        const browser = getBrowserName(userAgent);
        console.log('inside runner')
        setDeviceInfo(prev => ({ ...prev, is_android: isAndroid, browser_name: browser }));
      };
    
      getDeviceInfo();
    }, []); 


      useEffect(() => {
        dispatch(getUserCoinsTally(user_id))
    }, [dispatch, user_id])

    useEffect(() => {
      if (searchParams.get("lt_code")) {
        toast.success("Logging in Please Wait!")
        dispatch(getXanoAuthTokenFromUrl('ltcode',searchParams.get("lt_code"), successObj => {
          if(successObj?.show_toast){
            toast.error(successObj?.message);
          }
          else if(!successObj?.['number_verification']){
            navigate('/verification')
          }
          else if(searchParams.get('redirect') && searchParams.get('redirect') === '/verification' && successObj?.['number_verification']){
              navigate('/courses');    
          }
          else if(searchParams.get('redirect')){
            navigate(`${searchParams.get('redirect')}`, { replace: true });
          }
          else{
            navigate('/courses');
          }
        }))
      }
      if (searchParams.get("wa_code")) {
        toast.success("Logging in Please Wait!")
        dispatch(getXanoAuthTokenFromUrl('wacode' ,searchParams.get("wa_code"), successObj => {
          if(successObj?.show_toast){
            toast.error(successObj?.message);
          }
          else if(!successObj?.['number_verification']){
            navigate('/verification')
          }
          else if(searchParams.get('redirect') && searchParams.get('redirect') === '/verification' && successObj?.['number_verification']){
              navigate('/courses');    
          }
          else if(searchParams.get('redirect')){
            navigate(`${searchParams.get('redirect')}`, { replace: true });
          }
          else{
            navigate('/courses');
          }
        }))
      }
    }, [])
    useEffect(()=>{
        dispatch(getAllCourses())
        dispatch(getUserEnrolledSkills(user_id))
        dispatch(getDynamicBannerData((successObj)=> setDynamicBanner(successObj)));
    },[dispatch, user_id])

    useEffect(() => {
        if (token){
            dispatch(getLastPlayedLesson())
        }
    }, [dispatch, token])

    const getLocation = async (userId) => {
        const result = await locationCheck(userId);
        if (result === true) {
          dispatch(setLocation(userId));
        }
        else {
    
          dispatch(locationWithoutPermission(userId));
          const successCallback = async (data) => {
            const latitude = data.coords.latitude;
            const longitude = data.coords.longitude;
    
            dispatch(locationWithPermission(userId, latitude, longitude));
          };
    
          setTimeout(() => {
            navigator.geolocation.getCurrentPosition(
              successCallback,
              (error) => { }
            );
          }, 3000);
    
        }
    }

    useEffect(() => {
        dispatch(
          getUserSearchedRecommendations(user_id, (successObj) => {

            console.log('saturday2' , successObj[Math.floor(Math.random() * (successObj.length - 1))] )
            setSearchedSkill(successObj[Math.floor(Math.random() * (successObj.length - 1))]);
            setuserSearchedSkills(successObj);
          })
        );
          
      }, []);

    useEffect(() => {
        if (userLocation === null) {
          getLocation(userId);
        }
    
    }, []);
    console.log('saturday' , searchedSkill)

    // useEffect(() => {
    //     const fetchData = async () => {
    //         try {
    //             const response = await axiosNoAuth.get('https://widget.tagembed.com/75638?view')
    //             setFeedData(response.data)
    //         } catch (error) {
    //             console.log(error.message)
    //         }
    //     }
    //     fetchData()
    // }, [])

    useEffect(() => {
        if (!token) {
            if (cookies.authToken) {
                dispatch(getXanoAuthToken(cookies.authToken, null, null, null));
            }
        }
    }, [token]);

    useEffect(() => {
        if (location?.state?.redirect) {
          setRedirectModal(true);
          setTimeout(() => {
            url = `https://go.learntube.ai${location?.state?.from?.pathname}${location?.state?.from?.search}`;
            window.open(url, "_self");
          }, 1600);
        } else if (location?.search?.includes("referralID")) {
          setRedirectModal(true);
          setTimeout(() => {
            url = `https://go.learntube.ai${location?.search}`;
            window.open(url, "_self");
          }, 1600);
        }
    }, []);

    useEffect(() => {
        Aos.init();
        Aos.refresh();
    }, []);

    useEffect(() => {
        timer < 2 &&
          setTimeout(() => {
            setTimer((prev) => prev + 1);
          }, 1000);
    }, [timer]);

    useEffect(() => {
        if (isUserTokenPresent) {
          Mixpanel.identify(email);
          Mixpanel.track(Constants.Mixpanel.HOMEPAGE_VISIT, {
            distinct_id: email,
          });
        } else {
          Mixpanel.track(Constants.Mixpanel.HOMEPAGE_VISIT);
        }
        ReactPixel.pageView();
    }, []);

    useEffect(() => {
        dispatch(getWebinarData(userId, successObj => {
          const newData = successObj.filter(item => item?.has_ended == false && item?.cancelled == false)
          setWebinarData(newData)
        }))
    }, [])

    useEffect(()=>{

      if(isDesktop=== true || deviceInfo?.is_android === false){
        dispatch({type : SET_BLACK_OVERLAY , payload : ({...openMobileModal , showModal : false})});
      }
      else if(openMobileModal?.is_expired === true && (openMobileModal?.expire_time  - new Date().getTime()) < 0 ){
        dispatch({type : SET_BLACK_OVERLAY , payload : ({...openMobileModal , showModal : true , is_closed : false , is_expired :false , expire_time :  null})});
      }
      else{
        dispatch({type : SET_BLACK_OVERLAY , payload : ({...openMobileModal , showModal : true})});
      }
    },[userId , isDesktop , deviceInfo])

    
 
return (
    <div className="relative min-h-screen overflow-x-hidden overflow-y-hidden">
        {user_id && <ZohoSalesIQ/>}
        {!user_id && <GoogleOneTapLogin/>}
       {
        
        (openMobileModal?.showModal === true && openMobileModal?.is_closed === false ) ? <LearnDrawer deviceInfo={deviceInfo}/> : <PricingBanner deviceInfo={deviceInfo}/>
       }
        <DynamicMeta
            title='Learn Free Courses with Certificates | LearnTube By CareerNinja'
            description='Explore 1000+ free courses with certificates to boost your career. Land top jobs with our placement support and 1000+ hiring partners at LearnTube by CareerNinja.'
        />
          

         
        <div className={`container mx-auto flex flex-col gap-2 py-2 md:w-3/4 md:content-center`}>
            {isUserTokenPresent ? <DynamicChecklist 
                webRef={webRef}
                webinarData={webinarData}
            /> : 
            <TopBanner scrollRef={scrollRef} featuredScrollRef={featuredScrollRef}/>}
            
            {(isUserTokenPresent && (user_lastPlayedLesson || user_lastPlayedFromActivity) && isSkillLastLesson === "success" ) ||  (isUserTokenPresent && userPersonalizeCourses?.length > 0 )? 
            
            <>
                <h2 className="ml-3 md:mx-0 mt-9 text-lg font-bold md:mt-16 md:text-2xl">
                    Continue Your Learning, {user_name?.split(" ")?.[0]}
                </h2>
                <ContinueLearningSection />
            </> : null}
            <Suspense fallback={LazySpinner}><Personalise dropdownResult={dropdownResult}  setDropdownResult={setDropdownResult} /></Suspense>
            
            {isUserTokenPresent && <ContinueWhereLeftSection />}
            <h2 className="ml-3 md:mx-0 mt-9 text-lg font-bold md:mt-16 md:text-2xl"> Look Up Skills </h2>
            <Suspense fallback={LazySpinner}><CoursesTabs /></Suspense>

         
            {_.isEmpty(dynamicBanner) ? <Spinner/> : dynamicBanner?.result === "success" && 
    
            <div className="mt-9 flex w-full md:w-[80%] self-center cursor-pointer flex-col items-center justify-center md:mt-16"
                onClick={() => {

                    Mixpanel.track(Constants.Mixpanel.HOME_PAGE_BANNER_1);
                    if(dynamicBanner?.data?.is_default){
                    dispatch(
                    getLeads({
                        user_id: userId ? userId : 0,
                        user_plan: role_type ? role_type : 'basic',
                        product_id: 3,
                        product_name: 'LearnTubeX',
                        product_type: 'subscription',
                        is_visit: false,
                    })
                    );
                }
                if(dynamicBanner?.data?.is_external){
                    window.open(`${dynamicBanner?.data?.banner_link}`);
                }
                else{
                    navigate(`${dynamicBanner?.data?.banner_link}`);
                }
            }}
            >
                 <LazyLoadImage
                    src={dynamicBanner?.data?.banner_image?.url}
                    alt=""
                    effect="blur"
                    className="w-full rounded-lg self-center"
                    style={{ display: 'block', objectPosition: 'center', objectFit: 'cover' ,zIndex: -1}}
                    placeholderSrc={'/img/banner-small.webp'}
                    />
                {/* <img src={dynamicBanner?.data?.banner_image?.url} alt="" className="w-full rounded-lg lg:w-[80%]"
                /> */}
            </div>}
            <Suspense fallback={LazySpinner}><MostViewedSkills scrollRef={scrollRef} /></Suspense>
            
        </div>
        {webinarData?.length > 0 && <div ref={webRef} className="w-full flex overflow-clip justify-center items-start mt-9 md:mt-16 relative bg-[#27C396]">
            <div className="absolute top-0 w-full before:content-[''] md:before:w-[35rem] before:w-[15rem] before:h-[15rem] before:rounded-full md:before:h-[35rem] before:bg-[#13B284] before:absolute md:before:top-[0rem] md:before:-left-[23rem] before:-left-[11rem] after:content-[''] md:after:w-[35rem] after:w-[15rem] after:h-[15rem] after:rounded-full md:after:h-[35rem] after:bg-[#13B284] after:absolute md:after:top-[0rem] md:after:-right-[23rem] after:-right-[11rem]"></div>
            <Suspense fallback={LazySpinner}><WebinarLists webinarData={webinarData} setWebinarData={setWebinarData} section={window.location.hash.slice(1)} /></Suspense>
                
        </div>}
        <div className="w-full flex overflow-clip justify-center items-start mt-4 md:mt-16">
        <Suspense fallback={LazySpinner}><AvailableJobs /></Suspense>
        </div>
        {!isEpsCalculated &&
            <div className="flex flex-col justify-center items-center mt-6 md:mt-14">
                <div className="text-sm md:text-[30px] font-semibold">
                    How Job Ready Are You?
                </div>
                <button className="flex justify-center items-center px-3 py-2 md:px-5 md:py-3 rounded-3xl mt-2 md:mt-6 job-ready-linear-gradient"  onClick={(e) => navigate('/my-profile/user')}>
                    <img
                    urlEndpoint="https://assets.learntube.ai/files/"
                    src='https://assets.learntube.ai/files/Profile-section/thumbUp.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1666696717785'
                    className="w-6 h-6 md:w-8 md:h-8 mr-1 md:mr-2 "
                    transformation={[{
                        "height": "50",
                        "width": "50",
                    }]}
                    />
                    <div className="text-white text-sm md:text-[20px] font-semibold">Get Free Profile Review</div>
                </button>
            </div>}
        <div className={`container mx-auto flex flex-col gap-2 py-2 md:w-3/4 md:content-center`}>
        <Suspense fallback={LazySpinner}> <AppHighlights /></Suspense>
        {/* <Suspense fallback={LazySpinner}> <AboutUs/></Suspense> */}
        <div className="mt-9 md:mt-16 flex w-full flex-col items-start justify-center">
        <div className="ml-3 text-lg font-bold  md:text-2xl">Meet Our Founders</div>
        <Suspense fallback={LazySpinner}>
          {" "}
          <MeetOurFounders />
        </Suspense>
      </div>
        <Suspense fallback={LazySpinner}> <Leaderboard /></Suspense>
           
            
            
            {isUserTokenPresent && 
            <>
             <Suspense fallback={LazySpinner}> <BecauseYouEnrolledSection /></Suspense>
             <Suspense fallback={LazySpinner}> <BecauseYouSearched 
                    searchedSkill={searchedSkill}
                    setSearchedSkill={setSearchedSkill}
                /></Suspense>
             <Suspense fallback={LazySpinner}> <BasedOnYourSearch 
                    userSearchedSkills={userSearchedSkills}
                    setuserSearchedSkills={setuserSearchedSkills}
                /></Suspense>
                
                
               
            </>}
            {!isUserTokenPresent && (
                <div className=" bg-white w-full text-[#4D4D4D] md:mt-3">
                    <h2 className="mb-8 md:mb-12 mt-9 text-lg ml-8 font-bold  md:mt-16 md:text-2xl">
                        LearnTube By CareerNinja Provides
                    </h2>
                    <div className="flex w-full flex-col items-center justify-center">
                        <div className="grid grid-cols-1 gap-y-10 gap-x-8 px-8 py-8 md:grid-cols-3 md:gap-y-20">
                            {featureList.map((item, idx) => (
                                <div className={`relative flex flex-col items-center justify-center rounded-lg bg-[#E8F0FD] p-8 pt-12 text-center`}>
                                    <div className="absolute -top-8 flex items-center justify-center rounded-full bg-[#1C233D] p-4 md:-top-14">
                                        <img
                                            urlEndpoint="https://assets.learntube.ai/files/"
                                            src={item.img}
                                            className="h-10 w-10 md:h-16 md:w-16"
                                            transformation={[
                                                {
                                                height: '60',
                                                width: '60',
                                                },
                                            ]}
                                        />
                                    </div>
                                    <h4 className="mb-4 text-lg font-bold md:text-2xl">{item.heading}</h4>
                                    <p className="text-xs md:text-lg">{item.content}</p>
                                </div>))}
                        </div>
                    </div>
                </div>)}
            <div className="mt-9 flex h-full w-full cursor-pointer flex-col items-center justify-center md:mt-16"
                onClick={() => { 
                    Mixpanel.track(Constants.Mixpanel.HOME_PAGE_BANNER_2);
                    navigate('/market-place');}}
            >
                <img src={ window.innerWidth > 900 ? iphonebannerDesktop : iphonebannerMobile} alt="iphone banner" className="h-40 w-full rounded-lg sm:h-60 md:h-60 lg:h-80 lg:w-[80%]"
                height={window.innerWidth > 900 ? '320px': '160px'}
                width={window.innerWidth > 900 ? '50%': '80%'}
                />
            </div>
            <h2 className="mt-9 ml-3 text-lg font-bold md:mt-16 md:text-2xl">
                Courses To Get You Started
            </h2>
            <Suspense fallback={LazySpinner}> <GetStartedCourses /></Suspense>
            <Suspense fallback={LazySpinner}> <FeaturedSkillsSection featuredScrollRef={featuredScrollRef} /> </Suspense>
            
            
            <div className="mx-4 md:m-0"> <Suspense fallback={LazySpinner}> <TopPickForYouSection /></Suspense> </div>
        </div>
        <div className="w-full bg-neutral-100 text-[#4D4D4D] p-2 flex flex-col">
            <h2 className="my-2 ml-1 md:ml-40 pt-4 w-full md:w-3/4 md:mx-auto text-lg font-bold md:text-2xl text-black "
            data-aos="fade-right">
                Our Learners Work At 
            </h2>
            <div className="mx-auto w-[85%] md:w-3/4 flex flex-col justify-center items-center">
            <Suspense fallback={LazySpinner}> <OurLearnersWorkAt/></Suspense>
                
            </div>
        </div>
        
        <div className='container mx-auto flex flex-col gap-2 py-2 md:w-3/4 md:content-center'>
                <div className="flex flex-col">
                    <h2 className="ml-3 md:mx-0 mt-9 text-lg font-bold md:mt-16 md:text-2xl"> What Learners Love About Us</h2>
                    <Suspense fallback={LazySpinner}><WhatLearnersLoveAboutUs /></Suspense>
                        
                </div>
                <>
                    <div className="mt-10 md:mx-3 mr-1 md:mt-16 flex justify-between items-center">
                        <h2 className="ml-3 md:ml-0 text-base font-bold  md:text-2xl">
                        Learn With Premium Mentors
                        </h2>
                        <div  className=' premium-gradient-boxshadow w-[160px] h-[38px] flex items-center text-xs md:text-sm  px-1 py-1 md:px-2 md:py-2 font-medium rounded'
                        >
                            <div className='w-[22px] h-auto mr-2'>
                                <img src="https://assets.learntube.ai/files/skill_page/pro.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1660918183860" alt="Premium Feature icon" className='w-full h-auto rounded-full object-cover' width={'100%'} height="auto"/>
                            </div>
                                Premium Feature
                        </div>
                    </div>
                    <Suspense fallback={<Spinner/>}>
                        <MentorSection/>
                    </Suspense> 
                </>
                <div className="m-3 flex flex-col items-center justify-center rounded-xl bg-cn_green p-3 text-center md:p-8">
                    <h1 className="mx-auto text-xl font-bold text-white md:text-3xl">
                        Didn't Find What You Are Looking For?
                    </h1>
                    <h5 className="my-3 mx-auto text-xs text-white md:text-sm">
                        Help us Create The Best Course For You!
                    </h5>
                    <Suspense fallback={LazySpinner}><RequestCourseSection /></Suspense>
                </div>
        </div>
        <Dialog
            open={redirectModal}
            onClose={() => setRedirectModal(false)}
            as="div"
            className="fixed inset-0 z-10 flex h-full w-full flex-col items-center justify-center overflow-y-auto md:mt-28 md:justify-start"
        >
            <Dialog.Overlay className="fixed inset-0 z-10 bg-white opacity-100" />
            <Dialog.Title />
            <Dialog.Description />
            <div className="z-20 flex w-full flex-col items-center justify-center">
                <img src={CN_Mascot} alt="cn mascot" className="h-60 w-60" width={'240px'} height={'240px'} />
                <p className="my-4 text-lg font-bold">Redirecting...</p>
                <div className="mb-6 h-5 w-1/2 rounded-xl bg-gray-200">
                    <div className="h-5 rounded-xl bg-cn_green transition-all ease-in-out" style={{ width: `${timer * 50}%` }}
                    ></div>
                </div>
            </div>
        </Dialog>
        <div className="flex w-full flex-col items-center justify-center bg-white text-[#4D4D4D] md:mt-0">
            <h2 className="mt-4 mb-6 w-full ml-5 text-lg font-bold md:mt-10 md:w-2/3 md:text-2xl md:-ml-20">
            We Have Been Featured In
            </h2>
            {FeaturedInImg.length > 0 && (
                <div className="w-full md:my-6" data-aos="fade-right">
                    <Slider {...featuredInsettings}>
                        {FeaturedInImg.map((item) => (
                            <div className="w-full">
                                <img 
                                    urlEndpoint="https://assets.learntube.ai/files/"
                                    src={item}
                                    transformation={[
                                    {
                                        height: '150',
                                        width: '150',
                                        cropMode: 'pad_resize',
                                    },
                                    ]}
                                />
                            </div>
                        ))}
                    </Slider>
                </div>)}
        </div>
        {/* <Suspense fallback={LazySpinner}> <Senja/></Suspense> */}
        {(!betaProductUser?.ninjacurate_is_paid && !betaProductUser?.certified_is_paid) && <WelcomeUserModal />}
    </div>

)
}

export default HomePage;
