import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faFile } from "@fortawesome/free-solid-svg-icons";
import { useRef } from "react";
import { IKImage } from "imagekitio-react";
import { useState } from "react";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { uploadResumeFile } from "../../../redux/actions/jobEligibilityScore";
import useFileUpload from 'react-use-file-upload';
import { useEffect } from "react";

export default function ResumeUpload({ setSteps, clickResume, setClickResume }) {

    const inputRef = useRef()
    const [resumeFile, setResumeFile] = useState(null)
    const [resumeLoader, setResumeLoader] = useState(false)

    const dispatch = useDispatch()
    const user_id = useSelector(store => store?.profileDetails?.id)
    const { files, setFiles } = useFileUpload()

    // console.log(resumeFile[0])
    useEffect(() => {
        if (clickResume) {
            inputRef.current.click()
            setClickResume(false)
        }
    }, [clickResume])

    return (
        <div className="flex flex-col justify-between items-start md:items-center w-full md:w-[80%] md:mx-auto h-full mb-5">
            {/* {!resumeFile && <div className="w-full cursor-pointer flex justify-between items-center"> */}
            {/* <div className="flex flex-col justify-between items-center border-2 border-[#086788] border-dotted w-[90%] md:w-[50%] mx-auto rounded-lg p-2 py-4" >
                    <img
                        urlEndpoint="https://assets.learntube.ai/files/"
                        src='https://assets.learntube.ai/files/Profile-section/updateResume.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667632244124'
                        className="w-48 h-32 md:w-52 md:h-52 mr-2"
                        transformation={[{
                            "height": "150",
                            "width": "150",
                        }]}
                    />
                    {resumeLoader ? <p className="text-[#086788] text-2xl">Uploading...</p> : <p className="text-[#086788] text-2xl">Upload Resume Here</p>}
                </div> */}
            <input
                ref={inputRef}
                type="file"
                style={{ display: 'none' }}
                onChange={(e) => {
                    // console.log(e.target.files)
                    if (
                        e.target.files[0].name.match(
                            /\.(pdf)$/
                        )
                    ) {
                        setResumeFile(e.target.files)
                        setFiles(e, 'a')
                        // inputRef.current.value = null;
                    } else {
                        // inputRef.current.value = null;
                        toast.info(
                            'Allowed File Types( pdf)'
                        );
                    }

                    // setResumeLoader(true)
                }}
            />
            {/* </div>} */}
            {resumeLoader && <div className="flex justify-center items-center border-2 border-[#086788] border-dotted w-[90%] md:w-[90%] mx-auto rounded-lg p-2" onClick={() => inputRef.current.click()}>
                {!resumeLoader ? <img
                    urlEndpoint="https://assets.learntube.ai/files/"
                    src='https://assets.learntube.ai/files/Profile-section/updateResume.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667632244124'
                    className="w-16 h-16 md:w-16 md:h-16 mr-2"
                    transformation={[{
                        "height": "50",
                        "width": "50",
                    }]}
                /> :
                    <img
                        urlEndpoint="https://assets.learntube.ai/files/"
                        src='https://assets.learntube.ai/files/Profile-section/reumeUploadWait.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1668073826459'
                        className="w-16 h-16 md:w-16 md:h-16 mr-2"
                        transformation={[{
                            "height": "50",
                            "width": "50",
                        }]}
                    />
                }
                {resumeLoader ? <p className="text-[#086788]">Scanning CV (takes upto 15s)...</p> : <p className="text-[#086788]">Upload Resume Here</p>}
            </div>}
            {(resumeFile && !resumeLoader) && <div className="flex justify-between items-center my-3 p-2 rounded-lg  border-2 border-[#086788] border-dotted w-[90%] mx-auto">
                <div className="flex justify-start items-center">
                    <img
                        urlEndpoint="https://assets.learntube.ai/files/"
                        src='https://assets.learntube.ai/files/Profile-section/pdf.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1666783131982'
                        className="w-8 h-8 md:w-9 md:h-9 mr-2"
                        transformation={[{
                            "height": "50",
                            "width": "50",
                        }]}
                    />
                    <p className="text-xs text-green-500">{resumeFile?.[0]?.name}</p>
                </div>
                <button onClick={() => setResumeFile(null)}>
                    <img
                        urlEndpoint="https://assets.learntube.ai/files/"
                        src='https://assets.learntube.ai/files/Content_player/Group_5528.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1664968202822'
                        className="w-7 h-7 md:w-7 md:h-7 mr-2"
                        transformation={[{
                            "height": "50",
                            "width": "50",
                        }]}
                    />
                </button>
            </div>
            }
            {resumeFile
                &&
                <button className="my-4 self-end flex py-3 rounded-3xl px-10 text-white bg-gradient-to-r from-[#13A0BD] to-[#086788] disabled:opacity-40" disabled={!resumeFile} onClick={() => {
                    // setFiles(resumeFile[0])
                    setResumeLoader(true)
                    var formdata = new FormData()
                    for (const file of files) {
                        formdata.append('resume_file', file);
                    }
                    // formdata.append('resume_file', files)
                    // console.log(formdata, files)
                    dispatch(uploadResumeFile(user_id, formdata, successObj => {
                        // console.log(successObj)
                        setResumeLoader(false)
                        setSteps(5)
                    }))
                }
                }>
                    Save and Proceed
                </button>
            }
        </div>
    )
}