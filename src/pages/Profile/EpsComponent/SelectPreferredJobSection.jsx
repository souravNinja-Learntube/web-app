import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { IKImage } from "imagekitio-react"
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons"
import { useState } from "react"
import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { getIndustryAndRoleOptionData, saveIndustryJobRole } from "../../../redux/actions/jobEligibilityScore"
import { useRef } from "react"
import { useSelector } from "react-redux"
import { Mixpanel } from "../../../config/Mixpanel"
import Constants from "../../../common/constants"

export default function SelectPreferredJobSection({ setSteps, preferredJobSectionData, setPreferredJobSectionData }) {

    const [industryOption, setIndustryOption] = useState([])
    const [roleOption, setRoleOption] = useState([])
    const dispatch = useDispatch()
    const resetRoleRef = useRef()
    const user_id = useSelector(store => store?.profileDetails?.id)
    const email = useSelector(store => store?.profileDetails?.email)

    useEffect(() => {
        // for getting options data

        dispatch(getIndustryAndRoleOptionData(successObj => {
            if (!(preferredJobSectionData?.jobRole?.length > 0 && preferredJobSectionData?.domain?.length > 0)) {
                setPreferredJobSectionData(prev => ({ ...prev, domain: successObj?.[0]?.job_industry_name, jobRole: successObj?.[0]?.job_roles?.[0]?.job_role_name }))
            }
            setIndustryOption(successObj)
            setRoleOption(successObj?.[0]?.job_roles)
        }))


        Mixpanel.track(Constants.Mixpanel.JES_STARTED, {
            distinct_id: email
        });

    }, [])


    return (
        <div className="flex flex-col justify-between items-start md:items-start w-full md:w-[80%] md:mx-auto h-full mb-5 px-1">
            {/* <img
                urlEndpoint="https://assets.learntube.ai/files/"
                src='https://assets.learntube.ai/files/Profile-section/thumbUp.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1666696717785'
                className="w-16 h-16 md:w-16 md:h-16 mr-2"
                transformation={[{
                    "height": "50",
                    "width": "50",
                }]}
            /> */}
            <h2 className="font-semibold text-2xl mt-4">Get Your Job Eligibilty Score Calculated By Industry Experts</h2>
            <h3 className="text-[#999999] my-2">And get a personalised list of recommended courses to get your dream job</h3>
            <div className="flex w-full justify-between items-center my-3">
                <h3 className="font-bold text-xl">Select Your Preferred Job</h3>
                <p className="mr-5 font-bold text-xl">Step 1/4</p>
            </div>
            <div className="flex flex-col justify-between items-center w-full">
                <div className="w-full flex flex-col justify-betwwen itmes-center my-2">
                    <label htmlFor="desc" className='my-1 font-semibold'>Which industry do you prefer?<sup className='text-red-500'>*</sup></label>
                    <select name='industry' id='industry' value={preferredJobSectionData?.domain} className='px-2 py-2 rounded text-sm w-full' onChange={(e) => {
                        setPreferredJobSectionData(prev => ({ ...prev, domain: e.target.value, jobRole: "" }))
                        resetRoleRef.current.value = ""
                        if (e.target.value) {
                            setRoleOption(industryOption.find(item => item?.job_industry_name == e.target.value)?.job_roles)
                        }
                    }}>
                        {/* <option></option> */}
                        {industryOption.length > 0 && industryOption.map(item => (
                            <option>{item?.job_industry_name}</option>
                        ))}
                    </select>
                </div>
                <div className="w-full flex flex-col justify-betwwen itmes-center my-2">
                    <label htmlFor="desc" className='my-1 font-semibold'>Which role do you want?<sup className='text-red-500'>*</sup></label>
                    <select name='role' id='role' value={preferredJobSectionData?.jobRole} className='px-2 py-2 rounded text-sm w-full' ref={resetRoleRef} defaultValue={""} disabled={!preferredJobSectionData?.domain} onChange={(e) => {
                        setPreferredJobSectionData(prev => ({ ...prev, jobRole: e.target.value }))
                    }}>
                        <option>{preferredJobSectionData?.jobRole}</option>
                        {roleOption.length > 0 && roleOption.map(item => (
                            <option>{item?.job_role_name}</option>
                        ))}
                    </select>
                </div>
            </div>
            <button className="my-4 self-end flex py-3 rounded-3xl px-10 text-white bg-gradient-to-r from-[#13A0BD] to-[#086788] disabled:opacity-50" disabled={!(preferredJobSectionData.jobRole && preferredJobSectionData.domain)} onClick={() => {
                dispatch(saveIndustryJobRole(user_id, preferredJobSectionData?.domain, preferredJobSectionData?.jobRole, successObj => {
                    console.log(successObj)
                    setSteps(3)
                }))
                // setSteps(3)
            }
            }>
                Next
            </button>
        </div>
    )
}