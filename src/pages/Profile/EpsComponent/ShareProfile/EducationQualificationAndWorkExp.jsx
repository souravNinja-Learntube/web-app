import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faAngleLeft } from "@fortawesome/free-solid-svg-icons"
import { useState } from "react"
import EducationForm from "./EducationForm"
import WorkExperienceForm from "./WorkExperienceForm"
import { toast } from "react-toastify"
import { useSelector } from "react-redux"
import { useDispatch } from "react-redux"
import { saveEducationExperience } from "../../../../redux/actions/jobEligibilityScore"
import { faTimes } from "@fortawesome/free-solid-svg-icons"

export default function EducationQualificationAndWorkExp({ setSteps, setResumeData, resumeData }) {

    const [educationData, setEducationData] = useState(resumeData?.educationData ? resumeData?.educationData : [{ qualification: null, degree: null, branch: null, year_of_completion: null }])
    const [workExperienceData, setWorkExperienceData] = useState(resumeData?.workExperienceData ? resumeData?.workExperienceData : [{ company_name: null, job_role: null, start_date: null, end_date: null, is_current: null }])
    const user_id = useSelector(store => store?.profileDetails?.id)
    const dispatch = useDispatch()
    // console.log(educationData)

    function checkIfAllFieldAdded() {
        let isIt = true

        educationData.forEach(item => {
            // console.log(item)
            if (item?.qualification == null || item?.branch == null || item?.degree == null || item?.year_of_completion == null) {
                // console.log(item?.qualification == null || item?.branch == null || item?.degree == null || item?.year_of_completion == null)
                isIt = false
            }
        })

        workExperienceData.forEach(item => {
            if (item?.company_name == null || item?.job_role == null || item?.start_date == null) {
                isIt = false
            }
        })

        if (educationData.length < 1) {
            isIt = false
        }

        return isIt
    }

    function deleteWorkExperienceData(exp) {
        // console.log(resumeData, exp)
        let filteredExpData = workExperienceData?.filter(item => !(item?.company_name === exp?.company_name && item?.job_role === exp?.job_role && item?.start_date === exp?.start_date && item?.end_date === exp?.end_date && item?.is_current === exp?.is_current))
        // console.log(filteredExpData)
        if (filteredExpData.length == 0) {
            setResumeData(prev => ({ ...prev, workExperienceData: [] }))
            setWorkExperienceData([])
        } else {
            setResumeData(prev => ({ ...prev, workExperienceData: filteredExpData }))
            setWorkExperienceData(filteredExpData)
        }
    }

    function deleteEducationData(edu) {
        // console.log(resumeData, edu)
        let filteredResumeData = educationData?.filter(item => !(item?.qualification === edu?.qualification && item?.degree === edu?.degree && item?.branch === edu?.branch && item?.year_of_completion === edu?.year_of_completion))
        // console.log({ filteredResumeData })
        if (filteredResumeData.length === 0) {
            setResumeData(prev => ({ ...prev, educationData: [] }))
            setEducationData([])
        } else {
            setResumeData(prev => ({ ...prev, educationData: filteredResumeData }))
            setEducationData(filteredResumeData)
        }
    }

    // console.log(workExperienceData)

    return (
        <div className="flex flex-col justify-between items-start md:items-center w-full md:w-[80%] md:mx-auto h-full mb-5">
            <div className="w-full">
                <h3 className="font-bold text-2xl">Education <sup className="text-red-500">*</sup></h3>
                {educationData?.map((item, index) => (
                    <div className="w-full border-2 rounded-lg my-3 relative">
                        <EducationForm data={item} index={index} setResumeData={setResumeData} educationData={educationData} setEducationData={setEducationData} />
                        <FontAwesomeIcon icon={faTimes} size="lg" className="absolute top-1 right-2 cursor-pointer" onClick={() => deleteEducationData(item)} />
                    </div>
                ))}
            </div>
            <button className="text-[#086788] my-2 font-semibold border-2 p-2 rounded" onClick={() => setEducationData((prev) => ([...prev, { qualification: null, degree: null, branch: null, year_of_completion: null }]))}>+ Add More Education</button>

            <div className="w-full mt-6">
                <h3 className="font-bold text-2xl">Work Experience</h3>
                {workExperienceData?.map((item, index) => (
                    <div className="w-full border-2 rounded-lg my-3 relative">
                        <WorkExperienceForm data={item} index={index} setResumeData={setResumeData} workExperienceData={workExperienceData} setWorkExperienceData={setWorkExperienceData} />
                        <FontAwesomeIcon icon={faTimes} size="lg" className="absolute top-1 right-2 cursor-pointer" onClick={() => deleteWorkExperienceData(item)} />
                    </div>
                ))}
            </div>
            <button className="text-[#086788] my-2 font-semibold border-2 p-2 rounded" onClick={() => setWorkExperienceData((prev) => ([...prev, { company_name: null, job_role: null, start_date: null, end_date: null, is_current: null }]))}>+ Add More Experience</button>

            <button className="my-4 self-end flex py-3 rounded-3xl px-10 text-white bg-gradient-to-r from-[#13A0BD] to-[#086788] disabled:opacity-40"
                onClick={() => {
                    if (checkIfAllFieldAdded()) {
                        // console.log(checkIfAllFieldAdded())
                        setResumeData(prev => ({ ...prev, workExperienceData, educationData }))
                        dispatch(saveEducationExperience(user_id, educationData, workExperienceData, successObj => {
                            setSteps(4)
                            // console.log(successObj)
                        }))
                        // console.log("yess")
                    }
                    else {
                        toast.error('Please fill all fields')
                        // console.log(educationData, workExperienceData)
                    }
                }
                }
            >

                Next
            </button>
        </div>
    )
}