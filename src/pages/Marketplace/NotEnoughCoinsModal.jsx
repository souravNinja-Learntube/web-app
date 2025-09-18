import React from 'react'
import { Dialog } from '@headlessui/react'
import { IKImage } from 'imagekitio-react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const NotEnoughCoinsModal = ({isModalEnabled , setIsModalEnabled}) => {
    const navigate= useNavigate();
    const last_content_played = useSelector(
        (store) => store?.userActivity?.user_last_content_played
      );
  return (
    <div>
        <Dialog
          open={isModalEnabled}
          onClose={() => setIsModalEnabled(!isModalEnabled)}
          as="div"
          className="fixed inset-0 z-10 flex flex-col  items-center justify-center overflow-y-auto"
        >
          <Dialog.Overlay className="fixed inset-0 z-10 bg-black opacity-70" />
          <Dialog.Title />
          <Dialog.Description />
          <div className="z-10 flex w-4/5 px-5 py-3 flex-col items-center justify-center rounded-lg bg-white shadow-2xl md:w-3/5  lg:w-1/4">
          <img
          urlEndpoint="https://assets.learntube.ai/files/"
          src={'https://assets.learntube.ai/files/Marketplace-Dummy/img2.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1663055955534'}
          transformation={[
            {
              height: "160",
              width: "160",
            },
          ]}
          className="h-48  self-start"
        />
        <div className='mt-2 font-bold text-xl text-center '>Oops, you don't have enough coins!</div>
        <div className='mt-2  text-sm font-medium text-center space-y-0'>Keep learning & inviting friends to earn more coins & redeem them for rewards up to Rs. 1 Lakh</div>
        <button className='self-end px-5 py-2 text-sm font-medium rounded-sm mt-4 mb-3 border-2' style={{background: 'linear-gradient(238.65deg, #F59E0B 16.15%, #FFCE31 86.12%)'}}  onClick={(event) => {
              if (last_content_played) {
                navigate(last_content_played);
              } else {
                navigate("/courses");
              }
            }} >Continue Learning</button>
        </div>
          
        </Dialog>
      
    </div>
  )
}

export default NotEnoughCoinsModal
