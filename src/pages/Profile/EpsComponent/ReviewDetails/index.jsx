import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import DomainData from "./DomainData";
import { faPenToSquare } from "@fortawesome/free-solid-svg-icons"
import EducationData from "./EducationData";
import WorkExperienceData from "./WorkExperienceData";
import CertificatesAndProjects from "../ShareProfile/CertificatesAndProjects";
import { IKImage } from "imagekitio-react";
import { useDispatch } from "react-redux";
import { faTrashCan } from "@fortawesome/free-solid-svg-icons"
import { saveChangesAfterDelete, saveDetailsAndCalculateScore } from "../../../../redux/actions/jobEligibilityScore";
import { useSelector } from "react-redux";
import ProjectsForm from "../ShareProfile/ProjectsForm";
import { toast } from "react-toastify";
import { Mixpanel } from "../../../../config/Mixpanel";
import Constants from "../../../../common/constants";

export default function ReviewDetails({ steps, setSteps, preferredJobSectionData, setPreferredJobSectionData, resumeData, setResumeData
    }) {


    const dispatch = useDispatch()
    const user_id = useSelector(store => store?.profileDetails?.id)
    

    function deleteWorkExperienceData(exp) {
        // console.log(resumeData, exp)
        let filteredExpData = resumeData?.workExperienceData?.filter(item => !(item?.company_name == exp?.company_name && item?.job_role == exp?.job_role))
        // console.log(filteredExpData)
        if (filteredExpData.length == 0) {
            setResumeData(prev => ({ ...prev, workExperienceData: [] }))
        } else {
            setResumeData(prev => ({ ...prev, workExperienceData: filteredExpData }))
        }
    }

    function deleteEducationData(edu) {
        // console.log(resumeData, edu)
        let filteredResumeData = resumeData?.educationData?.filter(item => !(item?.qualification == edu?.qualification && item?.degree == edu?.degree && item?.branch == edu?.branch))
        // console.log({ filteredResumeData })
        if (filteredResumeData.length == 0) {
            setResumeData(prev => ({ ...prev, educationData: [] }))
        } else {
            setResumeData(prev => ({ ...prev, educationData: filteredResumeData }))
        }
    }

    return (
        <div className="flex flex-col justify-between items-start md:items-start w-full md:w-[80%] md:mx-auto h-full mb-5">
            <div className="flex w-full justify-between items-center my-3">
                <h3 className="font-bold text-2xl">Review Details</h3>
                <p className="mr-5 font-bold text-2xl">4/4</p>
            </div>
            <DomainData setPreferredJobSectionData={setPreferredJobSectionData} preferredJobSectionData={preferredJobSectionData} />
            <div className="flex w-full justify-between items-center my-2">
                <h3 className="text-2xl font-bold">Education</h3>
                <FontAwesomeIcon icon={faPenToSquare} onClick={() => {
                    dispatch(saveChangesAfterDelete(user_id, resumeData?.certificates, resumeData?.projects, resumeData?.achievements, resumeData?.educationData, resumeData?.workExperienceData, preferredJobSectionData?.domain, preferredJobSectionData?.jobRole, successObj => {
                        setSteps(3)
                        // console.log(successObj)
                    }))
                }} />
            </div>
            {
                resumeData?.educationData?.length > 0 ?
                    resumeData?.educationData?.map((item => (
                        <div className="flex w-full relative">

                            <EducationData education={item} resumeData={resumeData} setResumeData={setResumeData} />
                            <FontAwesomeIcon icon={faTrashCan} className={"absolute top-2 right-2 text-red-500"} onClick={() => deleteEducationData(item)} />
                        </div>
                    )))
                    :
                    <p className="text-xl font-bold text-gray-300 my-4">No record Found</p>
            }
            <div className="flex w-full justify-between items-center my-2">
                <h3 className="text-2xl font-bold">Work Experience</h3>
                <FontAwesomeIcon icon={faPenToSquare} onClick={() => {
                    dispatch(saveChangesAfterDelete(user_id, resumeData?.certificates, resumeData?.projects, resumeData?.achievements, resumeData?.educationData, resumeData?.workExperienceData, preferredJobSectionData?.domain, preferredJobSectionData?.jobRole, successObj => {
                        setSteps(3)
                        // console.log(successObj)
                    }))
                }} />
            </div>
            {
                resumeData?.workExperienceData?.length > 0 ?
                    resumeData?.workExperienceData?.map((item, index) => (
                        <div className="flex w-full relative">
                            <WorkExperienceData workExperience={item} index={index} resumeData={resumeData} setResumeData={setResumeData} />
                            <FontAwesomeIcon icon={faTrashCan} className={"absolute top-2 right-2 text-red-500"} onClick={() => deleteWorkExperienceData(item)} />
                        </div>
                    )) :
                    <p className="text-xl font-bold text-gray-300 my-4">No record Found</p>
            }
            <div className="w-full my-3">
                <CertificatesAndProjects steps={steps} setSteps={setSteps} resumeData={resumeData} setResumeData={setResumeData}  
                            preferredJobSectionData={preferredJobSectionData}/>
            </div>
            
        </div >
    )
}