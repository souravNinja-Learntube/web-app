import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getCoursesToGetYouStarted } from "../../redux/actions/courses";
import { Link } from "react-router-dom";
import { Mixpanel } from "../../config/Mixpanel";
import Constants from "../../common/constants";
import './index.css'

const GetStartedCourses = () => {

    const dispatch = useDispatch();
    const [courses, setCourses] = useState([]);
    const email = useSelector((store) => store?.profileDetails?.email);

    const colors = ['bg-yellow-200', 'bg-indigo-400', 'bg-purple-200', 'bg-blue-300'];

    useEffect(() => {
        dispatch(getCoursesToGetYouStarted((successObj) => {
            setCourses(successObj);
        }));
    }, []);

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 text-black md:grid-rows-1 md:h-80">
            {courses && courses.map((course, idx) => (
                <Link key={idx} to={`/${course.course_slug}`}
                    className={`basedonYoursearch-box-shadow rounded-xl px-4 py-8 md:px-5 md:py-12 gap-6 md:gap-24 flex flex-col items-center ${colors[idx]} m-3 transform hover:scale-110 transition duration-500 ease-in-out`} replace={true}
                    onClick={(e) => { Mixpanel.track(Constants.Mixpanel.COURSES_TO_GET_STARTED, { distinct_id: email }) }}
                >
                    <span className="text-4xl md:text-6xl">
                        <img width="70" height="70" src={course.course_icon.url} alt={course['coure-name']} />
                    </span>
                    <h1 className="text-lg md:text-xl text-center font-bold ">{course['course-name']}</h1>
                </Link>
            ))}
        </div>
    );
}

export default GetStartedCourses;