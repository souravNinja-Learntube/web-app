import React from 'react'
import { NavLink } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { navigation } from '../../config/navigation'
import { classNames } from '../../utils/classNames'

const BottomBar = () => {
    return (
        <div className="flex justify-evenly absolute bottom-0 p-1 w-screen z-10 bg-slate-600 rounded-t-xl lg:hidden">
            {navigation.map((item, idx) => (
                <div key={idx}>
                    {item.location.includes("BottomBar") ? <NavLink
                        key={item.name}
                        to={item.route}
                        className={({ isActive }) => classNames(
                            isActive ? 'text-white' : 'text-gray-800',
                            'px-3 py-2 rounded-xl text-sm font-medium flex flex-col items-center'
                        )}
                    >
                        <FontAwesomeIcon className="p-1" icon={item.icon} size="lg" />
                        {item.name}
                    </NavLink> : null}
                </div>
            ))}
        </div>
    )
}

export default BottomBar