import './OtpBox.css'
import 'react-phone-input-2/lib/style.css'
import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from "react-redux"
import PhoneInput from 'react-phone-input-2'
import OtpInput from 'react-otp-input'
import { toast } from 'react-toastify'
import { sendOtp, verifyOtp } from '../../redux/actions/authentication'
import { editUserNumber } from '../../redux/actions/profileDetails'
import SuccessButton from '../../components/Buttons/SuccessButton'
import CNLogo from "../../components/CNLogo";

const OtpBox = ({ loginData }) => {
    const dispatch = useDispatch()
    const [phoneNumber, setPhoneNumber] = useState(null)
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [verifyOtpState, setVerifyOtpState] = useState(false)
    const [userInputOtp, setUserInputOtp] = useState(null)
    const user_id = useSelector(store => store?.profileDetails?.id)
    const [timer, setTimer] = useState(30)

    function phoneNumbers(phone, country) {
        setPhoneNumber(phone)
    }

    function sendOtpHandler(phoneNumber) {
        dispatch(sendOtp(phoneNumber, successObj => {
            setVerifyOtpState(true)
        }))
    }

    useEffect(() => {
        (timer > 0 && verifyOtpState) && setTimeout(() => {
            setTimer(prev => prev - 1)
        }, 1000)
    }, [verifyOtpState, timer])


    async function verifyOtpHandler(otp, phoneNumber) {
        await dispatch(verifyOtp(otp, phoneNumber, successObj => {
            if (successObj === "error") {
                toast.error("Invalid OTP, Please Try Again")
            } else {
                dispatch(editUserNumber(user_id, phoneNumber, true))
                window?.parent?.postMessage({...loginData, successObj}, '*')
                setIsLoggedIn(true)
            }
        }))
    }

    return (
        <div className="w-full h-full flex flex-col justify-start items-center">
            {!verifyOtpState ? <>
                <h4 className="text-center font-semibold border-b-2 border-slate-200 pb-3 mb-3 mt-8">Enter Your Mobile Number</h4>
                <div className='my-2'>
                    <PhoneInput
                        country={'in'}
                        value={phoneNumber}
                        onChange={(phone, country) => phoneNumbers(phone, country)}
                    />
                </div>
                <SuccessButton onClick={() => sendOtpHandler(phoneNumber)} disabled={phoneNumber?.length > 11}>
                    <div>SEND OTP</div>
                </SuccessButton>
            </>
            :
            <>
                {!isLoggedIn ?
                <>
                    <div className='flex flex-col justify-center items-center mt-4'>
                        <h4 className='text-center font-semibold border-b-2 border-slate-200 pb-3 mb-3'>Verify OTP</h4>
                        <OtpInput
                            value={userInputOtp}
                            onChange={(otp) => { setUserInputOtp(otp) }}
                            numInputs={4}
                            separator={<span> </span>}
                            isInputNum={true}
                            inputStyle={{
                                width: "2em", borderBottom: '0.1rem solid #68DF5B', margin: "0.3rem", padding: "0.3rem", color: 'rgb(71, 85, 105)', fontWeight: "bold"
                            }}
                        />
                    </div>
                    {timer > 0 ? <small className='mb-3'>Resend OTP in 00:{timer > 9 ? timer : `0${timer}`}</small> : <small className='mb-3 text-center'>Didn't received OTP? <span className='text-cn_green cursor-pointer te' onClick={() => sendOtpHandler(phoneNumber)}>Resend</span></small>}
                    <SuccessButton onClick={() => verifyOtpHandler(userInputOtp, phoneNumber)} disabled={userInputOtp?.length === 4}>
                        <div>Verify</div>
                    </SuccessButton>
                </> :
                <>
                    <div className='mt-3 mr-2'>
                        <CNLogo textColor={'black'} />
                    </div>
                    <h6 className="text-center font-semibold border-b-2 border-slate-200 pb-2 mb-2 mt-2">
                        Welcome To LearnTube!
                    </h6>
                    <div className="bg-teal-100 border-t-4 border-teal-500 rounded-b text-teal-900 px-4 py-3 shadow-md" role="alert">
                        <div className="flex">
                            <div className="py-1"><svg className="fill-current h-6 w-6 text-teal-500 mr-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M2.93 17.07A10 10 0 1 1 17.07 2.93 10 10 0 0 1 2.93 17.07zm12.73-1.41A8 8 0 1 0 4.34 4.34a8 8 0 0 0 11.32 11.32zM9 11V9h2v6H9v-4zm0-6h2v2H9V5z"/></svg></div>
                            <div>
                            <p className="font-bold">Mobile No. Verified!</p>
                            <p className="text-sm">User Logged In!</p>
                            </div>
                        </div>
                    </div>
                </>
               }
            </>}
        </div>
    )
}


export default OtpBox