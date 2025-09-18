import { useState, useRef, useCallback } from "react";
import { Dialog } from "@headlessui/react";
import './index.css';
import useModalData from "../../hooks/useModalData";
import UserModal from "./UserModal";

export default function UsersModal  ({isOpen, setIsOpen}) {

    const [pageNum, setPageNum] = useState(1)
    const { 
        usersData,
        hasNextPage
    } = useModalData(pageNum)

    const intObserver = useRef()
    const lastItemRef = useCallback(item => {
        // if (isLoading) return

        if (intObserver.current) intObserver.current.disconnect()

        intObserver.current = new IntersectionObserver(posts => {
            if (posts[0].isIntersecting && hasNextPage) {
                console.log('we are near the last item');
                setPageNum(prev => prev + 1)
            }
        })

        if (item) intObserver.current.observe(item)
    }, [hasNextPage])

    const content = usersData.map((item, i)=>{
        if (usersData.length === i + 1){
            return <UserModal ref={lastItemRef} key={item.id} item={item}/>
        }
        return <UserModal key={item.id} item={item}/>
    })
    
    
  return (
    <div>
        <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        as="div"
        className="fixed inset-0 z-10 flex md:justify-start md:mt-3 justify-start flex-col items-center"
        >
            <Dialog.Overlay className="fixed inset-0 bg-black opacity-70 z-10" />
            <Dialog.Title/>
            <Dialog.Description/>
            <div className="bg-white my-auto z-10 w-full h-[27.7rem] md:w-[48rem] lg:w-[56.25rem] rounded-xl overflow-y-scroll flex flex-col pb-2">
                <h2 className="text-2xl font-bold py-4 text-center">Our Learners Work At</h2>
                <div className="grid grid-cols-1 gap-2 md:grid-cols-2 mx-2">{content}</div>
            </div>
        </Dialog>
    </div>
  )
}

// scrollable-div mt-6 bg-white overflow-y-scroll z-10 w-[28rem] h-[30.2rem] rounded-2xl flex flex-wrap py-4 px-4 pr-4 md:p-4 text-center shadow-2xl md:w-[900px] md:h-[415px]