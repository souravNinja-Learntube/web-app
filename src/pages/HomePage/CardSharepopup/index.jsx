import { useState } from "react";
import { faShareNodes } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import SharePopup from "../../../components/SharePopup";
export default function CardSharePopup({ customUrl }) {

    const [openShareModal, setOpenShareModal] = useState(false)
    return (
        <div className="">
            <FontAwesomeIcon
                icon={faShareNodes}
                className='absolute bg-white hover:bg-slate-200 text-gray-500 -right-[10px] shadow-xl top-2.5 right-2 rounded-full py-[7px] px-2 cursor-pointer border border-gray-300'
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setOpenShareModal(true);
                }}
                size="lg"
            />
            <SharePopup
                open={openShareModal}
                setOpen={setOpenShareModal}
                customURL={customUrl}
            />
        </div>
    )
}