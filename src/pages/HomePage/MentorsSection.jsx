import React from 'react';
import { EXPERT_DATA } from './constants';

function MentorsSection() {
    return (
        <div className="">
            <div className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-2">
                {EXPERT_DATA.map(item => (
                    <div className="relative flex bg-neutral-100 flex-row justify-between items-center m-3 rounded-lg px-1 py-2" key={item.id}>
                        <img className="w-24 h-24 md:w-40 md:h-40"  width={window.innerWidth > 758 ? '160px': '96px'}
                                height={window.innerWidth > 758 ? '160px': '96px'} src={item.heroImg} alt="expert image" />
                        <div className="ml-4">
                            <h4 className='font-bold text-lg md:text-xl text-teal-500'>{item.name}</h4>
                            <h5 className='italic font-semibold text-xs md:text-md text-[#9A9A9A]'>{item.designation}</h5>
                            <p className='mt-4 md:mt-2 font-semibold text-supertiny md:text-xs'>{item.description}</p>
                        </div>
                        <p className='absolute top-0 right-0 text-supertiny rounded-t-r bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-600 font-black h-fit py-1 px-3 rounded-tr-lg'>Premium</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default MentorsSection;