import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { NavLink, useLocation } from 'react-router-dom'
import { classNames } from '../../../utils/classNames'
import { navigation } from '../../../config/navigation'

const NavigationToggle = () => {
    const { pathname } = useLocation();

    return (
        <div className="hidden lg:block">
            <div className="flex bg-slate-600 bg-opacity-100 rounded-xl">
                {navigation.map((item, idx) => (
                    <div key={idx}>
                        {item.location.includes("NavBar") ? <NavLink
                            key={item.name}
                            to={item.route}
                            className={({ isActive }) => classNames(
                                isActive ? 'bg-zinc-200 text-gray-700' : 'text-gray-300',
                                'px-3 py-2 rounded-xl text-sm font-medium flex items-center'
                            )}
                        >
                            <FontAwesomeIcon className="p-1" icon={item.icon} size="lg" />
                            {pathname.includes(item.route) && item.name}
                        </NavLink> : null}
                    </div>

                ))}
                <div>
                    logout
                </div>
            </div>
        </div>
    )
}

export default NavigationToggle