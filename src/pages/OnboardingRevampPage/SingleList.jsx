import { faChevronRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

const SingleList = ({ name, slug, imageLink, handleDomainSelection, step, selected, index }) => {

    return (
        <div className={`bg-[#2D4F71] mb-2 flex items-center hover:opacity-70 py-2.5 px-2 rounded-lg ${selected === name ? 'border-2 border-[#00C838]' : ''} cursor-pointer`} onClick={() => {
            if(step === 1) {
                handleDomainSelection(slug, name)
            }else{
                handleDomainSelection(slug, index)
            }
        }}>
            <img src={imageLink} width={step === 1 ? 21 : step === 2 ? 36 : step === 3 ? 24 : 24} height={step === 3 ? 24 : 20} alt="personalize image" />
            <p className='flex-1 text-sm font-semibold ml-3'>{name}</p>
            <FontAwesomeIcon icon={faChevronRight} className='text-lg mr-1'/>
        </div>
    )
}

export default SingleList