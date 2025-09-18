import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { IKImage } from "imagekitio-react"
import { faTrashCan } from "@fortawesome/free-solid-svg-icons"

export default function EducationData({ education, resumeData, setResumeData }) {


    return (
        <div className="flex w-full relative border-2 p-2 justify-between items-center rounded my-1">
            <img
                urlEndpoint="https://assets.learntube.ai/files/"
                src='https://assets.learntube.ai/files/Profile-section/educationIcon.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667470290507'
                className="w-16 h-16 md:w-16 md:h-16 mr-2"
                transformation={[{
                    "height": "50",
                    "width": "50",
                }]}
            />
            <div className="w-full ml-5">
                <h2 className="font-bold text-lg">{education?.qualification}</h2>
                <div className="flex justify-start items-center">
                    <p>{education?.degree}</p>
                    <p className="ml-3">{education?.branch}</p>
                </div>
                <p>{education?.year_of_completion}</p>
            </div>
        </div>
    )
}