import React, { Fragment } from 'react'
import { Menu, Transition } from '@headlessui/react';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

function classNames(...classes) {
    return classes.filter(Boolean).join(' ');
}

const SortBy = ({ sortOptions, setCurrentSort }) => {
    return (
        <Menu as="div" className="relative inline-block text-left">
            <div>
                <Menu.Button className="w-24 md:w-auto group flex justify-between text-xs md:text-sm p-2 rounded-md font-medium border-2 text-gray-700 hover:text-gray-900">
                    <h3 className='lg:pr-16'>Sort by</h3>
                    <FontAwesomeIcon
                        icon={faChevronDown}
                        className="flex-shrink-0 mr-1 ml-1 md:h-5 md:w-5 text-gray-400 group-hover:text-gray-500"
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
                <Menu.Items className="w-full origin-top-right absolute right-0 mt-2 md:w-40 rounded-md shadow-2xl bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
                    <div className="py-1">
                        {sortOptions.map((option) => (
                            <Menu.Item
                                key={option.name}
                                onClick={(e) => setCurrentSort(e.target.text)}
                            >
                                {({ active }) => (
                                    <a
                                        href={option.href}
                                        className={classNames(
                                            option.current
                                                ? 'font-medium text-gray-900'
                                                : 'text-gray-500',
                                            active ? 'bg-gray-100' : '',
                                            'block px-2 py-1 md:px-4 md:py-2 text-xs md:text-sm'
                                        )}
                                    >
                                        {option.name}
                                    </a>
                                )}
                            </Menu.Item>
                        ))}
                    </div>
                </Menu.Items>
            </Transition>
        </Menu>
    )
}

export default SortBy