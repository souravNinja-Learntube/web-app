import { useState } from "react";
import { IKImage } from "imagekitio-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCheck } from "@fortawesome/free-solid-svg-icons"

export default function ProjectsForm({ projectsData, setProjectsData, enableProjectsField, setEnableProjectsField ,projectInput, setProjectInput}) {

    // console.log(input)

    return (
        <div className="w-full my-2">
            <div className="w-full flex justify-between items-center mb-2 border-2 px-2 py-1 rounded">
                <img
                    urlEndpoint="https://assets.learntube.ai/files/"
                    src={"https://assets.learntube.ai/files/Profile-section/projectsIcon.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667297312967"}
                    transformation={[{
                        "height": "110",
                        "width": "110",
                    }]}
                    className="h-8 mr-2"
                />
                <input type="text" name="" id="" defaultValue={""} className="rounded border-none w-full" placeholder="Add Projects" onChange={(e) => setProjectInput(e?.target?.value)} />
                {projectInput?.length > 0 && <button className="text-green-500 ml-1" onClick={() => {
                    setProjectsData(prev => ([...prev, { project_name: projectInput }]));
                    setProjectInput("")
                    setEnableProjectsField(false)
                }}>
                    <FontAwesomeIcon icon={faCheck} 
                        className="text-2xl pl-2"
                    />
                </button>
                }
            </div>


        </div>
    )
}