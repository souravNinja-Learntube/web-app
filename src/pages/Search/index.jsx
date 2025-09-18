import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { SET_SEARCH_RESULTS } from "../../redux/actions/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowCircleLeft } from "@fortawesome/free-solid-svg-icons";
import ReactPixel from 'react-facebook-pixel';
import { useEffect, useState } from "react";
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { Dialog } from '@headlessui/react';
import { toast } from 'react-toastify';
import { requestNewCourse } from '../../redux/actions/userActivity';
import CoursesTabs from '../HomePage/CoursesTabs';
import SandClock from '../MSkillsPage/assets/SandClock.svg';

const SearchResultsSection = ({ }) => {
    const searchResults = useSelector(store => store?.search?.searchResults);
    const { searchString, skills, mskills, lessons } = searchResults;
    const [openModal, setOpenModal] = useState(false)

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const user_name = useSelector(store => store?.profileDetails?.name)
    const email = useSelector(store => store?.profileDetails?.email)
    const phone_number = useSelector(store => store?.profileDetails?.['phone-number'])
    const [details, setDetails] = useState({
        user_name,
        email,
        phone_number,
        course: "",
        description: ""
    })


    const clearSearchResults = (e) => {
        dispatch({
            type: SET_SEARCH_RESULTS,
            payload: { searchString: null, mskills: [], courses: [], skills: [] }
        });
        navigate("/", { replace: true });
    }

    const getSkillNameForMSkill = (skill_slug) => {
        for (let i = 0; i < skills.length; i++) {
            if (skills[i]["id"] === skill_slug) {
                return skills[i]["skill-name"];
            }
        }

        return null;
    }

    useEffect(() => {
        ReactPixel.pageView();
    }, []);

    function inputHandler(type, value) {
        switch (type) {
            case "name":
                setDetails(prev => ({ ...prev, user_name: value }))
                break;
            case "course":
                setDetails(prev => ({ ...prev, course: value }))
                break;
            case "phone":
                setDetails(prev => ({ ...prev, phone_number: value }))
                break;
            case "email":
                setDetails(prev => ({ ...prev, email: value }))
                break;
            case "description":
                setDetails(prev => ({ ...prev, description: value }))
                break;
            default:
                break;
        }
    }

    async function requestFormHandler() {
        if (details.user_name && details.course && details.email && details.phone_number) {

            const data = {
                name: details.user_name,
                course_required: details.course,
                email: details.email,
                phone_no: details.phone_number,
                course_description: details.description
            }

            dispatch(requestNewCourse(data, successObj => {
                toast.success("Thank You For The suggestion!")
                setOpenModal(false)
                setDetails({
                    user_name,
                    email,
                    phone_number,
                    course: "",
                    description: ""
                })
            }, errObj => {
                toast.error("Something Went Wrong, Try Again Later")
                setOpenModal(false)
                setDetails({
                    user_name,
                    email,
                    phone_number,
                    course: "",
                    description: ""
                })
            }))
        }
    }

    const getHighResThumbnail = (str) => {
        return str.replace('default.jpg', 'maxresdefault.jpg');
    }

    const timer = (time) => {
        let minutes = Math.ceil(time/60)
        let minutesstr = minutes <= 9 ? `0${minutes}` : `${minutes}`
        
        return <span>{minutesstr} min</span>
    }

    if (searchString) {
        return (
            <div className="container overflow-x-hidden min-h-screen mx-auto py-2">
                <div className="mx-1">
                    <div onClick={clearSearchResults} className="flex flex-row text-black w-fit text-sm font-bold border-2 cursor-pointer border-black rounded py-2 px-2 bg-white md:flex">
                        <FontAwesomeIcon icon={faArrowCircleLeft} />
                        <p className="px-2">Back</p>
                    </div>
                    <h1 className="mt-6 mx-2 md:mt-10 font-bold text-md md:text-2xl rounded-lg">Search Results For <span className="italic">"{searchString}</span>" <span className="md:text-sm font-normal">({skills.length + mskills.length + lessons.length} results)</span>
                    </h1>
                    {(skills?.length > 0 || mskills?.length > 0 || lessons.length > 0) ?
                        <div className="w-full px-1 md:px-2 bg-neutral-100">
                            {skills?.length > 0 && <h2 className="md:ml-3 font-bold text-sm md:text-2xl text-left mt-1 mb-2 md:mt-2 md:pt-3 underline underline-offset-2 md:underline-offset-4">Skills</h2>}
                            <div className="grid grid-cols-2 md:grid-cols-3 justify-center">
                                {
                                    skills && skills?.map((skill_item, idx) => (
                                        <Link className="max-w-sm h-fit" key={idx} to={`/${skill_item["course_slug"]}/${skill_item["skill_slug"]}`} replace>
                                            <div key={idx} className="p-1 md:p-3 m-1 md:m-4 h-24 md:h-40 relative bg-white rounded-lg border border-gray-200 shadow-md cursor-pointer hover:border-2 hover:border-teal-600 transform hover:scale-105">
                                                <h5 className="text-sm md:text-lg p-1 bg-teal-500 rounded font-semibold tracking-tight text-white line-clamp-2 md:line-clamp-none">{skill_item["skill-name"]}</h5>
                                                <div className="my-1 w-fit text-supertiny rounded-full border-2 border-teal-500 text-black font-bold p-1.5 text-center">{skill_item["course-name"].replace("Course", "")}</div>
                                            </div>
                                        </Link>
                                    ))
                                }
                            </div>
                            <hr />
                            {mskills?.length > 0 && <h2 className="md:ml-3 font-bold text-sm md:text-2xl text-left mt-1 mb-2 md:mt-2 underline underline-offset-2 md:underline-offset-4">Micro-Skills</h2>}
                            <div className="grid grid-cols-2 md:grid-cols-3 justify-center">
                                {
                                    mskills && mskills?.map((mskill_item, idx) => (
                                        <Link className="max-w-sm h-fit" key={idx} to={`/${mskill_item["course_slug"]}/${mskill_item["skill_slug"]}/${mskill_item.mskill_slug}/${mskill_item.first_lesson?.id}`} replace>
                                            <div className="p-1 md:p-3 m-1 md:m-4 h-24 md:h-40 relative bg-white rounded-lg border border-gray-200 shadow-md cursor-pointer hover:border-2 hover:border-teal-600 transform hover:scale-105">
                                                <h5 className="text-sm md:text-lg p-1 bg-teal-500 rounded font-semibold tracking-tight text-white line-clamp-2 md:line-clamp-none">{mskill_item["mSkill-name"]}</h5>
                                                <div className="inline-flex my-1 md:my-2 gap-1 md:gap-2">
                                                    <span className="w-fit text-supertiny rounded-full border-2 border-teal-500 text-black font-bold p-1.5 text-center line-clamp-2 md:line-clamp-none">{mskill_item["course-name"].replace("Course", "")}</span>
                                                    {getSkillNameForMSkill(mskill_item["skill_slug"]) && <span className="w-fit text-supertiny rounded-full border-2 border-orange-500 text-black font-bold p-1.5 text-center">{getSkillNameForMSkill(mskill_item["skill_slug"])}</span>}
                                                </div>
                                            </div>
                                        </Link>
                                    ))
                                }
                            </div>
                            <hr />
                            <div className="w-full px-1 md:px-2 bg-neutral-100">
                        {lessons?.length > 0 && <h2 className="md:ml-3 font-bold text-sm md:text-2xl text-left mt-1 mb-2 md:mt-2 md:pt-3 underline underline-offset-2 md:underline-offset-4">Lessons</h2>}
                        <div className="grid grid-cols-2 md:grid-cols-4 justify-center items-center gap-3 md:gap-10 px-1">
                            {
                                lessons.map((lesson_item, idx) => (
                                    <Link className="hover:border-teal-500 border-2 rounded-lg bg-white" to={`/${lesson_item['course_slug']}/${lesson_item['skill_slug']}/${lesson_item['mskill_slug']}/${lesson_item[`id`]}`} key={idx} replace>
                                        <div className="cursor-pointer p-1">
                                            <img className="object-cover w-full h-24 shadow-lg" alt="lesson thumbnail" src={getHighResThumbnail(lesson_item["lesson_videoThumbnail"])}></img>
                                            <h5 className="w-full font-bold text-sm md:text-lg truncate">{lesson_item['lesson-name']}</h5>
                                            <h6 className="w-full text-sm md:text-md truncate">{lesson_item['lesson-description']}</h6>
                                            <div className="flex flex-row justify-between gap-2">
                                                <div className="my-1 w-fit text-supertiny truncate rounded-full border-2 border-teal-500 text-black font-bold p-1.5 text-center">{lesson_item['parentSkill']["course-name"].replace("Course", "")}</div>
                                                <div className="hidden md:flex flex-row text-xs justify-center items-center">
                                                    <img src={SandClock} alt="time" className='w-2 mr-[2px]' />
                                                    {/* <span className={`ml-1 text-xs`}>{lesson_item['video_duration']}</span> */}
                                                    {timer(lesson_item['video_duration'])}
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))
                            }
                        </div>
                    </div>
                        </div>
                        :
                        <div className="flex flex-col mx-3">
                            <h2 className="text-md font-semibold">
                                <FontAwesomeIcon icon={faSearch} className="" size="3xl mr-3" />
                                No Results To Show</h2>
                            <ol className="ml-3 mt-8 list-disc text-xs md:text-md">
                                <li>Please ensure you have spelled correctly</li>
                                <li>Try different or less specific keywords</li>
                            </ol>
                            <div className='mt-20 flex py-4 mb-6 flex-col md:flex-row justify-between items-center md:py-8 mx-6 md:px-20 md:text-left border-t-2 border-b-2 border-gray-800'>
                                <div className='md:mb-0 mb-4'>
                                    <h2 className='md:text-xl text-lg font-bold mb-2'>Looking for something specific?</h2>
                                    <h5 className='md:text-sm text-xs'>Help Us Create The Best Course For You!</h5>
                                </div>
                                <button className='border-2 md:px-4 md:py-3 px-4 py-2 rounded hover:bg-gray-100' onClick={() => setOpenModal(true)}>
                                    Request a Course
                                </button>
                            </div>
                        </div>
                    }
                    
                </div>
                <h1 className="font-bold text-lg md:text-2xl ml-1 mt-9 md:mt-5">Look Up Skills</h1>
                <CoursesTabs />
                <div className="mb-10"></div>
                <Dialog open={openModal} onClose={() => setOpenModal(false)}
                    as="div"
                    className="fixed inset-0 z-10 overflow-y-auto flex md:justify-start md:mt-20 justify-center flex-col items-center text-black">
                    <Dialog.Overlay className="fixed inset-0 bg-black opacity-70 z-10" />
                    <Dialog.Title />
                    <Dialog.Description />
                    <div className='bg-white z-10 md:w-1/3 md:h-4/5 w-5/6 h-5/6 rounded flex flex-col justify-between py-4 px-4 items-center md:p-4 text-center shadow-2xl'>
                        <h2 className='font-bold text-xl'>Request A New Course</h2>
                        <form action="" className='w-full'>
                            <div className='flex flex-col justify-between items-start my-2'>
                                <label htmlFor="name" className='text-sm my-1'>Name<sup className='text-red-500'>*</sup></label>
                                <input required value={details.user_name} type="text" name="name" id="" className='bg-slate-100 px-2 py-1 rounded text-sm w-full' onChange={(e) => inputHandler("name", e.target.value)} />
                            </div>
                            <div className='flex flex-col justify-between items-start my-2'>
                                <label htmlFor="course" className='text-sm my-1'>Course Required<sup className='text-red-500'>*</sup></label>
                                <input required type="text" name="course" id="" className='bg-slate-100 px-2 py-1 rounded text-sm w-full' onChange={(e) => inputHandler("course", e.target.value)} />
                            </div>
                            <div className='flex flex-col justify-between items-start my-2'>
                                <label htmlFor="phone" className='text-sm my-1'>Contact No.<sup className='text-red-500'>*</sup></label>
                                <input required value={details.phone_number} type="text" name="phone" id="" className='bg-slate-100 px-2 py-1 rounded text-sm w-full' onChange={(e) => inputHandler("phone", e.target.value)} />
                            </div>
                            <div className='flex flex-col justify-between items-start my-2'>
                                <label htmlFor="email" className='text-sm my-1'>Email Id<sup className='text-red-500'>*</sup></label>
                                <input required value={details.email} type="text" name="email" id="" className='bg-slate-100 px-2 py-1 rounded text-sm w-full' onChange={(e) => inputHandler("email", e.target.value)} />
                            </div>
                            <div className='flex flex-col justify-between items-start my-2'>
                                <label htmlFor="desc" className='text-sm my-1'>Course Description</label>
                                <textarea required value={details.description} type="text" name="desc" id="" className='bg-slate-100 px-2 py-1 rounded text-sm w-full resize-none' onChange={(e) => inputHandler("description", e.target.value)} rows={2} />
                            </div>
                        </form>
                        <div className='flex justify-between items-center w-full md:w-2/3 px-4'>
                            <button onClick={() => requestFormHandler()} className="bg-cn_green text-white px-3 py-2 rounded font-bold" >Request</button>
                            <button onClick={() => setOpenModal(false)} className="border-2 border-cn_green text-cn_green px-3 py-2 rounded font-bold">Cancel</button>
                        </div>
                    </div>

                </Dialog>
            </div>
        );
    } else {
        return <div className="container min-h-screen content-center">
            <p className="text-sm text-black mt-4 font-semibold">Loading results...</p>
        </div>
    }
}

export default SearchResultsSection;
//<Link className="w-1/4 max-h-32" key={idx} to={`/${skill_item["course_slug"]}/${skill_item.skill_slug}`}>