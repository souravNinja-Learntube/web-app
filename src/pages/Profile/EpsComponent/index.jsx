import { useState, useEffect } from "react";
import IntroSection from "./IntroSection";
import SelectPreferredJobSection from "./SelectPreferredJobSection";
import ResumeUpload from "./ResumeUpload";
import ESPCalculationLoader from "./EpsCalculationLoader";
import ReviewDetails from "./ReviewDetails";
import EducationQualificationAndWorkExp from "./ShareProfile/EducationQualificationAndWorkExp";
import CertificatesAndProjects from "./ShareProfile/CertificatesAndProjects";
import BoosterPackSection from './BoosterPackSection';
import { IKImage } from "imagekitio-react";
import CreatProfileOption from "./CreateProfileOption";
import { useDispatch, useSelector } from "react-redux";
import { getEpsFormData } from "../../../redux/actions/jobEligibilityScore";
import { setEpsData } from "../../../redux/actions/userActivity";
import Spinner from "../../../components/Spinner";


export default function JobEligibilityScore() {

    const [steps, setSteps] = useState(1)
    const [preferredJobSectionData, setPreferredJobSectionData] = useState({ domain: "", jobRole: "" })
    const [mainLoader, setMainLoader] = useState(false)
    const [resumeData, setResumeData] = useState(
        {
            educationData: [

            ],
            workExperienceData: [

            ],
            certificates: [],
            projects: [],
            achievements: [],
        }
    )

    const dispatch = useDispatch()
    const user_id = useSelector(store => store?.profileDetails?.id)

    const [profileOptionSelected, setProfileOptionSelected] = useState('resume')

    // function EditStep(stepNo) {
    //     dispatch({type:EDIT})
    // }

    useEffect(() => {
        dispatch(getEpsFormData(user_id, successObj => {
            // console.log(successObj)
            let { selected_job_industry, selected_job_role, user_achievements, user_certificates, user_education, user_projects, user_work_experience } = successObj
            setPreferredJobSectionData(prev => ({ ...prev, jobRole: selected_job_role, domain: selected_job_industry }))
            setResumeData(prev => ({ ...prev, educationData: user_education, workExperienceData: user_work_experience, certificates: user_certificates, achievements: user_achievements, projects: user_projects }))
        }))
    }, [steps])

    // console.log(resumeData, preferredJobSectionData)

    useEffect(() => {
        dispatch(getEpsFormData(user_id, successObj => {
            dispatch(setEpsData(successObj))
            setMainLoader(false)
            if (successObj?.last_step) {
                setSteps(Number(successObj?.last_step) + 2)
            } else {
                setSteps(1)
            }
        }, err => {
            setMainLoader(false)
            setSteps(1)
        }))
    }, [])

    const [scoreBreakDown, setScoreBreakdown] = useState()

    return (
        <div>
            {(!mainLoader) ?
                <>
                    <div className="w-full flex justify-start items-center mb-4 mt-2 ml-1 md:ml-4">
                        <img
                            urlEndpoint="https://assets.learntube.ai/files/"
                            src='https://assets.learntube.ai/files/Profile-section/thumbUp.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1666696717785'
                            className="w-7 h-7 md:w-15 md:h-15 mr-2"
                            transformation={[{
                                "height": "50",
                                "width": "50",
                            }]}
                        />
                        <h2 className="font-bold text-2xl">Calculate My Job Score</h2>
                    </div>
                    {steps == 1 && <IntroSection setSteps={setSteps} />}
                    {
                        steps == 2 && <SelectPreferredJobSection setSteps={setSteps}
                            preferredJobSectionData={preferredJobSectionData}
                            setPreferredJobSectionData={setPreferredJobSectionData}
                        />
                    }
                    {
                        steps == 3 && <CreatProfileOption setSteps={setSteps}
                            resumeData={resumeData}
                            setResumeData={setResumeData}
                            profileOptionSelected={profileOptionSelected}
                            setProfileOptionSelected={setProfileOptionSelected}
                        />
                    }
                    {
                        steps == 4 && <CertificatesAndProjects setSteps={setSteps}
                            resumeData={resumeData}
                            setResumeData={setResumeData}
                        />
                    }
                    {
                        steps == 5 && <ReviewDetails setSteps={setSteps}
                            preferredJobSectionData={preferredJobSectionData}
                            setPreferredJobSectionData={setPreferredJobSectionData}
                            resumeData={resumeData}
                            setResumeData={setResumeData}
                            steps={steps}
                        />
                    }
                    {steps == 6 && <ESPCalculationLoader setSteps={setSteps} scoreBreakDown={scoreBreakDown} setScoreBreakdown={setScoreBreakdown} />}
                    {steps == 7 && <BoosterPackSection scoreBreakDown={scoreBreakDown} setScoreBreakdown={setScoreBreakdown} setSteps={setSteps} />}
                </>
                :
                <Spinner />
            }
        </div>
    )
}