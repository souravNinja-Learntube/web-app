import { faXmarkCircle } from '@fortawesome/free-regular-svg-icons'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

const SearchBar = ({ searchValue, setSearchValue, handleCustomSkillSelection }) => {

    const handleSubmit = (e) => {
        e.preventDefault()
        handleCustomSkillSelection()
    }

    return (
        <div className='relative mt-5'>
            <div className='absolute inset-y-0 left-0 pl-3 flex items-center'>
                <FontAwesomeIcon icon={faMagnifyingGlass} className={`text-lg ${searchValue ? 'text-white' : 'text-[#666]'}`}/>
            </div>
            <form onSubmit={handleSubmit}>
                <input 
                    type='text'
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    placeholder='Search for courses'
                    className='w-full rounded-lg placeholder:text-sm md:placeholder:text-base placeholder:font-medium placeholder:text-[#666] bg-transparent pl-10 border-2 goal'
                />
            </form>
            {searchValue && <div className='absolute cursor-pointer inset-y-0 right-0 pr-3 flex items-center' onClick={() => setSearchValue('')}>
                <FontAwesomeIcon icon={faXmarkCircle} className='text-xl'/>
            </div>}
        </div>
    )
}

export default SearchBar