import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faAngleLeft, faTimes, faTrash, faArrowAltCircleLeft } from "@fortawesome/free-solid-svg-icons"
import { useState } from "react"
import CertificateForm from "./CertificateForm"
import { IKImage } from "imagekitio-react"
import ProjectsForm from "./ProjectsForm"
import AchievementsForm from "./AchievementsForm"
import { useDispatch } from "react-redux"
import { useSelector } from "react-redux"
import { saveCertificatesProjectsAchievements, saveDetailsAndCalculateScore } from "../../../../redux/actions/jobEligibilityScore"
import { useEffect } from "react"
import { Mixpanel } from "../../../../config/Mixpanel"
import Constants from "../../../../common/constants"
import { toast } from "react-toastify";

export default function CertificatesAndProjects({ setSteps, steps, resumeData, setResumeData , preferredJobSectionData}) {
    // console.log({ resumeData })

    const [certificateData, setCertificateData] = useState(resumeData?.certificates ? resumeData?.certificates : [{ certificate_name: null }])
    const [projectsData, setProjectsData] = useState(resumeData?.projects ? resumeData?.projects : [{ project_name: null }])
    const [achievementsData, setAchievementsData] = useState(resumeData?.achievements ? resumeData?.achievements : [{ achievement_name: null }])
   
    const [enableCertificateField, setEnableCertificateField] = useState(true)
    const [enableProjectsField, setEnableProjectsField] = useState(true)
    const [enableAchievementsField, setEnableAchievementsField] = useState(true)

    const [projectInput , setProjectInput ] = useState("");
    const [achievementInput , setAchievementInput] = useState("");
    const email = useSelector(store => store?.profileDetails?.email)

    const dispatch = useDispatch()
    const user_id = useSelector(store => store?.profileDetails?.id)




    // console.log(certificateData)

    // useEffect(() => {
    //     setCertificateData(resumeData?.certificates)
    //     setProjectsData(resumeData?.projects)
    //     setAchievementsData(resumeData?.achievements)
    // }, [resumeData])

    function deleteCertificate(certificate) {
        const newitem = certificateData.filter(item => item?.certificate_name !== certificate?.certificate_name)
        setCertificateData(newitem)
        setResumeData(prev => ({ ...prev, certificates: newitem }))
        if (newitem.length == 0) {
            setEnableCertificateField(true)
        }

    }

    function deleteProjects(project) {
        const newitem = projectsData.filter(item => item?.project_name !== project?.project_name)
        setProjectsData(newitem)
        setResumeData(prev => ({ ...prev, projects: newitem }))
        if (newitem.length == 0) {
            setEnableProjectsField(true)
        }

    }

    function deleteAchievements(achievements) {
        const newitem = achievementsData.filter(item => item?.achievement_name !== achievements?.achievement_name)
        setAchievementsData(newitem)
        setResumeData(prev => ({ ...prev, achievements: newitem }))
        if (newitem.length == 0) {
            setEnableAchievementsField(true)
        }

    }

    console.log('project',  projectsData)

    return (
        <div className={`flex flex-col justify-between items-start md:items-start w-full ${steps == 5 ? "" : "md:w-[80%] md:mx-auto"} h-full mb-5`}>
            {steps !== 5 && <>
                <div className="flex w-full justify-between items-center my-3">
                    <div className="flex justify-between items-center">
                        <FontAwesomeIcon icon={faArrowAltCircleLeft} className="mr-3 border-2 cursor-pointer p-2 rounded border-black" size="m" onClick={() => setSteps(3)} />
                        {/* <FontAwesomeIcon icon={faAngleLeft} className="mr-3" size="xl" onClick={() => setSteps(3)} /> */}
                        <h3 className="font-bold text-2xl">Share Your Profile</h3>
                    </div>
                    <p className="mr-5 font-bold text-xl">Step 3/4</p>
                </div>
                <h3 className="text-[#999999] my-2">Choose any one of the options to continue calculating your job eligibility score.</h3>
            </>}
            <h3 className="font-bold text-2xl mb-2">Certified Courses</h3>
            <div className="grid grid-cols-2 w-full gap-2">
                {certificateData?.length > 0 && certificateData.map(item => (
                    <div className="flex border-2 justify-between items-center w-full p-2 rounded-lg">
                        <div className="flex justify-start items-center w-[90%]">
                            <img
                                urlEndpoint="https://assets.learntube.ai/files/"
                                src={"https://assets.learntube.ai/files/Content_player/certificate.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1657958650750"}
                                transformation={[{
                                    "height": "50",
                                    "width": "50",
                                }]}
                                className="h-5 mr-2"
                            />
                            <p className="overflow-hidden text-ellipsis text-xs">{item?.certificate_name}</p>
                        </div>
                        <FontAwesomeIcon icon={faTimes} className='ml-2 cursor-pointer' onClick={() => deleteCertificate(item)} />
                    </div>
                ))}
            </div>
            {enableCertificateField && <CertificateForm certificateData={certificateData} setCertificateData={setCertificateData} enableCertificateField={enableCertificateField} setEnableCertificateField={setEnableCertificateField} />}
            {!enableCertificateField && <button className="text-[#086788] my-2 font-semibold" onClick={() => setEnableCertificateField(true)}>+ Add More Certificates</button>}
            <h3 className="font-bold text-2xl mb-2">Projects</h3>
            <div className="flex flex-col justify-between items-center w-full">
                {projectsData?.length > 0 && projectsData.map(item => (
                    <div className="flex border-2 justify-between items-center w-full p-2 rounded my-1">
                        <div className="flex justify-start items-center w-[90%]">
                            <img
                                urlEndpoint="https://assets.learntube.ai/files/"
                                src={"https://assets.learntube.ai/files/Profile-section/projectsIcon.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667297312967"}
                                transformation={[{
                                    "height": "50",
                                    "width": "50",
                                }]}
                                className="h-7 mr-3"
                            />
                            <p className="overflow-hidden text-ellipsis text-xs">{item?.project_name}</p>
                        </div>
                        <FontAwesomeIcon icon={faTrash} className='ml-2 text-red-500 cursor-pointer' onClick={() => deleteProjects(item)} />
                    </div>
                ))}
            </div>
            {enableProjectsField && <ProjectsForm projectsData={projectsData} setProjectsData={setProjectsData} enableProjectsField={enableProjectsField} setEnableProjectsField={setEnableProjectsField} projectInput={projectInput} setProjectInput={setProjectInput} />}
            {!enableProjectsField && <button className="text-[#086788] my-2 font-semibold" onClick={() => setEnableProjectsField(true)}>+ Add More Projects</button>}
            <h3 className="font-bold text-2xl mb-2">Achievements</h3>
            <div className="flex flex-col justify-between items-center w-full">
                {achievementsData?.length > 0 && achievementsData.map(item => (
                    <div className="flex border-2 justify-between items-center w-full p-2 rounded my-1">
                        <div className="flex justify-start items-center w-[90%]">
                            <img
                                urlEndpoint="https://assets.learntube.ai/files/"
                                src={"https://assets.learntube.ai/files/Profile-section/achievementsIcon.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667455945249"}
                                transformation={[{
                                    "height": "50",
                                    "width": "50",
                                }]}
                                className="h-7 mr-3"
                            />
                            <p className="overflow-hidden text-ellipsis text-xs">{item?.achievement_name}</p>
                        </div>
                        <FontAwesomeIcon icon={faTrash} className='ml-2 text-red-500 cursor-pointer' onClick={() => deleteAchievements(item)} />
                    </div>
                ))}
            </div>
            {enableAchievementsField && <AchievementsForm achievementsData={achievementsData} setAchievementsData={setAchievementsData} enableAchievementsField={enableAchievementsField} setEnableAchievementsField={setEnableAchievementsField} achievementInput ={achievementInput}  setAchievementInput={setAchievementInput} />}
            {!enableAchievementsField && <button className="text-[#086788] my-2 font-semibold" onClick={() => setEnableAchievementsField(true)}>+ Add More achievements</button>}

            <div className="w-full flex flex-col justify-center items-center">
                { steps !==5 ?
                <div className="w-full flex justify-center items-center">
                <button className="my-4 mx-3 flex py-3 rounded-3xl px-10 text-[#086788] border-2 border-[#086788] font-semibold disabled:opacity-40" onClick={() => setSteps(5)}>
                    Skip
                </button>
                <button className="my-4 mx-3 flex py-3 rounded-3xl px-10 text-white bg-gradient-to-r from-[#13A0BD] to-[#086788] disabled:opacity-40" onClick={() => {

                    
                    dispatch(saveCertificatesProjectsAchievements(user_id, certificateData, projectInput ? [...projectsData,{project_name : projectInput}] : projectsData, achievementInput ? [...achievementsData,{achievement_name : achievementInput}] : achievementsData, successObj => {
                        // console.log({ resumeData, successObj })
                        setResumeData(prev => ({ ...prev, certificates: certificateData, achievements: achievementInput ? [...achievementsData,{achievement_name : achievementInput}] : achievementsData, projects:  projectInput ? [...projectsData,{project_name : projectInput}] : projectsData }))
                        setSteps(5)
                    }))
                }}>
                    submit
                </button> </div> : <button className="my-4  self-end flex  px-3 py-3 rounded-3xl text-white bg-gradient-to-r from-[#13A0BD] to-[#086788]" disabled={resumeData?.educationData?.length == 0} onClick={() => {
                dispatch(saveDetailsAndCalculateScore(user_id, resumeData?.certificates, projectInput ? [...projectsData,{project_name : projectInput}] : projectsData, achievementInput ? [...achievementsData,{achievement_name : achievementInput}] : achievementsData, resumeData?.educationData, resumeData?.workExperienceData, preferredJobSectionData?.domain, preferredJobSectionData?.jobRole, successObj => {
                    setSteps(6)
                }, errObj => {
                    toast.error("Something Went Wrong, Try Again Later!")
                }));

                Mixpanel.track(Constants.Mixpanel.JES_CALCULATED, {
                    distinct_id: email
                });
            }}>
                <img
                    urlEndpoint="https://assets.learntube.ai/files/"
                    src='https://assets.learntube.ai/files/Profile-section/thumbUp.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1666696717785'
                    className="w-6 h-6 md:w-8 md:h-8 mr-2"
                    transformation={[{
                        "height": "50",
                        "width": "50",
                    }]}
                />
                Get Job Score
            </button>
    }
            </div>
        </div>
    )
}