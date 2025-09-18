import React, { Fragment } from 'react'
import { Menu, Transition } from '@headlessui/react';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const SkillFilter = ({ filters, skillFilter, handleFilterChange }) => {
    return (
        <Menu as="div" className="relative mr-2">
            <div>
                <Menu.Button className="w-40 md:w-80 flex justify-between text-xs md:text-lg font-medium p-1 md:p-2 rounded-md border-2 border-teal-500 text-teal-500">
                    <h3 className=''>Skills</h3>
                    <FontAwesomeIcon
                        icon={faChevronDown}
                        className="text-teal-500 md:text-lg my-auto"
                    />
                </Menu.Button>
            </div>

            <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
            >
                <Menu.Items className="origin-top-right absolute right-0 mt-1 rounded-md shadow-2xl bg-white ring-1 ring-black ring-opacity-5 focus:outline-none md:w-80 z-10">
                    <div className='p-1 md:p-0'>
                        {filters[1].options.map((option, optionIdx) => (
                            <div
                                key={option.value}
                                className="flex items-center px-1 md:px-4 py-1 md:py-1.5 hover:bg-gray-100"
                            >
                                <input
                                    id={`filter-${filters[1].id}-${optionIdx}`}
                                    name={`${filters[1].id}[]`}
                                    defaultValue={option.value}
                                    type="checkbox"
                                    defaultChecked={skillFilter.includes(option.value)}
                                    className="md:h-3 md:w-3 border-gray-300 rounded text-gray-700 focus:ring-[#16816E] cursor-pointer"
                                    onChange={(e) =>
                                        handleFilterChange(e, filters[1].name)
                                    }
                                />
                                <label
                                    htmlFor={`filter-${filters[1].id}-${optionIdx}`}
                                    className="ml-2 md:ml-3 text-xs md:text-sm text-gray-700 cursor-pointer"
                                >
                                    {option.label}
                                </label>
                            </div>
                        ))}
                    </div>
                </Menu.Items>
            </Transition>
        </Menu>
    )
}

export default SkillFilter