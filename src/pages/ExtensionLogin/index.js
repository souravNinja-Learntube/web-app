import React, { useState } from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle } from "@fortawesome/free-brands-svg-icons";
import GoogleLogin from "react-google-login";
import CNLogo from "../../components/CNLogo";
import OtpBox from "./OtpBox";
import { useDispatch, useSelector } from "react-redux";
import { getXanoAuthToken } from "../../redux/actions/authentication";
import { XANO_GOOGLE_CLIENT_ID } from "../../config/api_config";

const ExtensionLogin = () => {
    const dispatch = useDispatch()
    const [loginData, setLoginData] = useState(null);
    const mobileVerified = useSelector(store => store?.profileDetails?.number_verification)

    const sendMessage = (data) => {
        mobileVerified ? window?.parent?.postMessage(data, '*') : setLoginData(data)
    }

    async function authResponse(response) {
        if (response.error || (response.status && response.status === "unknown")) {
            console.log("Auth Failed: ", response.error);
            sendMessage({ tokenID: 'noToken' })
        } else {
            const tokenID = response?.tokenObj?.access_token;
            await dispatch(getXanoAuthToken(tokenID, null, null, sendMessage))
        }
    }

    return (
         <div className="fixed top-0 left-0 w-full h-full z-10 bg-white flex flex-col items-center">
            {!loginData ?
            <>
                <div className='mt-3 mr-2'>
                    <CNLogo textColor={'black'} />
                </div>
                <h4 className="text-center font-semibold border-b-2 border-slate-200 pb-3 mb-3 mt-3">
                    Welcome To LearnTube!
                </h4>
                <GoogleLogin
                    clientId={XANO_GOOGLE_CLIENT_ID}
                    render={renderProps => {
                        return (
                            <button
                                onClick={renderProps.onClick}
                                disabled={renderProps.disabled}
                                className="flex justify-evenly items-center p-4 bg-cn_green rounded-2xl text-white font-bold cursor-pointer shadow-xl"
                            >
                                {!renderProps.disabled ? <>
                                    <FontAwesomeIcon icon={faGoogle} size={"lg"} className='mr-2' />
                                    <p>Login with Google</p>
                                </> : <p>Please Wait...</p>}
                            </button>
                        )
                    }
                    }

                    onSuccess={authResponse}
                    onFailure={authResponse}
                    cookiePolicy={'single_host_origin'}
                />
            </> : <OtpBox loginData={loginData} />}
        </div>
    )
}

export default ExtensionLogin