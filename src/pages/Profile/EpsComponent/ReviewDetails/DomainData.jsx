import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faPenToSquare } from "@fortawesome/free-solid-svg-icons"
import { useState, useEffect, useRef } from "react"
import { IKImage } from "imagekitio-react"
import { useSelector, useDispatch } from "react-redux"
import { getIndustryAndRoleOptionData } from "../../../../redux/actions/jobEligibilityScore"

export default function DomainData({ preferredJobSectionData, setPreferredJobSectionData }) {

    const [industryOption, setIndustryOption] = useState([])
    const [roleOption, setRoleOption] = useState([])

    const dispatch = useDispatch()
    const resetRoleRef = useRef()
    const user_id = useSelector(store => store?.profileDetails?.id)
    const [editDomain, setEditDomain] = useState(false)
    const [editRole, setEditRole] = useState(false)

    useEffect(() => {
        // for getting options data

        dispatch(getIndustryAndRoleOptionData(successObj => {
            setIndustryOption(successObj)
        }))

    }, [])



    return (
        <div className="flex flex-col justify-between items-start md:items-center w-full h-full mb-5">

            <div className="flex flex-col justify-between items-center w-full">
                <div className="w-full flex flex-col justify-betwwen itmes-center my-2">
                    <label htmlFor="desc" className='my-1 font-semibold'>Domain</label>
                    {!editDomain && <div className="w-full flex justify-between items-center border-2 px-2 rounded">
                        <input type="text" name="" id="" className="w-full border-none" disabled={true} value={preferredJobSectionData?.domain} />
                        <FontAwesomeIcon icon={faPenToSquare} onClick={() => setEditDomain(true)} />
                    </div>}
                    {editDomain && <select name='industry' id='industry' className='px-2 py-2 rounded text-sm w-full' value={preferredJobSectionData?.domain} onChange={(e) => {
                        // console.log({ e: e?.target?.value })
                        setRoleOption(industryOption.find(item => item?.job_industry_name == e.target.value)?.job_roles)
                        setEditDomain(false)
                        setPreferredJobSectionData(prev => ({ ...prev, domain: e.target.value, jobRole: "" }))
                        resetRoleRef.current.value = ""
                        // if (e?.target?.value) {
                        //     console.log("here")
                        // }
                    }}>
                        <option></option>
                        {industryOption.length > 0 && industryOption.map(item => (
                            <option>{item?.job_industry_name}</option>
                        ))}
                    </select>}
                </div>
                <div className="w-full flex flex-col justify-betwwen itmes-center my-2">
                    <label htmlFor="desc" className='my-1 font-semibold'>Job Role</label>
                    {!editRole && <div className="w-full flex justify-between items-center border-2 px-2 rounded">
                        <input type="text" name="" id="" className="w-full border-none" disabled={true} value={preferredJobSectionData?.jobRole} />
                        <FontAwesomeIcon icon={faPenToSquare} onClick={() => setEditRole(true)} />
                    </div>}
                    {editRole && <select name='role' id='role' className='px-2 py-2 rounded text-sm w-full' ref={resetRoleRef} defaultValue={""} disabled={!preferredJobSectionData?.domain} onChange={(e) => {
                        setEditRole(false)
                        setPreferredJobSectionData(prev => ({ ...prev, jobRole: e.target.value }))
                    }}>
                        <option></option>
                        {roleOption.length > 0 && roleOption.map(item => (
                            <option>{item?.job_role_name}</option>
                        ))}
                    </select>}

                </div>
            </div>
        </div>
    )
}