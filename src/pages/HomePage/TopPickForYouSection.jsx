import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getOurTopPic } from "../../redux/actions/skills";
import { useNavigate } from "react-router-dom";
import Constants from "../../common/constants";
import { Mixpanel } from "../../config/Mixpanel";
import Slider from 'react-slick';
import './index.css'

const TopPickForYouSection = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const email = useSelector((store) => store?.profileDetails?.email);

    const [skill, setSkill] = useState([]);

    useEffect(() => {
        dispatch(getOurTopPic((successObj) => {
            setSkill(successObj);
        }));
    }, []);

    const handleClick = (e, skill) => {
        Mixpanel.track(Constants.Mixpanel.OUR_TOP_PICK_CLICK, { distinct_id: email });
        navigate(`/${skill?.course_slug}/${skill?.skill_slug}`);
    }

    const settings = {
        dots: true,
        slidesToShow: 1,
        rows: 1,
        speed: 300,
        infinite: true,
        arrows: true,
        autoplay: true,
        autoplaySpeed: 4000,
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

    return (
        <>
            {skill &&
                <>
                    <h2 className="font-bold text-lg md:text-2xl -ml-1 md:ml-0 mt-9 md:mt-16">Our Top Picks</h2>
                <div className="rounded-lg md:hover:shadow-2xl mt-2 mb-20 basedonYoursearch-box-shadow" >
                        <Slider {...settings}>
                            {skill?.map(item => (
                                <div onClick={(e) => handleClick(e, item)} className="p-2 py-3 w-full flex h-40 md:h-full flex-col cursor-pointer">
                                    {/* <div className="h-56 md:h-auto md:w-56 flex-none rounded-t text-center overflow-hidden bg-white flex justify-center" title="Skill">
                        <object type="image/svg+xml" data="/stocksvgs/graphicDesign.svg" className="h-56 w-36 m-3">
                        </object>
                        </div>
                        <div className="bg-gradient-to-br from-green-200 via-green-300 to-blue-500 bg-teal-500 p-5 flex flex-col justify-between leading-normal w-full">
                        <div className="mb-8">
                    <div className="text-black font-bold text-xl">{skill['skill-name']}</div>
                    <p className="text-gray-700 font-bold mb-2">{skill['course-name']}</p>
                    <div className="flex flex-col md:flex-row gap-2 text-sm font-medium">
                    <p className="text-black">{skill.mskillCount} Micro-Skills</p>
                    <p className="font-bold text-black hidden md:block">&middot;</p>
                    <p className="text-black">{skill.lessonCount} Lessons</p>
                    <p className="font-bold text-black hidden md:block">&middot;</p>
                    <p className="text-black">Certificate Of Completion</p>
                    </div>
                                </div>
                                <p className="text-black text-xs font-bold">Updated {(new Date(skill?.lastUpdated)).toLocaleString().slice(0, 9)}</p>
                            </div> */}
                                    <div className="w-full flex justify-between rounded-lg items-center md:justify-start md:p-3" >
                                        <img src={item?.course_icon?.url} alt="course icon" className="w-20 h-20 rounded-lg bg-cn_green p-4 md:w-32 md:h-32"  width={window.innerWidth > 758 ? '128px': '80px'}
                                height={window.innerWidth > 758 ? '128px': '80px'}/>
                                        <div className="flex flex-col justify-between items-left md:mx-8 text-left w-80 md:w-full pl-3">
                                            <p className="text-sm md:text-lg font-semibold my-1">{item['course-name']}</p>
                                            <h2 className="text-lg md:text-2xl font-bold my-1">{item['skill-name']}</h2>
                                            <div className="flex justify-between items-center text-supertiny md:text-base w-full my-2">
                                                <ul className="flex justify-between items-center text-supertiny md:text-base md:w-3/5 w-full my-2">
                                                    <li>• {item['mskillCount']} Micro Skills</li>
                                                    <li>• {item['lessonCount']} Lessons</li>
                                                    <li>• Certificate of Completion</li>
                                                    {/* <div className="w-auto ml-6 md:flex justify-center items-center my-2 hidden"> */}
                                                    {/* </div> */}
                                                </ul>
                                                <button className="bg-[#FDBF48] text-black px-12 py-2 text-lg rounded font-bold shadow-xl md:block hidden">Enroll Now</button>
                                            </div>
                                        </div>

                                    </div>
                                    <div className="w-full flex justify-center items-center my-2 md:hidden">
                                        <button className="bg-[#FDBF48] text-black px-12 py-1 rounded font-bold">Enroll Now</button>
                                    </div>
                                </div>
                            ))
                            }
                        </Slider>
                    </div>
                </>
            }
        </>
    );
}

export default TopPickForYouSection;