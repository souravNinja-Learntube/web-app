import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Dialog } from "@headlessui/react"
import { faLock } from "@fortawesome/free-solid-svg-icons"
import { useLocation, useNavigate } from "react-router-dom"

export default function UpgradeToPremium({ openModal, onCloseFunction }) {

    const navigate = useNavigate()
    const location = useLocation()
    // console.log(location)

    return (
        <Dialog open={openModal}
            onClose={() => onCloseFunction()}
            as="div"
            className="fixed inset-0 z-10 overflow-y-auto flex md:justify-start md:mt-28 w-full h-full justify-center flex-col items-center" >
            <Dialog.Overlay className="fixed inset-0 bg-black opacity-70 z-10" />
            <Dialog.Title />
            <Dialog.Description />
            <div className="w-2/3 bg-white z-20 flex flex-col justify-start items-center p-4 rounded-lg">
                <FontAwesomeIcon icon={faLock} size="9x" className="text-amber-500" />
                <h2 className="my-4 font-bold text-2xl">This is a premium feature and requires upgrading to premium</h2>
                <div className="flex justify-between items-center w-1/3 my-4">
                    <button className="border-2 p-2 border-amber-500 rounded-lg text-amber-500 font-semibold text-lg" onClick={() => navigate('/pricing?type=coin', { state: { from: location } })}>Buy Coins</button>
                    <button className="bg-amber-500 text-white p-2 rounded-lg font-semibold text-lg border-2 border-amber-500" onClick={() => navigate('/pricing', { state: { from: location } })}>Upgrade to Premium</button>
                </div>
            </div>
        </Dialog>
    )
}