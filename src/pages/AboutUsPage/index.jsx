import React from 'react';
import Slider from 'react-slick';
import { FeaturedInImg } from '../LandingPage/imageLinks';
import { featuredInsettings } from '../HomePage/constants';
import { EXPERT_DATA } from '../HomePage/constants';
import { investorsImage, setsUsApart, angelInvestors, settings, investorsSettings } from './constants';
import { useNavigate } from 'react-router-dom';
import ReactPlayer from "react-player";
import useWindowSize from '../../hooks/useWindowSize';
import GoogleOneTapLogin from '../../components/GoogleOneTap';
import { useSelector } from 'react-redux';
import './index.css'

const AboutUsPage = () => {

    const VIDEO_1 = 'https://www.youtube.com/watch?v=F5qGyAuiW0Y&t=452s&ab_channel=TEDxTalks';
    const VIDEO_2 = 'https://www.youtube.com/watch?v=_78NIho_jzs&t=294s&ab_channel=TEDxTalks';
    const user_id = useSelector((store) => store?.profileDetails?.id);

    const {width} = useWindowSize()

    const navigate = useNavigate()

    console.log(width);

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
              infinite: true,
              dots: false,
              arrows: false,
              autoplay:true,
              swipeToSlide: true,
              autoplaySpeed: 3000,
            },
          },
        ],
      };

      const founders = [
        {
          id: 1,
          name: "Shronit Ladhani",
          bio : <div className="text-center lg:mt-8">
          <p className="pt-3 text-2xl font-semibold lg:py-3 lg:text-4xl">
            Shronit Ladhani
          </p>
          <p className="text-base font-medium opacity-50 lg:text-xl">
            Angel Investor | 30 Under 30 | Triathlete
          </p>
          <p className="text-base font-medium opacity-50 lg:text-xl">
             | 2x TEDx Speaker | CNBC Featured
          </p>
        </div>,
          photo:
            "https://assets.learntube.ai/files/About-us/shronit_profile.png?updatedAt=1685422556321",
          speech:  <div className="pb-5 text-base text-justify font-normal lg:mx-auto lg:w-[60%] lg:pl-8 lg:text-xl">
          {/* Section 1 */}
          <p className="mt-5 lg:-mt-1">
            Shronit Ladhani is an individual who has achieved success in various
            fields. From being the Maharashtra
            <span className="font-bold"> State Topper</span> to becoming an
            Angel Investor, Social Entrepreneur, Ironman Ultra-Triathlete,
            <span className="font-bold"> 2x TedX Speaker,</span> and the founder
            of CareerNinja | LearnTube. While studying
            <span className="font-bold"> Engineering at VJTI,</span> Shronit
            served as the
            <span className="font-bold"> President of AIESEC in Mumbai, </span>
            leading a team of 200 individuals.
          </p>
    
          {/* Section 2 */}
          <p className="mt-5 flex-1">
            He established
            <span className="font-bold"> Tykee Capital Partners</span> at the age
            of 22, becoming one of
            <span className="font-bold"> India's youngest angel investors,</span>
            with a portfolio of 10+ companies. Shronit created the Global
            Accelerator and Entrepreneur in Residence Incubation Program for
            Financial Technologies while working as the
            <span className="font-bold"> Head of Sales and Marketing at BUCON Infra.</span>
          </p>
    
          {/* Section 3 */}
          <p className="mt-5">
            In 2020, he launched <span className="font-bold">CareerNinja</span> to empower
            the millions of graduates in India who struggle to find suitable employment.
            In 2022, he co-founded
            <span className="font-bold"> LearnTube,</span> which was selected for the
            <span className="font-bold"> Google for Startups Accelerator</span> and
            secured investment from
            <span className="font-bold"> Reid Hoffman's Blitzscaling Ventures </span>
            and <span className="font-bold">Naval Ravikant's Fund. </span>
            This <span className="font-bold">AngelList Global Top 10 Ed-Tech platform </span>
            has accelerated <span className="font-bold">2.1 million careers. </span>
            Recently featured on <span className="font-bold">CNBC,</span> his innovative
            approach continues to gain recognition.
          </p>
        </div>,
        },
        {
          id: 2,
          name: "Gargi Ruparelia",
          bio: <div className="text-center lg:mt-8">
          <p className="pt-3 text-2xl font-semibold lg:py-3 lg:text-4xl">
          Gargi Ruparelia
          </p>
          <p className="text-base font-medium opacity-50 lg:text-xl">
          Scaling Expert | Brand Strategist | People-First Leader
          </p>
          <p className="text-base font-medium opacity-50 lg:text-xl">
           | Classical Singer | CNBC Featured
          </p>
        </div>,
          photo:
            "https://assets.learntube.ai/files/About-us/IMG_2173%20(1)%20(1).webp?updatedAt=1728909665965",
          speech:
          <div className='font-normal text-justify text-base lg:text-xl pb-5 lg:w-[60%] lg:mx-auto lg:pl-8'>
          <p className="mt-10 lg:-mt-1">
        Gargi Ruparelia is a <span className="font-bold">scaling expert</span> with deep consumer insights, recognized
        for transforming businesses. With proven expertise in brand strategy and
        people development, she leads teams toward exceptional growth. <span>Former
        mentor</span> at <span className="font-bold">The Green Batti Project,</span> she
        helped underprivileged children enhance their education and life skills
        early in her career.
      </p>

      <p className="mt-5 flex-1">
        At <span className="font-bold">Sweet Dreams,</span> India's largest
        public sleepwear brand, she spearheaded the company's transition from
        <span className="font-bold"> B2B to D2C,</span> executing celebrity
        campaigns with <span className="font-bold">Katrina Kaif</span> and
        <span className="font-bold"> Bipasha Basu</span> while establishing
        its E-commerce presence. A Classical Hindustani singer, she brings
        creative thinking to business challenges.
      </p>

      <p className="mt-5">
        In 2020, Gargi joined <span className="font-bold">CareerNinja</span> as
        the founding Head of Marketing before co-founding
        <span className="font-bold"> LearnTube</span> with Shronit Ladhani in
        2022. Their AI-driven platform, selected for the
        <span className="font-bold"> Google for Startups Accelerator, </span>
        has accelerated <span className="font-bold">2.1 million careers worldwide. </span>
        Securing investment from
        <span className="font-bold"> Reid Hoffman's Blitzscaling Ventures </span>
        and <span className="font-bold">Naval Ravikant's Fund,</span> LearnTube
        was recognized in
        <span className="font-bold"> AngelList's Global Top 10 in Ed-Tech. </span>
        A thought leader featured at the
        <span className="font-bold"> 1 Billion Follower Summit</span> and on
        <span className="font-bold"> CNBC,</span> at LearnTube, she strategically
        leads a diverse team of 30 young professionals driving educational innovation.
      </p>
      </div>
      ,
        },
      ];
    
