import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown, faAngleUp, faArrowCircleDown, faArrowCircleUp, faMinusCircle, faPlusCircle } from "@fortawesome/free-solid-svg-icons";

export default function CustomAccordion({ title, children }) {

    const [isActive, setIsActive] = useState(false);


    const handleAccordionChange = () => {
        setIsActive(!isActive);
    };


    return (
        <div>
            <div
                className={`cursor-pointer font-bold flex justify-between items-center p-2 md:p-2 md:pl-4 shadow-lg w-[100%] rounded`}
                onClick={handleAccordionChange}
            >
                <h2 className='md:text-2xl'>{title}</h2>
                <div className="flex md:gap-2 align-center">

                    <div className="flex md:text-2xl md:ml-10 ml-2 md:mr-2 pt-1">
                        <div className="cursor-pointer ">
                            {isActive ? (
                                <FontAwesomeIcon
                                    icon={faAngleUp}
                                    className="text-[#EEEEEE] border border-slate-500 bg-slate-800 rounded-full w-5 h-5"
                                />
                            ) : (
                                <FontAwesomeIcon
                                    icon={faAngleDown}
                                    className="text-[#EEEEEE] border border-slate-500 bg-slate-800 rounded-full w-5 h-5"
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
            {isActive && <div>{children}</div>}
        </div>
    );
}