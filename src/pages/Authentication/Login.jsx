import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faGoogle } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'
import GoogleLogin from "react-google-login";
import CNLogo from "../../components/CNLogo";
import { useDispatch } from "react-redux";
import { getXanoAuthToken, getXanoAuthFacebookToken } from "../../redux/actions/authentication";
import { unstable_HistoryRouter, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { XANO_GOOGLE_CLIENT_ID, XANO_FACEBOOK_APP_ID } from "../../config/api_config";
import { useEffect, useState } from "react";
import ReactPixel from 'react-facebook-pixel';
import { Mixpanel } from '../../config/Mixpanel';
import Constants from '../../common/constants';
import FacebookLogin from "react-facebook-login/dist/facebook-login-render-props";
import LoginWithEmailModal from "../LandingPage/LoginWithEmailModal";
import { toast } from 'react-toastify';
import { getXanoAuthTokenFromUrl } from "../../redux/actions/authentication";
import { useSearchParams } from "react-router-dom";

export default function Login() {

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const mobileVerified = useSelector(store => store?.profileDetails?.number_verification);
  const [userLocation, setUserLocation] = useState(null);
  const [isModalEnabled, setIsModalEnabled] = useState(false);
  const number_verification = useSelector(store=> store?.profileDetails?.['number_verification'])
  // const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  // console.log({ location })

  async function authResponse(response) {

    if (response.error || (response.status && response.status === "unknown")) {
      console.log("Auth Failed: ", response.error);
    } else {
      const tokenID = response?.tokenObj?.access_token;
      await dispatch(getXanoAuthToken(tokenID, successObj => {
        Mixpanel.identify(successObj?.email);
        Mixpanel.track(Constants.Mixpanel.LOG_IN, {
          distinct_id: successObj?.email
        });
        Mixpanel.people.set({
          $first_name: successObj?.first_name,
          $last_name: successObj?.last_name,
        });

        if (successObj.number_verification) {
          if(searchParams.get("course")){
            navigate(`/popular-course/${searchParams?.get("course")}`);
          }
          else{
            navigate(location?.state?.from?.pathname ? location?.state?.from?.pathname : "/", { replace: true })
          }
          // console.log({ aaa: location?.state?.from?.pathname })
          
        }
        else {
          // ReactPixel.trackSingle('333999584825866', "Lead");
          if(successObj?.show_toast){
            toast.error(successObj?.message);
          }
          else{

            if(searchParams.get("course")){
              navigate(`/verification/${searchParams?.get("course")}`);
            }
            else{
              navigate('verification')
            }
          }
        }
      }))
    }
  }

  useEffect(() => {
    if (searchParams.get("lt_code")) {
      toast.success("Logging in Please Wait!")
      dispatch(getXanoAuthTokenFromUrl('ltcode',searchParams.get("lt_code"), successObj => {
        if(successObj?.show_toast){
          toast.error(successObj?.message);
        }
        else if(!successObj?.['number_verification']){
          navigate('/verification')
        }
        else if(searchParams.get('redirect') && searchParams.get('redirect') === '/verification' && successObj?.['number_verification']){
            navigate('/courses');    
        }
        else if(searchParams.get('redirect')){
          navigate(`${searchParams.get('redirect')}`, { replace: true });
        }
        else{
          navigate('/courses');
        }
      }))
    }
    if (searchParams.get("wa_code")) {
      toast.success("Logging in Please Wait!")
      dispatch(getXanoAuthTokenFromUrl('wacode' ,searchParams.get("wa_code"), successObj => {
        if(successObj?.show_toast){
          toast.error(successObj?.message);
        }
        else if(!successObj?.['number_verification']){
          navigate('/verification')
        }
        else if(searchParams.get('redirect') && searchParams.get('redirect') === '/verification' && successObj?.['number_verification']){
            navigate('/courses');    
        }
        else if(searchParams.get('redirect')){
          navigate(`${searchParams.get('redirect')}`, { replace: true });
        }
        else{
          navigate('/courses');
        }
      }))
    }
  }, [])

  async function authFacebookResponse(response) {
    if (response.error || (response.status && response.status === "unknown")) {
      console.log("Auth Failed: ", response.error);
    } else {
      console.log(response);
      const tokenID = response?.accessToken;

      // console.log("Auth Success: ", tokenID);
      await dispatch(
        getXanoAuthFacebookToken(tokenID, (successObj) => {
          const userId = successObj?.user_coins_data?.[0]?.user_id;

          console.log(successObj);

          Mixpanel.identify(successObj?.email);
          Mixpanel.track(Constants.Mixpanel.LOG_IN, {
            distinct_id: successObj?.email,
          });
          Mixpanel.people.set({
            $first_name: successObj?.first_name,
            $last_name: successObj?.last_name,
          });
          if (successObj.number_verification) {
            if(searchParams.get("course")){
              navigate(`/popular-course/${searchParams?.get("course")}`);
            }
            else{
              navigate(location?.state?.from?.pathname ? location?.state?.from?.pathname : "/", { replace: true })
            }
            // console.log({ aaa: location?.state?.from?.pathname })
            
          }
          else {
            // ReactPixel.trackSingle('333999584825866', "Lead");
            if(successObj?.show_toast){
              toast.error(successObj?.message);
            }
            else{
  
              if(searchParams.get("course")){
                navigate(`/verification/${searchParams?.get("course")}`);
              }
              else{
                navigate('verification')
              }
            }
          }
        })
      );
    }
  }


  useEffect(() => {
    ReactPixel.pageView();
    // const getUserLocation = async () => {
    //     try {
    //         const response = await fetch("http://ip-api.com/json/");
    //         console.log(response);
    //         setUserLocation(response.json());
    //     } catch (err) {
    //         console.log(err)
    //     }
    // }

    // getUserLocation();

  }, []);

  // useEffect(() => {
  //     if (!mobileVerified) {
  //         navigate("/profile-details", { replace: true })
  //     }
  // }, [])

  return (
      <div className="h-screen w-full flex flex-col justify-between items-center md:flex-row">
        <div className="w-full h-1/4 bg-cn_green flex flex-col justify-center items-center text-white md:w-1/2    md:h-full">
            <div className="w-full h-full flex flex-col justify-evenly items-center">
              <h1 className="font-extrabold text-2xl w-full text-center md:text-5xl">LearnTube By Careerninja</h1>
              <h4 className="text-sm w-2/3 text-center font-semibold md:text-3xl">Your path to career success, designed by experts</h4>
              <br className="hidden md:visible" />
              <p className="text-center w-full px-2 text-xs hidden md:block md:text-lg md:w-3/4 md:text-semibold">Get started with CareerNinja now and take the first step to a more successful and meaningful career. It’s completely free!</p>
            </div>
        </div>
      <div className="w-full h-3/4 flex flex-col justify-start items-center text-black md:h-full md:w-1/2 md:justify-center">
        <div className="w-full h-2/3 flex flex-col justify-between items-center md:h-3/4">
          <div className="scale-150">
            <CNLogo textColor={'black'} />
          </div>
          <div className="w-full flex flex-col justify-center items-center md:w-3/4">
            <h4 className="text-2xl w-full px-4 text-center font-semibold border-b-2 border-slate-200 pb-3 mb-5 md:text-3xl">Welcome To LearnTube!</h4>
            <GoogleLogin
              clientId={XANO_GOOGLE_CLIENT_ID}
              render={renderProps => {
                return (
                  <button
                    onClick={renderProps.onClick}
                    disabled={renderProps.disabled}
                    className="w-2/3 flex justify-evenly relative items-center p-3 bg-cn_green rounded-lg text-white font-bold cursor-pointer shadow-xl md:w-1/2"
                  >
                    {!renderProps.disabled ? 
                    <>
                      <div className="absolute left-3 md:left-7"><FontAwesomeIcon icon={faGoogle} size={"lg"} /></div>
                      <p>Login with Google</p>
                    </> : <p>Please Wait...</p>}
                  </button>
                )
              }
              }

              onSuccess={authResponse}
              onFailure={authResponse}
              // uxMode="redirect"
              // redirectUri={window.location.origin + "/login"}
              cookiePolicy={'single_host_origin'}
            />
            {/* <FacebookLogin
              appId={XANO_FACEBOOK_APP_ID}
              fields="name,email,picture"
              autoLoad={false}
              disableMobileRedirect={true}
              callback={authFacebookResponse}
              render={(renderProps) => {
                return (
                  <button
                    onClick={renderProps.onClick}
                    disabled={renderProps.isDisabled}
                    className="w-2/3 flex justify-evenly relative mt-2 items-center p-3 bg-cn_green rounded-lg text-white font-bold cursor-pointer shadow-xl md:w-1/2"
                  >
                    {!renderProps.isDisabled ? <>
                      <div className='absolute left-3 md:left-7'><FontAwesomeIcon icon={faFacebook} size={"lg"} /></div>
                      <p>Login with Facebook</p>
                    </> : <p>Please Wait...</p>}
                  </button>
                );
              }}
            /> */}
            <button className="w-2/3 relative flex justify-evenly mt-2  p-3 bg-cn_green rounded-lg text-white font-bold cursor-pointer shadow-xl md:w-1/2" onClick={(event) => setIsModalEnabled(!isModalEnabled)}>
              <div className='absolute left-3 md:left-7' ><FontAwesomeIcon icon={faEnvelope} size={"lg"} /></div>
              <div className="">Login with Email</div>
            </button>
            {
              isModalEnabled && <LoginWithEmailModal isModalEnabled={isModalEnabled} setIsModalEnabled={setIsModalEnabled} />
            }
          </div>
          <br />
          <small className="text-slate-400">© 2022 CareerNinja. All Rights Reserved.</small>
        </div>
      </div>
    </div>
  )
}