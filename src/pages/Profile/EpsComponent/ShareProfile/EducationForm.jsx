import { useEffect } from "react"
import { useRef } from "react"
import { useState } from "react"
import { useDispatch } from "react-redux"
import { getQualificationDegreeAndBranch } from "../../../../redux/actions/jobEligibilityScore"
import {useDebounce1} from "../../../../hooks/useDebounce"

export default function EducationForm({ data, index, setEducationData, educationData }) {

    const [qualificationOption, setQualificationOption] = useState()
    const [degreeOption, setDegreeOption] = useState()
    const [branchOption, setBranchOption] = useState()
    const [branchOptionDropdown, setBranchOptionDropdown] = useState()
    const [branchValue, setBranchValue] = useState(data?.branch)
    const [enableDropdown, setEnableDropdown] = useState(false)

    const dispatch = useDispatch()

    const qualificationRef = useRef(null)
    const degreeRef = useRef(null)
    const branchRef = useRef(null)
    const yearRef = useRef(null)

    useEffect(() => {
        dispatch(getQualificationDegreeAndBranch((successObj) => {
            setQualificationOption(successObj)


            if (data?.degree) {
                let dataoptions = successObj.find(item => item?.qualification_name == data?.qualification)?.degrees
                setDegreeOption(dataoptions)
            }

            if (data?.branch) {
                let dataoptions = successObj.find(item => item?.qualification_name == data?.qualification)?.degrees
                let branchOption = dataoptions.find(item => item?.degree_name == data?.degree)?.branches
                setBranchOption(branchOption)
            }

            // console.log(successObj)
        }))

        // console.log(data)
    }, [])

    const handleInputChange = useDebounce1((e) => {
        if (e.target.value === "") {
            // setDropdownResult(null)
            return;
        }
        // console.log(e.target.value)
        let filtered = branchOption.filter(item => (item?.branch_name).toUpperCase().includes((e?.target?.value).toUpperCase()))
        // console.log({ filtered, branchOption })
        setBranchOptionDropdown(filtered)

    }, 500);

    console.log({ educationData })

    function editEducationData(data, branchName) {
        let filteredData = educationData.map((item, dindex) => {
            // console.log(item, data)
            // console.log(branchValue)
            if (dindex == index) {
                if (item?.qualification == data?.qualification && item?.branch == data?.branch) {
                    return {
                        qualification: qualificationRef?.current?.value,
                        branch: branchName ? branchName : branchValue,
                        degree: degreeRef?.current?.value,
                        year_of_completion: yearRef?.current?.value
                    }
                }
                else if (data?.qualification == null || data?.branch == null || data?.degree == null) {
                    return {
                        qualification: qualificationRef?.current?.value,
                        branch: branchName ? branchName : branchValue,
                        degree: degreeRef?.current?.value,
                        year_of_completion: yearRef?.current?.value
                    }
                }
                else {
                    return item
                }
            } else {
                return item
            }
        })

        setEducationData(filteredData)
    }

    // console.log({ branchValue })

    return (
        <div className="flex flex-col justify-between items-start md:items-center w-full h-full my-4 px-3 py-1">
            <div className="w-full flex flex-col mb-2">
                <label htmlFor="" className="mb-1 font-semibold">Qualification</label>
                <select name="" id="" className="rounded" value={data?.qualification} ref={qualificationRef} onChange={(e) => {
                    editEducationData(data)
                    setDegreeOption(qualificationOption?.find(item => item?.qualification_name == e?.target?.value)?.degrees)
                }}>
                    <option></option>
                    {qualificationOption?.length > 0 &&
                        qualificationOption?.map(item => (
                            <option>{item?.qualification_name}</option>
                        ))
                    }
                </select>
            </div>
            <div className="w-full flex flex-col mb-2">
                <label htmlFor="" className="mb-1 font-semibold">Degree/Diploma</label>
                <select name="" id="" className="rounded" value={data?.degree} ref={degreeRef} disabled={!(data?.qualification)} onChange={(e) => {
                    editEducationData(data)
                    setBranchOption(degreeOption?.find(item => item?.degree_name == e?.target?.value)?.branches)
                    setBranchValue("")
                    setBranchOptionDropdown("")
                }
                }>
                    <option></option>
                    {degreeOption?.length > 0 &&
                        degreeOption?.map(item => (
                            <option>{item?.degree_name}</option>
                        ))
                    }
                </select>
            </div>
            <div className="w-full flex flex-col mb-2 relative">
                <label htmlFor="" className="mb-1 font-semibold">Branch</label>
                {/* <select name="" id="" className="rounded" value={data?.branch} disabled={!(data?.degree)} ref={branchRef} onChange={(e) => editEducationData(data)}>
                    <option></option>
                    {branchOption?.length > 0 &&
                        branchOption?.map(item => (
                            <option>{item?.branch_name}</option>
                        ))
                    }
                </select> */}
                <input type="text" name="" id="" defaultValue={branchValue} value={branchValue} ref={branchRef} onChange={(e) => {
                    handleInputChange(e);
                    setBranchValue(e?.target?.value);
                    if (e?.target?.value?.length > 0) {
                        setEnableDropdown(true)
                    } else {
                        setEnableDropdown(false)
                    }
                }} />
                {enableDropdown &&
                    <div className="absolute top-full left-0 bg-white w-full shadow-2xl p-2 px-3 rounded-lg h-[7rem] overflow-y-auto">
                        <p className="text-[#086788] font-semibold" onClick={(e) => {
                            setBranchValue(branchValue)
                            editEducationData(data, branchValue)
                            setBranchOptionDropdown("")
                            setEnableDropdown(false)
                        }}>+ Add new "{branchValue}"</p>
                        {branchOptionDropdown?.length > 0 && branchOptionDropdown.map(item => (
                            <div className="font-semibold my-1" onClick={(e) => {
                                setBranchValue(item?.branch_name)
                                editEducationData(data, item?.branch_name)
                                setBranchOptionDropdown("")
                                setEnableDropdown(false)
                            }}>
                                {item?.branch_name}
                            </div>
                        ))}
                    </div>
                }
            </div>
            <div className="w-full flex flex-col mb-2">
                <label htmlFor="" className="mb-1 font-semibold">Year For Completion</label>
                <input type="text" name="" id="" className="rounded" value={data?.year_of_completion} ref={yearRef} onChange={(e) => editEducationData(data)} />
            </div>
        </div>
    )
}