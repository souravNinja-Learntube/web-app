import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { IKImage } from "imagekitio-react"
import { useState } from "react"
import { useRef } from "react"
import { faCheck } from "@fortawesome/free-solid-svg-icons"

export default function CertificateForm({ achievementsData, setAchievementsData, enableAchievementsField, setEnableAchievementsField ,achievementInput , setAchievementInput}) {



    // console.log(input)

    return (
        <div className="w-full my-2">
            <div className="w-full flex justify-between items-center mb-2 border-2 px-2 py-1 rounded">
                <img
                    urlEndpoint="https://assets.learntube.ai/files/"
                    src={"https://assets.learntube.ai/files/Profile-section/achievementsIcon.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1667455945249"}
                    transformation={[{
                        "height": "110",
                        "width": "110",
                    }]}
                    className="h-8 mr-2"
                />
                <input type="text" name="" id="" defaultValue={""} className="rounded border-none w-full" placeholder="Add Achievements" onChange={(e) => setAchievementInput(e?.target?.value)} />
                {achievementInput?.length > 0 && <button className="text-green-500 ml-1" onClick={() => {
                    setAchievementsData(prev => ([...prev, { achievement_name: achievementInput }]));
                    setAchievementInput("")
                    setEnableAchievementsField(false)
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