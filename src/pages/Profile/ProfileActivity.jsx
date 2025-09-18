import { useEffect, useState } from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { useDispatch, useSelector } from 'react-redux';
import { getUserEnrolledSkills } from '../../redux/actions/profileDetails';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';

export default function ProfileActivity() {

    const [coursesEnrolled, setCoursesEnrolled] = useState([])
    const dispatch = useDispatch()
    const user_id = useSelector(store => store?.profileDetails?.id)
    const userEnrolledSkills = useSelector((store) => store?.courses?.enrolledSkills)

    const mysettings = {
        dots: false,
        slidesToShow: 3,
        rows: 1,
        speed: 300,
        cssEase: "linear",
        infinite: false,
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 3,
                    arrows: true
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 2,
                    swipeToSlide: true,
                    arrows: false,
                }
            }
        ]
    };

    useEffect(() => {
        dispatch(getUserEnrolledSkills(user_id))
        setCoursesEnrolled(userEnrolledSkills)
    }, [userEnrolledSkills])

    return (
        <div className="w-full flex flex-col justify-start items-start rounded shadow-lg p-4 md:w-11/12">
            <h2 className="font-bold text-xl mb-4 text-slate-400 md:text-2xl md:self-center">Courses Enrolled - {coursesEnrolled?.length}</h2>
            <div className='w-full md:w-full md:px-8'>
                <Slider {...mysettings}>
                    {coursesEnrolled && coursesEnrolled?.map(item => (
                        <Link to={`/${item?.course_slug}/${item?.skill_slug}`} className="w-40 h-60  flex flex-col justify-between items-center bg-slate-100 p-2 rounded md:h-80 cursor-pointer">
                            <div className='w-full h-full'>
                                <img src={item.skill_thumbnail} alt="skill thumbnail"  className='w-full h-3/5 object-cover' />
                                <div className='w-full h-2/5 flex justify-evenly items-center'>
                                    <p className='font-semibold text-xs md:text-base'>{item['skill-name']}</p>
                                    <div className='w-8 h-8 md:w-12 md:h-12'>
                                        <CircularProgressbar value={item?.progress} text={`${item?.progress}%`} strokeWidth={9} styles={buildStyles({
                                            textSize: '30px',
                                            pathTransitionDuration: 0.5,
                                            // Colors
                                            pathColor: `#68DF5B`,
                                            textColor: '#000',
                                            trailColor: '#fff',
                                        })} />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </Slider>
            </div>
        </div >
    )
}