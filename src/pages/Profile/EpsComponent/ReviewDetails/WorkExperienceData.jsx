import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { IKImage } from "imagekitio-react"
import { faTrashCan } from "@fortawesome/free-solid-svg-icons"
import moment from "moment"

export default function WorkExperienceData({ workExperience, index, resumeData, setResumeData }) {

    // function deleteWorkExperienceData(exp) {
    //     // console.log(resumeData, exp)
    //     let filteredExpData = resumeData?.workExperienceData?.filter(item => (item?.company_name != exp?.company_name && item?.job_role != exp?.job_role))
    //     // console.log(filteredExpData)
    //     if (filteredExpData.length == 0) {
    //         setResumeData(prev => ({ ...prev, workExperienceData: [{ company_name: null, job_role: null, start_date: null, end_date: null, is_current: null }] }))
    //     } else {
    //         setResumeData(prev => ({ ...prev, workExperienceData: filteredExpData }))
    //     }
    // }

    return (
        <div className="flex w-full relative border-2 p-2 justify-between items-center rounded my-1">
            <img
                urlEndpoint="https://assets.learntube.ai/files/"
                src='https://assets.learntube.ai/files/Profile-section/jobIcon2.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667470290541'
                className="w-16 h-16 md:w-16 md:h-16 mr-2"
                transformation={[{
                    "height": "50",
                    "width": "50",
                }]}
            />
            <div className="w-full ml-5">
                <h2 className="font-bold text-lg">{workExperience?.company_name}</h2>
                <p>{workExperience?.job_role}</p>
                <div className="flex justify-start items-center">
                    <p>{moment(workExperience?.start_date).format("DD-MM-YYYY")}</p>
                    <p className="mx-1">to</p>
                    {!(workExperience?.is_current) ? <p>{moment(workExperience?.end_date).format("DD-MM-YYYY")}</p> : <p>Present</p>}
                </div>
            </div>
            {/* <div onClick={() => deleteWorkExperienceData(workExperience)}>
                <FontAwesomeIcon icon={faTrashCan} className={"absolute top-2 right-2 text-red-500"} />
            </div> */}
        </div >
    )
}