//! Not being used
// import { useDispatch } from "react-redux";
// import { Link } from "react-router-dom";
// import { SET_SEARCH_RESULTS } from "../../redux/actions/types";

// const SearchResultsSection = ({ searchResults }) => {
//     const { searchString, skills, mskills } = searchResults;
//     const dispatch = useDispatch();

//     const clearSearchResults = (e) => {
//         dispatch({
//             type: SET_SEARCH_RESULTS,
//             payload: { searchString: null, mskills: [], courses: [], skills: [] }
//         });
//     }

//     const getSkillNameForMSkill = (skill_slug) => {
//         for (let i = 0; i < skills.length; i++) {
//             if (skills[i]["id"] === skill_slug) {
//                 return skills[i]["skill-name"];
//             }
//         }

//         return null;
//     }
//     if (searchString) {
//         return (
//             <div className="mx-1">
//                 <h1 className="mt-6 md:mt-10 font-bold text-md md:text-2xl rounded-lg">Search Results For <span className="italic">"{searchString}</span>" <span className="md:text-sm font-normal">({skills.length + mskills.length} results)</span>
//                 </h1>
//                 <div onClick={clearSearchResults} className="text-red-400 flex mt-2 justify-start text-md underline md:cursor-pointer">Clear Search</div>
//                 {(skills?.length > 0 || mskills?.length > 0) ?
//                     <div className="w-full px-1 md:px-2 bg-neutral-100">
//                         {skills?.length > 0 && <h2 className="md:ml-3 font-bold text-sm md:text-2xl text-left mt-1 mb-2 md:mt-2 underline underline-offset-2 md:underline-offset-4">Skills</h2>}
//                         <div className="grid grid-cols-2 md:grid-cols-3 justify-center">
//                             {
//                                 skills && skills?.map((skill_item, idx) => (
//                                     <Link className="max-w-sm h-fit" key={idx} replace={true} to={`/${skill_item["course_slug"]}/${skill_item["id"]}`}>
//                                         <div key={idx} className="p-1 md:p-3 m-1 md:m-4 h-24 md:h-42 relative bg-white rounded-lg border border-gray-200 shadow-md cursor-pointer hover:border-2 hover:border-teal-600 transform hover:scale-105">
//                                             <h5 className="text-sm md:text-lg p-1 bg-teal-500 rounded font-semibold tracking-tight text-white">{skill_item["skill-name"]}</h5>
//                                             <div className="my-1 w-fit text-supertiny rounded-full border-2 border-teal-500 text-black font-bold p-1.5 text-center">{skill_item["course-name"].replace("Course", "")}</div>
//                                         </div>
//                                     </Link>
//                                 ))
//                             }
//                         </div>

//                         <hr />
//                         {mskills?.length > 0 && <h2 className="md:ml-3 font-bold text-sm md:text-2xl text-left mt-1 mb-2 md:mt-2 underline underline-offset-2 md:underline-offset-4">Micro-Skills</h2>}
//                         <div className="grid grid-cols-2 md:grid-cols-3 justify-center">
//                             {
//                                 mskills && mskills?.map((mskill_item, idx) => (
//                                     <Link className="max-w-sm h-fit" key={idx} to={`/${mskill_item["course_slug"]}/${mskill_item["skill_slug"]}/${mskill_item.mskill_slug}`} replace={true}>
//                                         <div className="p-1 md:p-3 m-1 md:m-4 h-36 md:h-42 relative bg-white rounded-lg border border-gray-200 shadow-md cursor-pointer hover:border-2 hover:border-teal-600 transform hover:scale-105">
//                                             <h5 className="text-sm md:text-lg p-1 bg-teal-500 rounded font-semibold tracking-tight text-white">{mskill_item["mSkill-name"]}</h5>
//                                             <div className="inline-flex my-1 md:my-2 gap-1 md:gap-2">
//                                                 <span className="w-fit text-supertiny rounded-full border-2 border-teal-500 text-black font-bold p-1.5 text-center">{mskill_item["course-name"].replace("Course", "")}</span>
//                                                 {getSkillNameForMSkill(mskill_item["skill_slug"]) && <span className="w-fit text-supertiny rounded-full border-2 border-orange-500 text-black font-bold p-1.5 text-center">{getSkillNameForMSkill(mskill_item["skill_slug"])}</span>}
//                                             </div>
//                                         </div>
//                                     </Link>
//                                 ))
//                             }
//                         </div>
//                         <hr />
//                     </div>
//                     : <h2 className="text-md font-semibold">No Results To Show</h2>
//                 }
//             </div>
//         );
//     } else {
//         return <div></div>
//     }
// }

// export default SearchResultsSection;
// //<Link className="w-1/4 max-h-32" key={idx} to={`/${skill_item["course_slug"]}/${skill_item.skill_slug}`}>