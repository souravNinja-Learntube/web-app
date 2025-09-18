import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { IKImage } from 'imagekitio-react'
import { useEffect } from 'react'
import { useState } from 'react'
import ReactSpeedometer from 'react-d3-speedometer'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import Slider from 'react-slick'
import { getBoostDetails, markViewedJobScore } from '../../../redux/actions/jobEligibilityScore'
import { faClock, faInfoCircle, faCheck, faInfo, faPenToSquare, faArrowAltCircleDown, faAngleDown, faAngleUp } from '@fortawesome/free-solid-svg-icons'
import expert1 from '../assets/expert1.png';
import expert2 from '../assets/expert2.png';
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { Mixpanel } from '../../../config/Mixpanel'
import Constants from '../../../common/constants'

export default function BoosterPackSection({ scoreBreakDown, setSteps }) {

    const epsData = useSelector(store => store?.userActivity?.eps_score)
    const [currentValue, setCurrentValue] = useState(epsData?.calculated_eps_score ? epsData?.calculated_eps_score : 0)
    const [cutoffValue, setCutoffValue] = useState(65)
    const [plansValue, setPlansValue] = useState(81)

    const [currentColor, setCurrentColor] = useState('#F55F0B')
    const [cutoffColor, setCutoffColor] = useState('#2BBD13')
    const [plansColor, setPlansColor] = useState('#5041AC')

    const [activeBoost, setActiveBoost] = useState(2)
    const [boostDetails, setBoostDetails] = useState()
    const [breakdownNum, setBreakdownNum] = useState(1)
    const [scoreBreakdownVisible, setScoreBreakdownVisible] = useState(false)
    const user_name = useSelector((store) => store?.profileDetails?.name);
    const user_id = useSelector(store => store?.profileDetails?.id)
    const email = useSelector(store => store?.profileDetails?.email)

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const user_plan = useSelector(store => store?.userSubscription?.role_type)
    const [collapseSubpoints, setCollapseSubpoints] = useState(false)

    const roleMapping = {
        'LearnTube Basic': 'basic',
        "LearnTube Pro": 'pro',
        'LearnTube Pro Plus': 'pro_plus',
        'LearnTube X': 'x',
        'LearnTube Max' : 'max'
    }

    const boostData = [
        {
            id: 1,
            seatsLeft: 7,
            type: 'LearnTube Max',
            percentage: 91,
            color: '#C8AE47',
            days: 60,
            imageLink: 'https://assets.learntube.ai/files/Profile-section/boost1.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667553298966'
        },
        {
            id: 2,
            seatsLeft: 12,
            percentage: 82,
            days: 50,
            type: 'LearnTube X',
            color: '#5041AC',
            imageLink: 'https://assets.learntube.ai/files/Profile-section/boost2_2_.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667555260692'
        },
        {
            id: 3,
            percentage: 67,
            days: 30,
            type: 'LearnTube Pro',
            seatsLeft: 16,
            color: '#0B6A8C',
            imageLink: 'https://assets.learntube.ai/files/Profile-section/boost3_1_.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667553381504'
        },
        {
            id: 4,
            percentage: 36,
            type: 'LearnTube Basic',
            seatsLeft: 25,
            color: '#888888',
            imageLink: 'https://assets.learntube.ai/files/Profile-section/boost4.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667553299109'
        }
    ]

    useEffect(() => {
        setTimeout(() => {
            window.scrollBy({
                top: 150,
                // left: 100,
                behavior: 'smooth'
            })
        }, 700)
        dispatch(markViewedJobScore(user_id));
    }, [])

    useEffect(() => {
        dispatch(getBoostDetails(user_id, boostData.find(item => item?.id === activeBoost).type, successObj => {
            setBoostDetails(successObj)
        }))
    }, [activeBoost])

    // console.log(boostDetails)

    const settings = {
        dots: false,
        slidesToShow: 4,
        rows: 1,
        speed: 300,
        infinite: false,
        cssEase: "linear",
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
                    slidesToShow: 3.2,
                    infinite: false,
                    dots: false,
                    arrows: false,
                    swipeToSlide: true,
                },
            },
        ],
    };

    function emojiLink(currentValue) {
        if (currentValue > 75) {
            return 'https://assets.learntube.ai/files/Profile-section/Emoji-7.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667552831859'
        }
        else if (currentValue > 70) {
            return 'https://assets.learntube.ai/files/Profile-section/Emoji-6.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667552831885'
        }
        else if (currentValue > 60) {
            return 'https://assets.learntube.ai/files/Profile-section/Emoji-5.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667552831874'
        }
        else if (currentValue > 50) {
            return 'https://assets.learntube.ai/files/Profile-section/Emoji-4.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667552831871'
        }
        else if (currentValue > 40) {
            return 'https://assets.learntube.ai/files/Profile-section/Emoji.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667552831920'
        }
        else if (currentValue > 30) {
            return "https://assets.learntube.ai/files/Profile-section/Emoji.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667552831920"
        }
        else if (currentValue > 20) {
            return 'https://assets.learntube.ai/files/Profile-section/Emoji-1.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667552831886'
        }
        else {
            return 'https://assets.learntube.ai/files/Profile-section/emoji1.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667560254697'
        }
    }

    function textData(currentValue) {
        if (currentValue > 75) {
            return 'Brilliant!'
        }
        else if (currentValue > 70) {
            return 'Almost There'
        }
        else if (currentValue > 60) {
            return "your'e on Track"
        }
        else if (currentValue > 50) {
            return "Don't Stop Now"
        }
        else if (currentValue > 40) {
            return 'Gear up Now!'
        }
        else if (currentValue > 30) {
            return "Need to push Harder"
        }
        else if (currentValue > 20) {
            return 'Lot Of Room For Improvement'
        }
        else {
            return 'Need Urgent Attention!'
        }
    }

    // console.log(epsData?.score_breakdown)

    const subtextBoostDetails = [
        {
            id: 1,
            heading: ['with Job score of', 'you get'],
            subpoints: [
                {
                    isVisible: true,
                    text: '<span class="font-bold">74%</span> chance of getting hired by',
                    imgLink: 'https://assets.learntube.ai/files/Profile-section/maangLogos.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667978249040'
                },
                {
                    isVisible: true,
                    text: '<span class="font-bold">88%</span> chance of getting hired by',
                    imgLink: 'https://assets.learntube.ai/files/Profile-section/otherLogos.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667978306426'
                },
                {
                    isVisible: true,
                    text: '<span class="font-bold">43%</span> higher pay than the average starting salary'
                },
                {
                    isVisible: true,
                    text: 'Average salary hike of <span class="font-bold">56%</span>'
                },
            ]
        }, {
            id: 2,
            heading: ['with Job score of', 'you get'],
            subpoints: [
                {
                    isVisible: false,
                    text: '<span class="font-bold">73%</span> chance of getting hired by'
                },
                {
                    isVisible: true,
                    text: '<span class="font-bold">73%</span> chance of getting hired by',
                    imgLink: 'https://assets.learntube.ai/files/Profile-section/otherLogos.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667978306426'
                },
                {
                    isVisible: true,
                    text: '<span class="font-bold">27%</span> higher pay than the average starting salary'
                },
                {
                    isVisible: true,
                    text: 'Average salary hike of <span class="font-bold">41%</span> '
                },
            ]
        },
        {
            id: 3,
            heading: ['with Job score of', 'you get'],
            subpoints: [
                {
                    isVisible: false,
                    text: 'chance of getting hired by'
                },
                {
                    isVisible: false,
                    text: 'chance of getting hired by'
                }, {
                    isVisible: true,
                    text: '<span class="font-bold">71%</span> chance of getting selected for interviews'
                },
                {
                    isVisible: true,
                    text: '<span class="font-bold">10%</span> higher pay than the average starting salary'
                },

            ]
        }
    ]

    const expertsData = [
        {
            expert_name: 'Deepak Kumar',
            designation: 'General Manager',
            subtext: 'For 6 years',
            imgLink: expert2,
            isCompanyLogoPresent: true,
        },
        {
            expert_name: 'Anjali Singh',
            designation: 'Career Counsellor',
            subtext: 'Helped 1100+ students in last 7 years',
            imgLink: expert1,
            isCompanyLogoPresent: false,
        }
    ]

    function trackBooster(id) {
        switch (id) {
            case 1:
                Mixpanel.track(Constants.Mixpanel.SELECTED_LT_MAX_BOOSTER, {
                    distinct_id: email
                })
                break;
            case 2:
                Mixpanel.track(Constants.Mixpanel.SELECTED_LT_X_BOOSTER, {
                    distinct_id: email
                })
                break;
            case 3:
                Mixpanel.track(Constants.Mixpanel.SELECTED_LT_PRO_BOOSTER, {
                    distinct_id: email
                })
                break;
            default:
                break;
        }
    }
    
    // console.log({ epsData })


    return (
        <div className='w-full h-full relative md:w-[70%] md:mx-auto'>
            <div className='w-full flex flex-col relative justify-center items-center'>
                <div className='mx-auto h-[12rem]' style={{ zIndex: -1 }}>
                    <ReactSpeedometer
                        ringWidth={10}
                        customSegmentStops={plansValue > cutoffValue ? [0, currentValue * 10, cutoffValue * 9, cutoffValue * 9.1, plansValue * 10.8, 1000] : [0, currentValue * 10, plansValue * 10, cutoffValue * 9, cutoffValue * 9.1, 1000]}
                        forceRender={true}
                        needleColor="transparent"
                        segmentColors={plansValue > cutoffValue ? [currentColor, plansColor, cutoffColor, plansColor, '#F0F0F0'] : [currentColor, plansColor, '#F0F0F0', cutoffColor, '#F0F0F0']}
                        customSegmentLabels={plansValue > cutoffValue ? [
                            {
                                text: `${currentValue}%`,
                                position: 'OUTSIDE',
                                color: currentColor,
                            },
                            {
                                text: ``,
                                position: 'OUTSIDE',
                                color: cutoffColor,
                            },
                            {
                                text: `${cutoffValue}%`,
                                position: 'OUTSIDE',
                                color: cutoffColor,
                            },
                            {
                                text: `${plansValue}%`,
                                position: 'OUTSIDE',
                                color: plansColor,
                            },
                            {
                                text: "",
                                position: 'OUTSIDE',
                                color: '#F0F0F0',
                            },
                        ] : [
                            {
                                text: `${currentValue}%`,
                                position: 'OUTSIDE',
                                color: currentColor,
                            },
                            {
                                text: `${plansValue}%`,
                                position: 'OUTSIDE',
                                color: plansColor,
                            },
                            {
                                text: ``,
                                position: 'OUTSIDE',
                                color: plansColor,
                            },
                            {
                                text: `${cutoffValue}%`,
                                position: 'OUTSIDE',
                                color: cutoffColor,
                            },
                            {
                                text: "",
                                position: 'OUTSIDE',
                                color: '#F0F0F0',
                            },
                        ]}
                        currentValueText=''
                    />
                </div>
                <div className='absolute top-[4rem] text-center '>
                    <h1 className='font-bold text-5xl'>{currentValue}%</h1>
                    <div className='flex justify-center items-center'>
                        <img
                            urlEndpoint="https://assets.learntube.ai/files/"
                            src={emojiLink(currentValue)}
                            transformation={[{
                                "height": "110",
                                "width": "110",
                            }]}
                            className="h-4 mr-2"
                        />
                        <p className='text-xs my-2'>{textData(currentValue)}</p>
                    </div>
                    <div className='flex text-sm justify-center items-center'>
                        <span className='w-4 h-4 rounded bg-[#2BBD13] mr-2'></span>
                        <p className='text-xs'>65%: Minimum Required for Job</p>
                    </div>
                    {/* <span className='text-xs text-[#086788] font-semibold border-2 p-2 border-[#086788] flex rounded-full w-[1rem] h-[1rem] justify-center items-center'>i</span> */}
                    <p className='flex justify-center items-center text-[#086788] my-1' onClick={() => setScoreBreakdownVisible(prev => !prev)}><span className='no-underline text-xs text-[#086788] font-semibold border-2 p-2 border-[#086788] flex rounded-full w-[1rem] h-[1rem] justify-center items-center'>i</span> <span className='ml-1 font-semibold underline underline-offset-2 cursor-pointer'> Why Is My Score Low?</span></p>
                </div>
            </div>
            {scoreBreakdownVisible && <div className='w-full'>
                <div className='w-full flex justify-between items-center'>
                    <p className='font-bold text-lg'>Score Breakdown</p>
                    <FontAwesomeIcon icon={faPenToSquare} onClick={() => setSteps(5)} />

                </div>
                <div className='flex flex-col z-[20]'>
                    <div className='grid grid-cols-2 gap-2 gap-y-2 w-full my-1' >
                        <div onClick={() => setBreakdownNum(1)} className={`${breakdownNum == 1 ? 'bg-[#327C96]' : 'bg-[#EBFAFF]'} ${breakdownNum == 1 ? 'text-white' : ' text-[#327C96]'} border-l-4 border-l-[#2BBD13] p-2 w-full flex justify-start items-center`}>
                            <img
                                urlEndpoint="https://assets.learntube.ai/files/"
                                src='https://assets.learntube.ai/files/Profile-section/jobrole.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667908202248'
                                transformation={[{
                                    "height": "110",
                                    "width": "110",
                                }]}
                                className="h-6 mr-2"
                            />
                            <div className='font-semibold text-sm'>
                                <p>{epsData?.score_breakdown[0]?.name}</p>
                                <p className='font-bold text-black text-lg'>{epsData?.score_breakdown[0]?.value}%</p>
                            </div>
                        </div>
                        <div onClick={() => setBreakdownNum(2)} className={`${breakdownNum == 2 ? 'bg-[#327C96]' : 'bg-[#EBFAFF]'} ${breakdownNum == 2 ? 'text-white' : ' text-[#327C96]'} border-l-4 border-l-[#2BBD13] p-2 w-full flex justify-start items-center`}>
                            <img
                                urlEndpoint="https://assets.learntube.ai/files/"
                                src='https://assets.learntube.ai/files/Profile-section/educationIcon.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667470290507'
                                transformation={[{
                                    "height": "110",
                                    "width": "110",
                                }]}
                                className="h-6 mr-2"
                            />
                            <div className='font-semibold text-sm'>
                                <p>{epsData?.score_breakdown[1]?.name}</p>
                                <p className='font-bold text-black text-lg'>{epsData?.score_breakdown[1]?.value}%</p>
                            </div>
                        </div>
                    </div>
                    {breakdownNum == 1 &&
                        <div className='text-white bg-[#086788] p-2 rounded-lg' dangerouslySetInnerHTML={{ '__html': epsData.score_breakdown[0]?.breakdown_description?.pointer_text }}>

                        </div>
                    }
                    {breakdownNum == 2 &&
                        <div className='text-white bg-[#086788] p-2 rounded-lg'>
                            {epsData?.score_breakdown[1]?.breakdown_description.map(item => (
                                <>
                                    <div className='' dangerouslySetInnerHTML={{ '__html': item?.pointer_text }}>
                                    </div>
                                    {item?.supporting_text &&
                                        <div className='ml-4'>
                                            <div className='flex justify-start items-center'>
                                                • <div className='text-sm ml-2' dangerouslySetInnerHTML={{ '__html': item?.supporting_text }}>
                                                </div>
                                            </div>
                                            {item?.is_relevant &&
                                                <div className='flex justify-start items-center text-xs'>
                                                    <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-1" />
                                                    <p>Matches Your Job Role</p>
                                                </div>
                                            }
                                        </div>
                                    }
                                </>
                            ))}
                        </div>


                    }
                    <div className='grid grid-cols-2 gap-2 gap-y-2 w-full my-1'>
                        <div onClick={() => setBreakdownNum(3)} className={`${breakdownNum == 3 ? 'bg-[#327C96]' : 'bg-[#EBFAFF]'} ${breakdownNum == 3 ? 'text-white' : ' text-[#327C96]'} border-l-4 border-l-[#2BBD13] p-2 w-full flex justify-start items-center`}>
                            <img
                                urlEndpoint="https://assets.learntube.ai/files/"
                                src='https://assets.learntube.ai/files/Profile-section/resumeIcon.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1666779837789'
                                transformation={[{
                                    "height": "110",
                                    "width": "110",
                                }]}
                                className="h-6 mr-2"
                            />
                            <div className='font-semibold text-sm'>
                                <p>{epsData.score_breakdown[2].name}</p>
                                <p className='font-bold text-black text-lg'>{epsData.score_breakdown[2].value}%</p>
                            </div>
                        </div>
                        <div onClick={() => setBreakdownNum(4)} className={`${breakdownNum == 4 ? 'bg-[#327C96]' : 'bg-[#EBFAFF]'} ${breakdownNum == 4 ? 'text-white' : ' text-[#327C96]'} border-l-4 border-l-[#2BBD13] p-2 w-full flex justify-start items-center`}>
                            <img
                                urlEndpoint="https://assets.learntube.ai/files/"
                                src='https://assets.learntube.ai/files/Content_player/certificate.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1657958650750'
                                transformation={[{
                                    "height": "110",
                                    "width": "110",
                                }]}
                                className="h-6 mr-2"
                            />
                            <div className='font-semibold text-sm'>
                                <p>{epsData.score_breakdown[3].name}</p>
                                <p className='font-bold text-black text-lg'>{epsData.score_breakdown[3].value}%</p>
                            </div>
                        </div>
                    </div>
                    {breakdownNum == 3 &&
                        <div className='text-white bg-[#086788] p-2 rounded-lg' dangerouslySetInnerHTML={{ '__html': epsData.score_breakdown[2]?.breakdown_description?.pointer_text }}>
                        </div>
                    }
                    {breakdownNum == 4 &&
                        <div className='text-white bg-[#086788] p-2 rounded-lg'>
                            <div dangerouslySetInnerHTML={{ '__html': epsData.score_breakdown[3]?.breakdown_description?.pointer_text }}>
                            </div>
                            <div dangerouslySetInnerHTML={{ '__html': epsData.score_breakdown[3]?.breakdown_description?.supporting_text }}>
                            </div>
                        </div>
                    }
                    <div className='grid grid-cols-2 gap-2 gap-y-2 w-full my-1'>
                        <div onClick={() => setBreakdownNum(5)} className={`${breakdownNum == 5 ? 'bg-[#327C96]' : 'bg-[#EBFAFF]'} ${breakdownNum == 5 ? 'text-white' : ' text-[#327C96]'} border-l-4 border-l-[#2BBD13] p-2 w-full flex justify-start items-center`}>
                            <img
                                urlEndpoint="https://assets.learntube.ai/files/"
                                src='https://assets.learntube.ai/files/Profile-section/achievementsIcon.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667455945249'
                                transformation={[{
                                    "height": "110",
                                    "width": "110",
                                }]}
                                className="h-6 mr-2"
                            />
                            <div className='font-semibold text-sm'>
                                <p>{epsData.score_breakdown[4].name}</p>
                                <p className='font-bold text-black text-lg'>{epsData.score_breakdown[4].value}%</p>
                            </div>
                        </div>
                        <div onClick={() => setBreakdownNum(6)} className={`${breakdownNum == 6 ? 'bg-[#327C96]' : 'bg-[#EBFAFF]'} ${breakdownNum == 6 ? 'text-white' : ' text-[#327C96]'} border-l-4 border-l-[#2BBD13] p-2 w-full flex justify-start items-center`}>
                            <img
                                urlEndpoint="https://assets.learntube.ai/files/"
                                src='https://assets.learntube.ai/files/Profile-section/projectsIcon.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667297312967'
                                transformation={[{
                                    "height": "110",
                                    "width": "110",
                                }]}
                                className="h-6 mr-2"
                            />
                            <div className='font-semibold text-sm'>
                                <p>{epsData.score_breakdown[5].name}</p>
                                <p className='font-bold text-black text-lg'>{epsData.score_breakdown[5].value}%</p>
                            </div>
                        </div>
                    </div>
                    {breakdownNum == 5 &&
                        <div className='text-white bg-[#086788] p-2 rounded-lg' dangerouslySetInnerHTML={{ '__html': epsData.score_breakdown[4]?.breakdown_description?.pointer_text }}>
                        </div>
                    }
                    {breakdownNum == 6 &&
                        <div className='text-white bg-[#086788] p-2 rounded-lg'>
                            {epsData.score_breakdown[5]?.breakdown_description.map(item => (
                                <div dangerouslySetInnerHTML={{ '__html': item?.pointer_text }}>
                                </div>
                            ))}
                            <div dangerouslySetInnerHTML={{ '__html': epsData.score_breakdown[5]?.breakdown_description?.supporting_text }}>
                            </div>
                        </div>
                    }
                </div>
            </div>}
            <div className='my-3'>
                <h2 className='font-bold text-lg'>Experts Who Evaluated Your Profile</h2>
                <div className='grid grid-cols-2 gap-2 my-3'>
                    {expertsData.map(item => (
                        <div className='flex justify-start items-start w-full'>
                            <img src={item?.imgLink} alt="expert image" width={48} height={48} className='w-12 h-12 mr-2' />
                            <div className='text-sm'>
                                <p className='font-bold'>{item?.expert_name}</p>
                                <p className='text-gray-400 text-xs leading-tight my-1'>{item?.designation}</p>
                                {item?.isCompanyLogoPresent &&
                                    <div className='text-gray-400 w-full text-xs leading-tight flex justify-start items-center'>
                                        <p>at</p>
                                        <img
                                            urlEndpoint="https://assets.learntube.ai/files/"
                                            src={'https://assets.learntube.ai/files/Profile-section/amazonlogo.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1668512288752'}
                                            transformation={[{
                                                "height": "110",
                                                "width": "110",
                                            }]}
                                            className="h-4 ml-2"
                                        />
                                    </div>
                                }
                                <p className='text-gray-400 text-supertiny leading-tight'>{item?.subtext}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className='w-full overflow-x-hidden'>
                <h2 className='font-bold text-lg'>How To Increase Score?</h2>
                <Slider {...settings}>
                    {/* <div className='flex justify-between items-center w-[30rem] overflow-x-auto'> */}
                    {boostData?.map(item => (
                        <div className='flex pr-3 cursor-pointer'>
                            <div className={`relative w-full border-2 flex flex-col justify-center items-center mx-2 rounded-lg p-2`} style={{ background: activeBoost == item.id ? item.color : 'white' }} onClick={() => {
                                setActiveBoost(item?.id)
                                setPlansColor(item?.color)
                                setPlansValue(item?.percentage)
                                trackBooster(item?.id)
                                // Mixpanel.track(Constants.Mixpanel)
                            }
                            }>
                                <img
                                    urlEndpoint="https://assets.learntube.ai/files/"
                                    src={item?.imageLink}
                                    transformation={[{
                                        "height": "110",
                                        "width": "110",
                                    }]}
                                    className="h-10 mr-2"
                                />
                                {item?.id !== 4 ? <p className={`font-semibold`} style={{ color: activeBoost !== item?.id ? item?.color : 'white' }}>Boost to</p> : <p className={`font-semibold`} style={{ color: activeBoost !== item?.id ? item?.color : 'white' }}>Learn till</p>}
                                <p className='font-bold text-xl' style={{ color: activeBoost !== item?.id ? item?.color : 'white' }}>{item?.percentage}%</p>
                                     { roleMapping[item?.type] === user_plan &&
                                           <div className="absolute top-0 right-0 text-supertiny md:text-sm p-1 text-white bg-[#54D15A] rounded-tr-lg rounded-bl-lg">Active</div>
                
                                }
                            </div>
                        </div>
                    ))}
                    {/* </div> */}
                </Slider>
            </div >
            <div className='text-white my-2 rounded-lg p-2' style={{ background: boostData.find(item => item?.id == activeBoost).color }}>
                {boostData.find(item => item?.id == activeBoost).type !== 'LearnTube Basic' ?
                    <p>With <span className='font-semibold'>{boostData.find(item => item?.id == activeBoost).type}</span> Plan <FontAwesomeIcon icon={faClock} /> in {boostData.find(item => item?.id == activeBoost).days} Days</p>
                    :
                    <p>Complete these missing skills to increase your score</p>
                }
                {boostDetails && boostDetails?.map(item =>
                (
                    <div className='my-2'>
                        <div className='flex justify-start items-center'>
                            {boostData.find(item => item?.id == activeBoost).type !== 'LearnTube Basic' ?
                                <img
                                    urlEndpoint="https://assets.learntube.ai/files/"
                                    src='https://assets.learntube.ai/files/Profile-section/check.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667992527311'
                                    transformation={[{
                                        "height": "110",
                                        "width": "110",
                                    }]}
                                    className="h-7 mr-2"
                                />
                                :
                                <img
                                    urlEndpoint="https://assets.learntube.ai/files/"
                                    src='https://assets.learntube.ai/files/Profile-section/boxempty.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1668510980115'
                                    transformation={[{
                                        "height": "110",
                                        "width": "110",
                                    }]}
                                    className="h-7 mr-2"
                                />
                            }
                            <p>{item?.name}: <span className='font-semibold'>+{item?.value}%</span></p>
                            {item.is_collapsible ?
                                collapseSubpoints ?
                                    <FontAwesomeIcon icon={faAngleUp} className={`ml-2 bg-white w-3 h-3 p-1 rounded-full cursor-pointer`} style={{ color: boostData.find(item => item?.id == activeBoost).color }} onClick={() => setCollapseSubpoints(prev => !prev)} /> : <FontAwesomeIcon icon={faAngleDown} className={`ml-2 bg-white w-3 h-3 p-1 rounded-full cursor-pointer`} style={{ color: boostData.find(item => item?.id == activeBoost).color }} onClick={() => setCollapseSubpoints(prev => !prev)} /> : null}
                        </div>
                        {(item?.is_collapsible && collapseSubpoints) && item?.collapsible_list.map(item => (
                            <div className='flex justify-start items-start ml-9 my-1.5 text-sm'>
                                {boostData.find(item => item?.id == activeBoost).type !== 'LearnTube Basic' ?
                                    <img
                                        urlEndpoint="https://assets.learntube.ai/files/"
                                        src='https://assets.learntube.ai/files/Profile-section/check.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667992527311'
                                        transformation={[{
                                            "height": "110",
                                            "width": "110",
                                        }]}
                                        className="h-5 mr-2"
                                    />
                                    :
                                    <img
                                        urlEndpoint="https://assets.learntube.ai/files/"
                                        src='https://assets.learntube.ai/files/Profile-section/boxempty.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1668510980115'
                                        transformation={[{
                                            "height": "110",
                                            "width": "110",
                                        }]}
                                        className="h-5 mr-2"
                                    />
                                }
                                <p>{item?.name}: <span className='font-semibold'>+{item?.value}%</span></p>
                            </div>
                        ))}
                    </div>
                ))}
                {subtextBoostDetails?.find(item => item?.id == activeBoost) && <div className='relative rounded-lg p-2'>
                    <p>{user_name?.split(" ")?.[0]} {subtextBoostDetails?.find(item => item?.id == activeBoost).heading[0]}<span className='mx-1 font-semibold'>{boostData.find(item => item?.id == activeBoost).percentage}%</span>{subtextBoostDetails.find(item => item?.id == activeBoost).heading[1]}:</p>
                    {subtextBoostDetails?.find(item => item?.id == activeBoost)?.subpoints.map(item => (
                        item.isVisible &&
                        <div className='my-1'>
                            <div className='flex justify-start items-start'>
                                <span className='mr-1'>•</span>
                                <p dangerouslySetInnerHTML={{ '__html': item?.text }}></p>
                            </div>
                            {item.imgLink && <img
                                urlEndpoint="https://assets.learntube.ai/files/"
                                src={item?.imgLink}
                                transformation={[{
                                    "height": "110",
                                    "width": "110",
                                }]}
                                className="h-7 mr-2"
                            />}
                        </div>
                    ))}
                    <div className='absolute top-0 left-0 rounded-lg w-full h-full bg-white opacity-20'></div>
                </div>}
            </div>
            {activeBoost !== 4 && <div className='bg-white fixed bottom-0 z-[9999999] w-full left-0 flex flex-col justify-center items-center shadow-2xl'>
                <button className='text-white font-semibold text-lg bg-gradient-to-r from-[#F59E0B] to-[#FFCE31] p-2 rounded-lg my-2 w-[14rem]' onClick={() => navigate('/pricing')}>{roleMapping[boostData?.find(item => item?.id == activeBoost)?.type] === user_plan ? 'Boosted to' : 'Start Boost'}  {boostData.find(item => item?.id == activeBoost)?.percentage}%</button>
               { !(roleMapping[boostData?.find(item => item?.id == activeBoost)?.type] === user_plan) && <p>only <span className='font-bold'>{boostData.find(item => item?.id == activeBoost)?.seatsLeft}</span> Seats left!</p>}
            </div>}
        </div >
    )
}