return (
    <div className='flex flex-col w-full overflow-clip'>
        {!user_id && <GoogleOneTapLogin/>}
        <div className='text-white flex flex-col items-center relative'
            style={{ 
                backgroundImage: 'url(https://assets.learntube.ai/files/About-us/heroshottt.png?updatedAt=1685370171741)',
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
              }}
        >
            {/* <div className='flex bg-white w-[200px] h-[70px] lg:w-[17rem] lg:h-[6rem] px-2 py-2 mt-5 rounded-lg items-center cursor-pointer' onClick={()=>{
                navigate('/courses')
            }}>
                <div className='w-[55px] h-[55px] lg:w-[74px] lg:h-[74px] lg:ml-1'>
                    <img src="https://assets.learntube.ai/files/Competition/learntubelogo.png?updatedAt=1683650727104" alt="" className='w-full h-full' />
                </div>
                <div className='px-2 lg:mx-auto text-black '>
                    <p className='text-[22px] font-medium lg:text-3xl leading-[22px]'>LearnTube</p>
                    <p className='text-[16px]'>by CareerNinja</p>
                </div>
            </div> */}
            <div className='felx flex-col my-5 text-center px-4 pb-[180px] lg:items-center'>
                <h1 className='text-[32px] lg:text-[44px] lg:mt-7 font-bold leading-10 mb-3 lg:mb-5'>LearnTube is a global AI led Education Startup</h1>
                <p className='text-base py-3 font-medium px-0.5 lg:w-[75%] lg:mx-auto lg:text-2xl'>LearnTube has <span className='font-bold'>220+ courses</span> in domains like Programming, Digital Marketing, Data Science, Design, Finance, and Investment. We have over <span className='font-bold'>6 Lakh+ users learning</span> through our website, mobile app, or whatsapp bot. Upskill with us & achieve your biggest career aspirations. Our <span className='font-bold'>900+ hiring partners</span> like Amazon, Scbhang, Group M, Google, Merkle Sokrati and many more directly pick profiles from our pool of best candidates.</p>
            </div>
            <div className='absolute w-[95%] md:w-4/5 lg:w-2/3 flex flex-col items-center -bottom-[25%] lg:-bottom-[15%] text-center rounded-xl pb-4 gradient-div1' 
            >
                <h3 className='text-2xl lg:text-4xl font-bold pt-6 pb-5'>LearnTube at a glance</h3>
                <div className='grid grid-cols-2 grid-rows-2 md:grid-cols-4 md:grid-rows-1 lg:pr-8 text-center'>
                    <div className='flex flex-col items-center px-4 py-3 '>
                        <p className='text-4xl lg:mb-1  font-bold lg:text-[54px]'>22L+</p>
                        {/* <p className='text-xl font-medium lg:text-2xl'>Active</p>  */}
                        <p className='text-xl font-medium lg:text-2xl'>Users</p>
                    </div>
                    <div className='flex flex-col items-center px-4 py-3 '>
                        <p className='text-4xl lg:mb-1  font-bold lg:text-[54px]'>220+</p>
                        <p className='text-xl font-medium lg:text-2xl'>Certification</p>
                        <p className='text-xl font-medium lg:text-2xl'>Courses</p>
                    </div>
                    <div className='flex flex-col items-center px-4 py-3 '>
                        <p className='text-4xl lg:mb-1  font-bold lg:text-[54px]'>900+</p>
                        <p className='text-xl font-medium lg:text-2xl'>Hiring</p> 
                        <p className='text-xl font-medium lg:text-2xl'>Partners</p>
                    </div>
                    <div className='flex flex-col items-center px-4 py-3 '>
                        <p className='text-4xl lg:mb-1  font-bold lg:text-[54px]'>36LPA</p>
                        <p className='text-xl font-medium lg:text-2xl'>Highest</p>
                        <p className='text-xl font-medium lg:text-2xl'>Package</p>
                    </div>
                </div>
            </div>
        </div>
       
         <div className='bg-[#E0F7FF] w-full pb-4 md:pb-10 mt-52 md:mt-0 flex flex-col justify-center items-center'>  
         <h3 className='text-2xl font-bold py-4  md:mt-40 text-center lg:text-4xl lg:pb-8 lg:mb-4'>About Our Founders</h3>   
        <div className=' w-[90%] arrow-scroll'>
            <Slider {...exploreSettings}>
               { founders?.map((founder, idx)=> (
                <div className='w-full'>
                <div className='w-[97%] mx-auto'>
                    
                    <div className='flex flex-col lg:flex-row mx-auto w-full text-[#086788]'>
                        <div className='flex flex-col items-center'>
                            <div className='w-full h-[360px] lg:w-[26rem] lg:h-[26rem]'>
                                <img alt="a man wearing glasses standing in a hallway" src={founder?.photo}  className='w-full h-full md:h-auto lg:h-full object-cover lg:object-top rounded-xl'/>
                            </div>
                            {founder?.bio}
                        </div>
                        {founder?.speech}
                    </div>
                </div>
                </div>

               ))
            }
            
            </Slider>
        </div>
        </div>  
        <div className='my-4 lg:mt-12 lg:mb-8 lg:w-[85%] lg:mx-auto pb-4'>
            <h3 className='text-2xl text-center font-semibold mb-4 lg:text-4xl lg:mb-6'>Investors</h3>
            <div>
                <Slider {...settings}>
                        {investorsImage.map(item => (
                        <div className=''>
                            <div className='w-[237px] h-[124px] flex items-center md:w-[150px]'>
                                <img src={item.image} alt="investImage" className='w-full h-auto object-center'/>
                            </div>
                        </div>))}
                </Slider>
            </div>
        </div>
        <div className='bg-[#E0F7FF] py-5 px-2 lg:pb-10'>
            <h3 className='text-2xl lg:text-4xl font-semibold text-center mt-3 mb-5 lg:mb-7'>Angel Investors</h3>
            <div className='lg:w-[85%] mx-auto'>
                <Slider {...investorsSettings}>
                    {angelInvestors.map(item => (
                    <div>
                        <div key={item.id} className='flex flex-col items-center w-auto'>
                            <div className='w-[160px] h-auto'>
                                <img src={item.image} alt="angel Investors" className='w-full h-auto object-contain'/>
                            </div>
                            <div className='text-center text-2xl font-semibold leading-7 mt-3 mb-2'>
                                <p>{item.first_name}</p>
                                <p>{item.last_name}</p>
                            </div>
                            <div className='inline-flex items-center'>
                                <div className='w-[2rem] h-auto'>
                                    <img src={item.companyImages} alt="company images" className='w-full'/>
                                </div>
                                <p className='ml-2 text-base font-medium text-[#5B5B5B]'>{item.designation}</p>
                            </div>
                        </div>
                    </div>))}
                </Slider>
            </div>
        </div>
        <div className="text-center pb-6 lg:pb-10">
            <h2 className="text-2xl lg:text-4xl font-semibold my-6 lg:mt-10 lg:mb-10">
            We've Been Featured In
            </h2>
            {FeaturedInImg.length > 0 && (
                <div className="w-full md:my-6 lg:w-[85%] mx-auto">
                    <Slider {...featuredInsettings}>
                        {FeaturedInImg.map((item , idx) => (
                            <div className={`w-full h-[76px] flex ${idx === FeaturedInImg.length - 2 ? 'pl-6 pr-8' : idx === FeaturedInImg.length - 1 ? 'pl-2 pr-4':''}`}>
                                <img src={item} alt="Feature Images" 
                                    className='w-full h-full object-fit'
                                />
                            </div>
                        ))}
                    </Slider>
                </div>)}
        </div>
        <div className='flex flex-col mb-12'>
            <h2 className='text-center text-2xl font-semibold lg:text-4xl mb-3'>TedX Talks From Our Founder</h2>
            <div className='w-[98%] mx-auto flex flex-col md:flex-row lg:w-[85%] lg:justify-evenly gap-5 my-5'>
                <ReactPlayer
                    config={{
                        file: {
                            attributes: {
                              preload: 'auto',
                            },
                        },
                    }}
                    url={VIDEO_1}
                    controls={true}
                    width={width < 768 ? '100%' : '50%'}
                    height={width < 768 ? '280px' : width < 1500 ? '360px' : '400px'}
                />
                <ReactPlayer
                    config={{
                        file: {
                            attributes: {
                              preload: 'auto',
                            },
                        },
                    }}
                    url={VIDEO_2}
                    controls={true}
                    width={width < 768 ? '100%' : '50%'}
                    height={width < 768 ? '280px' : width < 1500 ? '360px' : '400px'}
                />
            </div>
        </div>
        <div className='text-center bg-[#E0F7FF] pb-8 lg:pb-16' style={{
            backgroundImage: 'url(https://assets.learntube.ai/files/About-us/background.svg?updatedAt=1685426561520)',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center'
        }}>
            <h3 className='text-2xl font-bold pt-6 mb-14 lg:mb-10 lg:text-4xl'>What Sets Us Apart?</h3>
            <div className='grid grid-cols-1 md:grid-cols-2 md:grid-rows-3 lg:grid-cols-3 lg:grid-rows-2 gap-14 lg:gap-10 w-full lg:w-[85%] lg:mx-auto'>
                {setsUsApart.map(item => (
                    <div key={item.id} className='gradient-div2 w-[85%] h-[12rem] lg:w-full lg:mt-4 lg:min-h-[15rem] xl:min-h-[13rem]  mx-auto flex flex-col relative bg-[#FFFFFF] rounded-lg'
                    >
                        <div className='w-[70px] h-[70px] absolute -top-8 left-1/2 transform -translate-x-1/2'>
                            <img src={item.image} alt="setus Apart Images" className='w-full h-full'/>
                        </div>
                        <div className='mt-14'>
                            <h3 className='text-lg font-semibold text-[#086788]'>{item.title}</h3>
                            <p className='text-sm font-normal mt-5 px-[22px] lg:text-base lg:px-3'>{item.description}</p>
                        </div>
                    </div>
                ))} 
            </div>
        </div>
        <div>
            <div className="text-center mt-10 mb-12 lg:mt-14">
                <h3 className='text-2xl lg:text-4xl font-semibold mb-4 lg:mb-6'>Subject Matter Experts</h3>
                <div className="lg:w-[85%] lg:mx-auto grid grid-cols-1 gap-4 lg:grid-cols-2">
                    {EXPERT_DATA.map(item => (
                        <div className="bg-[#E0F7FF] rounded-lg w-[95%] lg:w-full lg:h-auto mx-auto flex flex-col lg:flex-row items-center lg:items-start p-2" key={item.id}>
                            <div className='w-[7.5rem] h-[7.5rem] mt-5 lg:ml-4'>
                                <img className="w-full h-full object-cover" src={item.heroImg} alt="expert images" />
                            </div>
                            <div className="lg:text-left flex-1">
                                <h4 className='text-[#086788] text-2xl font-semibold mt-4 lg:ml-4'>{item.name}</h4>
                                <h5 className='text-[#A8A8A8] text-base font-medium mb-4 lg:ml-4'>{item.designation}</h5>
                                <p className='text-sm font-normal text-black px-4 pb-3'>{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
  )
}

export default AboutUsPage