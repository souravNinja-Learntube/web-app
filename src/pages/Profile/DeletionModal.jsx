import { Dialog } from '@headlessui/react';
import { IKImage } from 'imagekitio-react';
import { fromPairs } from 'lodash';
import React, { useEffect, useState } from 'react'
import { deleteUser } from '../../redux/actions/profileDetails';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import './DeletionModal.css'
import { useCookies } from 'react-cookie';
import { logout } from '../../redux/actions/authentication';
import { useNavigate } from 'react-router-dom';

const DeletionModal = ({isModalEnabled , setIsModalEnabled}) => {
    const [confirmDeletion , setConfirmDeletion ] = useState(false);
    const [formData , setFormData ] = useState({keyword : "" , reason: ""});
    const [loader, setLoader] = useState(false);
    const [countDown , setCountDown ]= useState(5);
    const [cookies, setCookie, removeCookie] = useCookies();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    let interval;
    
    const toastConfig = {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        // Set the z-index for the toast notifications
        zIndex: 10000, // Set the desired z-index value
      };
    
      // Apply the configuration for all toast notifications
      toast.configure(toastConfig);
    
      useEffect(()=>{
       
        if(isModalEnabled && confirmDeletion){
            interval = setInterval(() => {
                setCountDown((prevCountdown) => prevCountdown - 1);
              }, 1000);
            
            
        }

        return () => clearInterval(interval);

      },[confirmDeletion])



      useEffect(()=>{
        if(countDown <= 0){
            // console.log('running')
            clearInterval(interval);
            setIsModalEnabled(false);
        }

      },[countDown])

    function logoutHandler() {
        dispatch(logout());
        removeCookie("authToken", { path: "/" });
        navigate("/courses");
    }


    function deleteHandler(){
        setLoader(true);
        if(formData?.keyword?.toLocaleLowerCase() !== "delete"){
            toast.error("Enter Delete Keyword");
            setLoader(false);
            return;
        }
    
        dispatch(deleteUser(formData?.reason , (successObj)=>{
   
            setLoader(false);
            setConfirmDeletion(true);
            setTimeout(()=>{
                logoutHandler()
            },2000)


        } , (errorObj)=>{ setLoader(false); toast.error(errorObj);}))
    }
   
    const spinner = ()=>{
        return (
          <div className={`w-8 h-8 rounded-full border-4 border-[#E06064] border-t-transparent animate-spin`}>
          </div>
        )
      }

      console.log(countDown);

    if(isModalEnabled && !confirmDeletion){
    return (
        <div>
        <Dialog open={isModalEnabled} onClose={() => null}
                as="div"
                style={{ zIndex: '10' }}
                className="fixed inset-0 z-10 overflow-y-auto flex md:justify-start md:mt-20 -mt-10 justify-center flex-col items-center">
                <Dialog.Overlay className="fixed inset-0 bg-black opacity-70 z-10" />
                <Dialog.Title />
                <Dialog.Description />
            
                <div className='relative bg-white z-10 w-[95%] md:w-[32%] rounded-xl flex flex-col justify-center py-4 px-4 items-center md:p-4 text-center shadow-2xl'>
                    <div className='w-[247px] h-[247px]'>
                        <img
                            urlEndpoint="https://assets.learntube.ai/files/"
                            src='https://assets.learntube.ai/files/Profile-section/delete-user.svg?updatedAt=1690268616824'
                            transformation={[{
                                "height": "150",
                                "width": "150",
                            }]}
                            className="object-cover"
                        />
                    </div>
                    <div className='w-full text-[24px] font-bold leading-tight'>Are you sure you want to delete your account?</div>
                    <div className='w-full text-[16px] font-normal leading-tight mt-2 '>If you do so, your account cannot be recovered.</div>
                    <div className='w-full flex flex-col justify-center items-start mt-4'>
                        <div className='text-[14px] font-medium'>
                        To confirm, type <span className='font-bold text-[#E06064]'>Delete</span> in the box below<span className='font-bold text-[#E06064]'>*</span>
                        </div>
                        <input className='border-2 w-full rounded-sm p-1' value={formData?.keyword} onChange={(e)=> setFormData((prev)=> ({...prev , keyword : e.target.value}))}/>
                    </div>
                    <div className='w-full flex flex-col justify-center items-start mt-4' >
                        <div className='text-[14px] font-medium'>
                        Reason for deletion
                        </div>
                        <input className='border-2 p-1 w-full rounded-sm ' value={formData?.reason} onChange={(e)=> setFormData((prev)=> ({...prev , reason : e.target.value}))}/>
                    </div>


                    <div className='border-2 w-full mt-6 flex flex-row justify-between items-center'>
                        <button className='w-[48%] flex flex-col justify-center items-center rounded-lg p-2 border-2 border-[#E06064] text-[#E06064] bg-white text-[16px] font-bold ' onClick={(e)=> deleteHandler()}>{loader ? spinner() : 'Delete Account'}</button>
                        <button className='w-[48%] rounded-lg p-2 border-2 border-[#13B284] text-white bg-[#13B284] text-[16px] font-bold ' onClick={(e)=> setIsModalEnabled(false)}>Cancel</button>
                    </div>
                </div>
               
                    
                    
                </Dialog>
        </div>
    )
    }
    else if(isModalEnabled && confirmDeletion){
        return (<div>
            <Dialog open={isModalEnabled} onClose={() => null}
                    as="div"
                    style={{ zIndex: '10' }}
                    className="fixed inset-0 z-10 overflow-y-auto flex md:justify-center md:mt-20 -mt-10 justify-center flex-col items-center">
                    <Dialog.Overlay className="fixed inset-0 bg-black opacity-70 z-10" />
                    <Dialog.Title />
                    <Dialog.Description />
                
                    <div className='relative bg-white z-10 w-[95%] md:w-[32%] rounded-xl flex flex-col justify-center py-4 px-4 items-center md:p-4 text-center shadow-2xl'>
                        <div className='w-[252px] h-[162px]'>
                            <img
                                urlEndpoint="https://assets.learntube.ai/files/"
                                src='https://assets.learntube.ai/files/Profile-section/task-done.svg?updatedAt=1690268616774'
                                transformation={[{
                                    "height": "150",
                                    "width": "150",
                                }]}
                                className="object-cover"
                            />
                        </div>
                        <div className='text-[24px] font-bold mt-2'>Account Deleted</div>
                        <div className='text-[16px] countdown-text'>Redirecting in {countDown}
                            <span className="dot-1">.</span>
                            <span className="dot-2">.</span>
                            <span className="dot-3">.</span>
                        </div>
                       
                    </div>
                   
                        
                        
                    </Dialog>
            </div>);
    }
    else{
        return <></>;
    }
  
}

export default DeletionModal
