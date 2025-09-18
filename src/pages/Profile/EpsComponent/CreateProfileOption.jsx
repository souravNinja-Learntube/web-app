import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faArrowAltCircleLeft, faFile } from "@fortawesome/free-solid-svg-icons";
import { useRef } from "react";
import { IKImage } from "imagekitio-react";
import ResumeUpload from "./ResumeUpload";
import EducationQualificationAndWorkExp from "./ShareProfile/EducationQualificationAndWorkExp";
import { useState } from "react";

export default function CreatProfileOption({ setSteps, resumeData, setResumeData, profileOptionSelected, setProfileOptionSelected }) {

    // const [profileOption, setProfileOption] = useState('')
    const [clickResume, setClickResume] = useState(false)

    return (
        <div className="flex flex-col justify-between items-start md:items-center w-full md:w-[80%] md:mx-auto h-full mb-5">
            <div className="flex w-full justify-between items-center my-3">
                <div className="flex justify-between items-center">
                    <FontAwesomeIcon icon={faArrowAltCircleLeft} className="mr-3 cursor-pointer border-2 p-2 rounded border-black" size="m" onClick={() => setSteps(2)} />
                    <h3 className="font-bold text-2xl">Share Your Profile</h3>
                </div>
                <p className="mr-5 font-bold text-xl">Step 2/4</p>
            </div>
            <h3 className="text-[#999999] my-2">Choose any one of the options to have your profile analysed by experts.</h3>
            <div className={`flex justify-start items-center border-2 cursor-pointer p-2 rounded-lg w-full ${profileOptionSelected == 'resume' ? 'bg-[#086788]' : 'bg-white'}`} onClick={() => {
                setClickResume(true)
                setProfileOptionSelected('resume')
            }}>
                <img
                    urlEndpoint="https://assets.learntube.ai/files/"
                    src='https://assets.learntube.ai/files/Profile-section/resumeIcon.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1666779837789'
                    className="w-10 h-10 md:w-12 md:h-12 mr-2"
                    transformation={[{
                        "height": "100",
                        "width": "100",
                    }]}
                />
                <p className={`${profileOptionSelected == 'resume' ? 'text-white' : 'text-[#086788]'}`}>Upload Resume</p>
            </div>
            {profileOptionSelected == 'resume' &&
                <div className="w-full">
                    <ResumeUpload setSteps={setSteps} clickResume={clickResume} setClickResume={setClickResume} />
                </div>
            }
            <p className="mx-auto my-2 font-semibold">or</p>
            <div className={`flex justify-start items-center border-2 cursor-pointer p-2 rounded-lg w-full ${profileOptionSelected == 'manual' ? 'bg-[#086788]' : 'bg-white'}`} onClick={() => setProfileOptionSelected('manual')}>
                <img
                    urlEndpoint="https://assets.learntube.ai/files/"
                    src='https://assets.learntube.ai/files/Profile-section/entermanually.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1668584776315'
                    className="w-10 h-10 md:w-12 md:h-12 mr-2"
                    transformation={[{
                        "height": "100",
                        "width": "100",
                    }]}
                />
                <p className={`${profileOptionSelected == 'manual' ? 'text-white' : 'text-[#086788]'}`}>Share Details Manually</p>
            </div>
            {profileOptionSelected == 'manual' &&
                <div className="my-3 w-full">
                    <EducationQualificationAndWorkExp setSteps={setSteps} resumeData={resumeData} setResumeData={setResumeData} />
                </div>
            }
        </div>
    )
}