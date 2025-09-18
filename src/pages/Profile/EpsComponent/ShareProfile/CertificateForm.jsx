import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { IKImage } from "imagekitio-react"
import { useState } from "react"
import { useRef } from "react"
import { faCheck } from "@fortawesome/free-solid-svg-icons"
import {useDebounce1} from "../../../../hooks/useDebounce"
import { useDispatch } from "react-redux"
import { getCertificateSearchData } from "../../../../redux/actions/jobEligibilityScore"

export default function CertificateForm({ certificateData, setCertificateData, enableCertificateField, setEnableCertificateField }) {

    const [input, setInput] = useState("")
    const [dropdownResult, setDropdownResult] = useState()
    const [searchString, setSearchString] = useState("");
    const dispatch = useDispatch()

    const handleInputChange = useDebounce1((e) => {
        if (e.target.value === "") {
            setDropdownResult(null)
            return;
        }
        // console.log(e.target.value)
        setSearchString(e.target.value);
        dispatch(getCertificateSearchData(e.target.value, (res) => {
            // console.log(res)
            setDropdownResult(res);
        }));
    }, 500);

    // console.log(input)

    return (
        <div className="w-full my-2">
            <div className="w-full flex justify-between items-center mb-2 border-2 px-2 py-1 rounded relative">
                <img
                    urlEndpoint="https://assets.learntube.ai/files/"
                    src={"https://assets.learntube.ai/files/Content_player/certificate.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1657958650750"}
                    transformation={[{
                        "height": "110",
                        "width": "110",
                    }]}
                    className="h-8 mr-2"
                />
                <input type="text" name="" id="" defaultValue={""} value={input} className="rounded border-none w-full" placeholder="Add Certificates"
                    onChange={(e) => {
                        handleInputChange(e)
                        setInput(e?.target?.value)
                    }}
                // onFocus={(e) => setInputFocus(true)}
                />
                {input?.length > 0 && <button className="text-green-500" onClick={() => {
                    setCertificateData(prev => ([...prev, { certificate_name: input }]));
                    setInput("")
                    setEnableCertificateField(false)
                }}>
                    <FontAwesomeIcon icon={faCheck} 
                        className="text-2xl pl-2"
                    />
                </button>
                }
                {dropdownResult &&
                    <div className="absolute top-full left-0 bg-white w-full shadow-2xl p-2 px-3 rounded-lg h-[7rem] overflow-y-auto">
                        <p className="text-[#086788] font-semibold" onClick={() => {
                            setCertificateData(prev => ([...prev, { certificate_name: input }]));
                            setInput("")
                            setEnableCertificateField(false)
                        }}>+ Add new "{searchString}"</p>
                        {dropdownResult.map(item => (
                            <div className="font-semibold my-1" onClick={() => setInput(item?.certificate_name)}>
                                {item?.certificate_name}
                            </div>
                        ))}
                    </div>
                }
            </div>


        </div>
    )
}