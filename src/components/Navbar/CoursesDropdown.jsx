// import React, { useEffect, useState } from 'react'
// import Dropdown from "react-multilevel-dropdown";
// import { faCaretRight, faScrewdriverWrench } from '@fortawesome/free-solid-svg-icons';
// import { useDispatch, useSelector } from 'react-redux';
// import { getAllSkills, getAllSkillsForDropDown, getAllMSkillsForDropDown } from '../../redux/actions/skills';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { Link, useNavigate } from "react-router-dom";
// import { getAllCourses } from '../../redux/actions/courses';
// import { Mixpanel } from '../../config/Mixpanel';
// import Constants from '../../common/constants';

// const CoursesDropdown = () => {
//     const dispatch = useDispatch();
//     const navigate = useNavigate();
//     const [allCourses, setAllCourses] = useState([]);
//     const [skills, setSkills] = useState(null);
//     const [mSkills, setMSkills] = useState(null);

//     const email = useSelector(store => store?.profileDetails?.email)

//     useEffect(() => {
//         dispatch(getAllCourses(res => {
//             setAllCourses(res);
//         }));
//     }, [])

//     const handleSkillClick = (e) => {
//         e.stopPropagation();
//         Mixpanel.track(Constants.Mixpanel.DROPDOWN_SKILL_CLICK, {
//             distinct_id: email
//         })
//     }

//     const handleMSkillClick = (e) => {
//         e.stopPropagation();
//         // Mixpanel.track(Constants.Mixpanel.DROPDOWN_SKILL_CLICK, {
//         //     distinct_id: email
//         // })

//         // to be changed for mskills
//     }

//     const handleCourseClick = (e) => {
//         e.stopPropagation();
//         Mixpanel.track(Constants.Mixpanel.DROPDOWN_COURSE_CLICK, {
//             distinct_id: email
//         })
//     }

//     return (
//         <Dropdown className="px-3 py-1.5 border-2 border-gray-400 shadow-sm rounded font-semibold hover:shadow-lg" title="All Categories" position="right">
//             {allCourses.map((course, idx) => (
//                 <Dropdown.Item
//                     key={idx}
//                     className="w-80 p-5"
//                     onMouseEnter={() => {
//                         if (skills?.[course?.course_slug]?.length === 0 || !skills || !skills?.[course?.course_slug]) {
//                             dispatch(getAllSkillsForDropDown(course?.course_slug, (res) => {
//                                 setSkills({
//                                     ...skills,
//                                     [course.course_slug]: res
//                                 });
//                             }))
//                         }
//                     }}
//                     onClick={handleCourseClick}
//                 //! NOT required since stored in state if already hovered
//                 // onMouseLeave={() => setSkills(
//                 //     {
//                 //         ...skills,
//                 //         [course.course_slug]: []
//                 //     })}
//                 >
//                     <span className='inline-flex gap-1 text-md ' onClick={(e) => navigate(`/${course.course_slug}`, { replace: true })}>
//                         <img src={course?.course_icon?.url} alt="Course Icon" className='w-5 h-5' />
//                         {course["course-name"].replace("Course", "")}
//                         <FontAwesomeIcon className='mt-1' icon={faCaretRight} />
//                     </span>
//                     {
//                         skills?.[course?.course_slug]?.length > 0 ?
//                             <Dropdown.Submenu className='w-fit' position="right" >
//                                 {skills?.[course?.course_slug]?.map((skill_item, idx) =>
//                                 (<Link onClick={handleSkillClick} key={idx} to={`/${course.course_slug}/${skill_item?.["skill_slug"]}`}>
//                                     <Dropdown.Item
//                                         onMouseEnter={() => {
//                                             if (mSkills?.[skill_item?.skill_slug]?.length === 0 || !mSkills || !mSkills?.[skill_item?.skill_slug]) {
//                                                 dispatch(getAllMSkillsForDropDown(skill_item?.skill_slug, (res) => {
//                                                     setMSkills({
//                                                         ...mSkills,
//                                                         [skill_item.skill_slug]: res
//                                                     });
//                                                 }))
//                                             }
//                                         }}
//                                     >
//                                         {skill_item?.["skill-name"]}
//                                         <FontAwesomeIcon className='ml-1' icon={faCaretRight} />
//                                         {
//                                             mSkills?.[skill_item?.skill_slug]?.length > 0 ?
//                                                 <Dropdown.Submenu className='w-fit' position="right" >
//                                                     {mSkills?.[skill_item?.skill_slug]?.map((mskill_item, idx) =>
//                                                     (<Link onClick={handleMSkillClick} key={mskill_item?.mskill_slug} to={`/${course.course_slug}/${skill_item?.["skill_slug"]}/${mskill_item?.mskill_slug}/${mskill_item?.first_lesson ? mskill_item?.first_lesson[0]?.id : '..'}`}>
//                                                         <Dropdown.Item>
//                                                             {mskill_item?.["mSkill-name"]}
//                                                         </Dropdown.Item>
//                                                     </Link>
//                                                     ))}
//                                                 </Dropdown.Submenu>
//                                                 :
//                                                 <Dropdown.Submenu position="right" className='w-56 '>
//                                                     <Dropdown.Item>
//                                                         <span className='inline-flex gap-2 animate-pulse'>
//                                                             Loading MSkills...
//                                                             <FontAwesomeIcon className='mt-1' icon={faScrewdriverWrench} />
//                                                         </span>
//                                                     </Dropdown.Item>
//                                                 </Dropdown.Submenu>
//                                         }
//                                     </Dropdown.Item>
//                                 </Link>
//                                 ))}
//                             </Dropdown.Submenu>
//                             :
//                             <Dropdown.Submenu position="right" className='w-56 '>
//                                 <Dropdown.Item>
//                                     <span className='inline-flex gap-2 animate-pulse'>
//                                         Loading Skills...
//                                         <FontAwesomeIcon className='mt-1' icon={faScrewdriverWrench} />
//                                     </span>
//                                 </Dropdown.Item>
//                             </Dropdown.Submenu>
//                     }
//                 </Dropdown.Item>
//             ))}
//         </Dropdown>
//     );
// }

// export default CoursesDropdown;