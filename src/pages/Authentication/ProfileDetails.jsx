import { useEffect, useState } from 'react'
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'
import { useDispatch } from 'react-redux'
import InfoButton from '../../components/Buttons/InfoButton'
import SuccessButton from '../../components/Buttons/SuccessButton'
import { resendOtp, sendOtp, verifyOtp } from '../../redux/actions/authentication'
import { editUserNumber } from '../../redux/actions/profileDetails'
import OtpInput from 'react-otp-input';
import { useLocation, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'
// import ReactPixel from 'react-facebook-pixel';
import { Mixpanel } from '../../config/Mixpanel';
import Constants from '../../common/constants';
import CountryCode from '../LandingPage/CountryCode'
import { countryPhoneCodes } from '../LandingPage/countryPhoneCode'
import { useRef } from 'react'

export default function ProfileDetails() {
    const [phoneNumber, setPhoneNumber] = useState('')
    const [verifyOtpState, setVerifyOtpState] = useState(false)
    const [userInputOtp, setUserInputOtp] = useState(null)
    const [selectedCountry, setSelectedCountry] = useState(
        countryPhoneCodes.find((el) => el?.name === "India")
      );
    const [resendType, setResendType] = useState({ voice: false, text: false })
    const location = useLocation()
    const navigate = useNavigate()
    const user_id = useSelector(store => store?.profileDetails?.id)
    const [displayNumber , setDisplayNumber ] = useState('');
    const email = useSelector(store => store?.profileDetails?.email)
    const [timer, setTimer] = useState(30);
    const inputRef = useRef();
    console.log(phoneNumber);
    const dispatch = useDispatch()

    function sendOtpHandler(phoneNumber) {
        if (!phoneNumber.match(/^[0-9]{10}$/))
        return toast.error("Enter a Valid phone number!!");
        dispatch(
            editUserNumber(
              user_id,
              selectedCountry.dial_code +  phoneNumber,
              false
            ));

        dispatch(sendOtp( selectedCountry.dial_code + phoneNumber, successObj => {
            setVerifyOtpState(true)
            setDisplayNumber(selectedCountry.dial_code + phoneNumber);
        }))
    }
    useEffect(()=> 

    inputRef.current.focus()

    ,[])

    useEffect(() => {
        (timer > 0 && verifyOtpState) && setTimeout(() => {
            setTimer(prev => prev - 1)
        }, 1000)

    }, [verifyOtpState, timer])


    async function verifyOtpHandler(otp, phoneNumber) {
        
        await dispatch(verifyOtp(otp, selectedCountry.dial_code + phoneNumber, successObj => {
            console.log(phoneNumber);
            if (successObj === "error") {
                toast.error("Invalid OTP, Please Try Again")
            } else {
                dispatch(editUserNumber(user_id, selectedCountry.dial_code 
                     + phoneNumber, true))
                // ReactPixel.trackSingle('333999584825866', "Lead")
                Mixpanel.track(Constants.Mixpanel.PHONE_NUMBER_VERIFIED, {
                    distinct_id: email
                });
                navigate(location?.state?.from?.pathname ? location?.state?.from?.pathname : "/", { replace: true });
            }
        }))
    }

    async function resendOtpHandler(phoneNumber, type) {
        if (type === 'voice') {
            dispatch(resendOtp(selectedCountry.dial_code + phoneNumber, type))
            setResendType(prev => ({ ...prev, voice: true }))
        }
        else {
            dispatch(resendOtp(selectedCountry.dial_code + phoneNumber,type))
            setResendType(prev => ({ ...prev, text: true }))
        }
    }

    return (
        <div className="h-screen w-full flex flex-col justify-between items-center md:flex-row">
            <div className="w-full h-1/4 bg-cn_green flex flex-col justify-center items-center text-white md:w-1/2 md:h-full">
                <div className="w-full h-full flex flex-col justify-evenly items-center">
                    <h1 className="font-extrabold text-2xl w-full text-center md:text-5xl">LearnTube By Careerninja</h1>
                    <h4 className="text-sm w-2/3 text-center font-semibold md:text-3xl">Your path to career success, designed by experts</h4>
                    <br className="hidden md:visible" />
                    <p className="text-center w-full px-2 text-xs hidden md:block md:text-lg md:w-3/4 md:text-semibold">Get started with CareerNinja now and take the first step to a more successful and meaningful career. It’s completely free!</p>
                </div>
            </div>
            <div className="w-full h-3/4 flex flex-col mt-12 justify-start items-center md:w-1/2 md:h-full md:mt-80">
                {!verifyOtpState ? <>
                    <h2 className='text-2xl font-bold my-4 md:w-1/2 text-center'>Enter Your Mobile Number To Continue</h2>
                    <div className="mb-2 flex justify-center w-10/12 items-center gap-2">
                        <div>
                            <CountryCode
                            selected={selectedCountry}
                            setSelected={setSelectedCountry}
                            />
                        </div>
                        <div>
                            <label htmlFor="phone-number" className="ml-1 text-sm text-gray-500">
                                 Phone Number
                            </label>
                            <input
                                id="phone-number"
                                name="phone"
                                type="tel"
                                maxLength={10}
                                onChange={(e)=> setPhoneNumber(e.target.value)}
                                pattern="[0-9.]+"
                                ref={inputRef}
                                required
                                className="w-full appearance-none rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                                />
                        </div>
                    </div>
                    <button className="bg-green-500 text-white hover:bg-green-600 border-none rounded px-3 py-1 flex justify-center items-center mx-2 mt-4 disabled:bg-slate-400" disabled={phoneNumber.length !== 10} onClick={(e)=> sendOtpHandler(phoneNumber)}>
                     SEND OTP
                    </button>
                </>
                    :
                    <>
                        <div className='my-4 flex flex-col justify-center items-center'>
                            <p className='text-center w-2/3 bg-green-200 p-4 rounded text-green-700'>We have sent a verification code to your mobile number - {displayNumber}</p>
                            <h2 className='text-2xl font-bold my-4 '>Verify OTP</h2>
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
                        <button className="bg-green-500 text-white hover:bg-green-600 border-none rounded px-3 py-1 flex justify-center items-center mx-2 mb-2  disabled:bg-slate-400" disabled={userInputOtp?.length !== 4} onClick={(e)=> verifyOtpHandler(userInputOtp , phoneNumber)}>
                            Verify
                        </button>
                        {timer > 0 ? <small className='mb-3'>Resend OTP in 00:{timer > 9 ? timer : `0${timer}`}</small> :
                            <div className='flex flex-col justify-between items-center my-3'>
                                <small className='mb-3'>Didn't receive the code? </small>
                                <div className='flex justify-between items-center'>
                                    <button disabled={resendType.voice} className=' disabled:bg-slate-400 bg-cn_green text-sm text-white p-2 rounded mx-4' onClick={() => resendOtpHandler(phoneNumber, "voice")}>OTP On Call</button>
                                    <button disabled={resendType.text} className='disabled:bg-slate-400 bg-cn_green text-sm text-white p-2 rounded mx-4' onClick={() => resendOtpHandler(phoneNumber, 'text')}>Resend OTP</button>
                                </div>
                            </div>
                        }
                    </>}
            </div>
        </div>
    )
}