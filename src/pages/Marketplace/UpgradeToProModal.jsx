import React from 'react'
import { Dialog } from '@headlessui/react'
import { IKImage } from 'imagekitio-react'
import { useNavigate } from 'react-router-dom'

const UpgradeToProModal = ({isModalEnabled,setIsModalEnabled}) => {
    const navigate = useNavigate();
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
          src={'https://assets.learntube.ai/files/Marketplace-Dummy/imag1.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1663055956013'}
          transformation={[
            {
              height: "160",
              width: "160",
            },
          ]}
          className="h-52"
        />
        <div className='mt-2 font-bold text-xl text-center '>Earn Rewards like iPhones for Learning!</div>
        <div className='mt-2  text-sm font-medium text-center space-y-0'>This is a premium feature. Upgrade to unlock access to the marketplace & redeem your coins for rewards worth up to Rs. 1 Lakh.</div>
        <div className='flex flex-row w-full mt-6 mb-4'>
            <button className='px-5 py-2 text-sm font-medium rounded-sm  mr-1 border-2 border-yellow-300 w-1/2' onClick={(event)=> {setIsModalEnabled(false)}} >Not Now</button>
            <button className='px-5 py-2 text-sm font-medium rounded-sm w-1/2 ml-1 ' style={{background: 'linear-gradient(238.65deg, #F59E0B 16.15%, #FFCE31 86.12%)'}} onClick={(event)=> navigate('/pricing')}>Upgrade To Pro</button>
        </div>
        
        </div>
          
        </Dialog>
    </div>
  )
}

export default UpgradeToProModal
