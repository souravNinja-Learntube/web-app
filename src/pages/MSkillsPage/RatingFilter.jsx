import React, { Fragment } from 'react'
import { Menu, Transition } from '@headlessui/react';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import ReactStars from 'react-rating-stars-component';

const RatingFilter = ({ filters, ratingFilter, handleFilterChange }) => {
    return (
        <Menu as="div" className="relative mr-2">
            <div>
                <Menu.Button className="w-28 md:w-36 flex justify-between text-xs md:text-lg font-medium p-1 md:p-2 rounded-md border-2 border-teal-500 text-teal-500">
                    <h3 className='mr-4'>Rating</h3>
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
                <Menu.Items className="w-28 md:w-36 origin-top-right absolute right-0 mt-1 rounded-md shadow-2xl bg-white ring-1 ring-black ring-opacity-5 focus:outline-none cursor-pointer z-10">
                    <div className="p-1 md:px-0 md:py-1">
                        {filters[0].options.map((option, optionIdx) => (
                            <div
                                key={option.value}
                                className="flex items-center px-1 md:px-4 py-1 hover:bg-gray-100"
                            >
                                <input
                                    id={`filter-${filters[0].id}-${optionIdx}`}
                                    name={`${filters[0].id}[]`}
                                    defaultValue={option.value}
                                    type="checkbox"
                                    defaultChecked={ratingFilter.includes(option.value)}
                                    className="h-3 w-3 border-gray-300 rounded text-gray-700 focus:ring-[#16816E] cursor-pointer"
                                    onChange={(e) =>
                                        handleFilterChange(e, filters[0].name)
                                    }
                                />
                                <label
                                    htmlFor={`filter-${filters[0].id}-${optionIdx}`}
                                    className="ml-2 md:ml-3 text-xs md:text-sm text-gray-700 flex gap-1 md:gap-2 cursor-pointer"
                                >
                                    {option.label}
                                    <ReactStars
                                        size={12}
                                        value={option.label}
                                        edit={false}
                                        color="white"
                                    />
                                </label>
                            </div>
                        ))}
                    </div>
                </Menu.Items>
            </Transition>
        </Menu>
    )
}

export default RatingFilter