import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { IKImage } from "imagekitio-react"
import { useEffect, useState } from "react"
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons"
import { useDispatch } from "react-redux"
import { getEpsScoreData } from "../../../redux/actions/jobEligibilityScore"
import { useSelector } from "react-redux"
import { setEpsData } from "../../../redux/actions/userActivity"
import CircularSpinner from "../../../components/CircularSpinner"

export default function ESPCalculationLoader({ setSteps, scoreBreakDown, setScoreBreakdown }) {

    const [timer, setTimer] = useState(10)
    const dispatch = useDispatch()
    const user_id = useSelector(store => store?.profileDetails?.id)
    const [epsData, setEPSData] = useState()
    const [loader, setLoader] = useState(true)
    const [showSubtext, setShowSubText] = useState(false)

    useEffect(() => {
        let timerId = setTimeout(() => {
            if (timer <= 0) {
                clearTimeout(timerId)
            }
            else {
                setTimer((prev) => prev - 1)
            }
        }, 1000)


        if (timer <= 0) {
            setSteps(7)
            setScoreBreakdown(epsData?.score_breakdown)
            setLoader(false)
        }

        return () => {
            clearTimeout(timerId)
        }
    }, [timer])

    useEffect(() => {
        dispatch(getEpsScoreData(user_id, successObj => {
            dispatch(setEpsData(successObj))
            setTimer(900 - (Date.now() - successObj?.updated_at) / 1000)
            setLoader(false)
        }))
    }, [])

    useEffect(() => {
        setTimeout(() => {
            setShowSubText(true)
        }, 5000)
    }, [])

    // console.log(timer)

    return (
        <>
            {
                (!loader) ?
                    <div className="flex flex-col justify-between items-center">
                        <img
                            urlEndpoint="https://assets.learntube.ai/files/"
                            src='https://assets.learntube.ai/files/Profile-section/epsLoader.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1666784936350'
                            className="w-52 h-32 md:w-1/3 md:h-1/3 mr-2"
                            transformation={[{
                                "height": "150",
                                "width": "150",
                            }]}
                        />
                        <h3 className="text-xl font-bold my-3 text-center">Your Job Eligibility Score is being evaluated by Experts</h3>
                        {showSubtext && <h5 className="">Ideally it takes 10-15 minutes to evaluate</h5>}
                        <div className="flex justify-center items-center my-3">
                            <div className="bg-[#F59E0B] flex flex-col justify-between items-center px-6 py-2 rounded-xl mx-2">
                                <h2 className="text-[3rem] font-fold text-white">
                                    {Math.floor(timer / 60)}
                                </h2>
                                <small className="text-lg text-white">Minutes</small>
                            </div>
                            <div className="bg-[#F59E0B] flex flex-col justify-between items-center px-6 py-2 rounded-xl mx-2">
                                <h2 className="text-[3rem] font-fold text-white">
                                    {Math.floor(timer % 60) < 10 ? `0${Math.floor(timer % 60)}` : Math.floor(timer % 60)}
                                </h2>
                                <small className="text-lg text-white">Seconds</small>
                            </div>
                        </div>
                        <p className="my-4"><FontAwesomeIcon icon={faCheckCircle} className="text-green-500 mr-2" />Viewed by Experts. Evaluating...</p>
                    </div>
                    :
                    <div className="flex justify-center items-center w-full h-[10rem]">
                        <CircularSpinner className={"scale-150"} />
                    </div>
            }
        </>
    )
}