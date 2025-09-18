import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { IKImage } from "imagekitio-react"
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons"

export default function IntroSection({ setSteps }) {
    return (
        <div className="flex flex-col justify-start md:justify-between items-start md:items-center w-full h-full mb-5 md:w-[80%] md:mx-auto">
            <div className="w-1/2">
                <img
                    urlEndpoint="https://assets.learntube.ai/files/"
                    src='https://assets.learntube.ai/files/Profile-section/epsIntro.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1666695603914'
                    className="w-full h-36 md:w-full md:h-48"
                    transformation={[{
                        "height": "160",
                        "width": "160",
                    }]}
                />
            </div>
            <h2 className="my-3 text-xl font-bold md:text-2xl">Free Personalised Profile Evaluation by Industry Experts</h2>
            <div className="flex w-full justify-start items-center md:my-3 my-1 md:w-1/2">
                <FontAwesomeIcon icon={faCircleCheck} className="text-[#2BBD13] mr-4" size="xl" />
                <p>Top career counsellor & experts from companies like Facebook will analyse your profile</p>
            </div>
            <div className="flex w-full justify-start items-center md:my-3 my-1 md:w-1/2">
                <FontAwesomeIcon icon={faCircleCheck} className="text-[#2BBD13] mr-4" size="xl" />
                <p>Get a rating to understand how ready you are for your desired job</p>
            </div>
            <div className="flex w-full justify-start items-center md:my-3 my-1 md:w-1/2">
                <FontAwesomeIcon icon={faCircleCheck} className="text-[#2BBD13] mr-4" size="xl" />
                <p>Personalised list of improvements & topics you need to learn to become job ready</p>
            </div>
            <div className="flex w-full justify-start items-center md:my-3 my-1 md:w-1/2">
                <FontAwesomeIcon icon={faCircleCheck} className="text-[#2BBD13] mr-4" size="xl" />
                <p>Top profiles will be sent to 1100+ hiring partners for fast-track interviews</p>
            </div>
            <button className="my-4 self-end flex justify-between items-center px-3 py-3 rounded-3xl text-white bg-gradient-to-r from-[#13A0BD] to-[#086788]" onClick={() => setSteps(2)}>
                <img
                    urlEndpoint="https://assets.learntube.ai/files/"
                    src='https://assets.learntube.ai/files/Profile-section/thumbUp.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1666696717785'
                    className="w-6 h-6 md:w-8 md:h-8 mr-2"
                    transformation={[{
                        "height": "50",
                        "width": "50",
                    }]}
                />
                Calculate My Job Score
            </button>
        </div>
    )
}