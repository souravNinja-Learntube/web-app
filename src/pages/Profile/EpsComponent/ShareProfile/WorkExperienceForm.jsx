import moment from "moment/moment"
import { useEffect } from "react"
import { useState, useRef } from "react"
import { useDispatch } from "react-redux"
import {useDebounce,  useDebounce1 } from "../../../../hooks/useDebounce"
import { getRolesInCompany } from "../../../../redux/actions/jobEligibilityScore"

export default function WorkExperienceForm({ data, index, setWorkExperienceData, workExperienceData }) {


    const companyNameRef = useRef(null)
    const jobRoleRef = useRef(null)
    const startDateRef = useRef(null)
    const endDateRef = useRef(null)
    const isCurrentRef = useRef(null)
    const [rolesInCompany, setRolesInCompany] = useState()
    const [rolesInCompanyDropdown, setRolesInCompanyDropdown] = useState()
    const [roleInCompanyValue, setRoleInCompanyValue] = useState(data?.job_role)
    const [enableDropdown, setEnableDropdown] = useState(false)

    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(getRolesInCompany(successObj => {
            // console.log(successObj)
            setRolesInCompany(successObj)
        }))
    }, [])

    const handleInputChange = useDebounce1((e) => {
        if (e.target.value === "") {
            // setDropdownResult(null)
            return;
        }
        // console.log(e.target.value)
        let filtered = rolesInCompany.filter(item => (item?.job_role_name).toUpperCase().includes((e?.target?.value).toUpperCase()))
        // console.log({ filtered, branchOption })
        setRolesInCompanyDropdown(filtered)

    }, 500);

    function editWorkEducationData(data, roleName) {
        // console.log({ data })
        let filteredData = workExperienceData.map((item, dindex) => {
            if (dindex == index) {
                if (item?.company_name == data?.company_name && item?.job_role == data?.job_role) {
                    return {
                        company_name: companyNameRef?.current?.value,
                        job_role: roleName ? roleName : roleInCompanyValue,
                        start_date: new Date(startDateRef?.current?.value).getTime(),
                        end_date: data?.is_current ? new Date().getTime() : new Date(endDateRef?.current?.value).getTime(),
                        is_current: isCurrentRef?.current?.checked
                    }
                }
                else if (data?.company_name == null || data?.job_role == null) {
                    return {
                        company_name: companyNameRef?.current?.value,
                        job_role: roleName ? roleName : roleInCompanyValue,
                        start_date: new Date(startDateRef?.current?.value).getTime(),
                        end_date: data?.is_current ? new Date().getTime() : new Date(endDateRef?.current?.value).getTime(),
                        is_current: isCurrentRef?.current?.checked
                    }
                }
                else {
                    return item
                }
            } else {
                return item
            }
        })

        setWorkExperienceData(filteredData)
    }

    // console.log(isCurrentRef?.current?.checked)
    // console.log(new Date(data?.start_date).toISOString().substring(0, 10), data?.start_date)
    // console.log({ workExperienceData })

    return (
        <div className="flex flex-col justify-between items-start md:items-center w-full h-full my-4 px-3 py-1">
            <div className="w-full flex flex-col mb-2">
                <label htmlFor="" className="mb-1 font-semibold">Company Name</label>
                <input type="text" name="" id="" value={data?.company_name} className="rounded" ref={companyNameRef} onChange={() => editWorkEducationData(data)} />
            </div>
            <div className="w-full flex flex-col mb-2 relative">
                <label htmlFor="" className="mb-1 font-semibold">Role In Company</label>
                <input type="text" name="" id="" defaultValue={roleInCompanyValue} ref={jobRoleRef} value={roleInCompanyValue} onChange={(e) => {
                    handleInputChange(e);
                    setRoleInCompanyValue(e?.target?.value);
                    if (e?.target?.value?.length > 0) {
                        setEnableDropdown(true)
                    } else {
                        setEnableDropdown(false)
                    }
                }} />
                {enableDropdown &&
                    <div className="absolute top-full left-0 bg-white w-full shadow-2xl p-2 px-3 rounded-lg h-[10rem] overflow-y-auto">
                        <p className="text-[#086788] font-semibold" onClick={(e) => {
                            setRoleInCompanyValue(roleInCompanyValue)
                            editWorkEducationData(data)
                            setRolesInCompanyDropdown("")
                            setEnableDropdown(false)
                        }}>+ Add new "{roleInCompanyValue}"</p>
                        {rolesInCompanyDropdown?.length > 0 && rolesInCompanyDropdown.map(item => (
                            <div className="font-semibold my-1" onClick={(e) => {
                                setRoleInCompanyValue(item?.job_role_name)
                                editWorkEducationData(data, item?.branch_name)
                                setRolesInCompanyDropdown("")
                                setEnableDropdown(false)
                            }}>
                                {item?.job_role_name}
                            </div>
                        ))}
                    </div>
                }
            </div>
            <div className="w-full flex justify-between items-center mb-2">
                <div className="flex flex-col">
                    <label htmlFor="" className="mb-1 font-semibold">Start Date</label>
                    <input type="date" className="cursor-pointer" id="" ref={startDateRef} defaultValue={data?.start_date ? new Date(data?.start_date).toISOString().substring(0, 10) : ""} onChange={() => editWorkEducationData(data)} />
                </div>
                {!data?.is_current && <div className="flex flex-col">
                    <label htmlFor="" className="mb-1 font-semibold">End Date</label>
                    <input type="date" className="cursor-pointer" name="" id="" defaultValue={data?.end_date ? new Date(data?.end_date).toISOString().substring(0, 10) : ""} ref={endDateRef} onChange={() => editWorkEducationData(data)} />
                </div>}
            </div>
            <div className="md:self-end">
                <input type="checkbox" name="" className="cursor-pointer" id="" ref={isCurrentRef} checked={data?.is_current} onChange={() => editWorkEducationData(data)} />
                <label htmlFor="" className="ml-3">I Currently Work Here</label>
            </div>

        </div>
    )
}