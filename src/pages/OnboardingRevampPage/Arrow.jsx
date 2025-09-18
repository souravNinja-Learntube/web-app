import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

const Arrow = () => {
    return (
        <div className='bg-white absolute w-6 h-6 top-6 left-6 flex justify-center items-center rounded-full'>
            <FontAwesomeIcon icon={faArrowLeft} className='text-lg text-black font-semibold'/>
        </div>
    )
}

export default Arrow