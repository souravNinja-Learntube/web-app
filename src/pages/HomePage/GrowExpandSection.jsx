// import { useEffect } from 'react';
import AnimatedNumber from 'react-animated-number';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCirclePlay, faComment, faQuestionCircle, faAward, faLightbulb } from '@fortawesome/free-solid-svg-icons'

const GrowExpandSection = () => {
    return (
        <div className="mx-1 grid grid-cols-2 md:grid-cols-5 gap-2 md:gap-10 mb-5">
            <div className='text-center'>
                <div className="bg-orange-200 rounded-xl px-2 md:px-5 py-4 md:py-8 m-2 md:m-3 text-3xl md:text-5xl">
                    <FontAwesomeIcon className='text-black' icon={faCirclePlay} />
                </div>
                <AnimatedNumber component="text" value={2453}
                    style={{
                        transition: '0.8s ease-out',
                        fontSize: (document.innerWidth > 768 ? 42 : 26),
                        transitionProperty:
                            'background-color, color, opacity'
                    }}
                    duration={2500}
                    formatValue={n => Math.trunc(n)}
                />
                <h2 className='text-sm md:text-lg font-bold'>Lessons</h2>
            </div>
            <div className='text-center'>
                <div className="bg-red-200 rounded-xl px-2 md:px-5 py-4 md:py-8 m-2 md:m-3 text-3xl md:text-5xl">
                    <FontAwesomeIcon className='text-black' icon={faLightbulb} />
                </div>
                <AnimatedNumber component="text" value={419}
                    style={{
                        transition: '0.8s ease-out',
                        fontSize: (document.innerWidth > 768 ? 42 : 26),
                        transitionProperty:
                            'background-color, color, opacity'
                    }}
                    duration={2500}
                    formatValue={n => Math.trunc(n)}
                />
                <h2 className='text-sm md:text-lg font-bold'>Micro-Skills</h2>
            </div>

            <div className='text-center'>
                <div className="bg-purple-200 rounded-xl px-2 md:px-5 py-4 md:py-8 m-2 md:m-3 text-3xl md:text-5xl">
                    <FontAwesomeIcon className='text-black' icon={faQuestionCircle} />
                </div>
                <AnimatedNumber component="text" value={10129}
                    style={{
                        transition: '0.8s ease-out',
                        fontSize: (document.innerWidth > 768 ? 42 : 26),
                        transitionProperty:
                            'background-color, color, opacity'
                    }}
                    duration={2500}
                    formatValue={n => Math.trunc(n)}
                />
                <h2 className='text-sm md:text-lg font-bold'>Quizzes</h2>
            </div>
            <div className='text-center'>
                <div className="bg-green-200 rounded-xl px-2 md:px-5 py-4 md:py-8 m-2 md:m-3 text-3xl md:text-5xl">
                    <FontAwesomeIcon className='text-black' icon={faComment} />
                </div>
                <AnimatedNumber component="text" value={2200}
                    style={{
                        transition: '0.8s ease-out',
                        fontSize: (document.innerWidth > 768 ? 42 : 26),
                        transitionProperty:
                            'background-color, color, opacity'
                    }}
                    duration={2500}
                    formatValue={n => Math.trunc(n)}
                />
                <h2 className='text-sm md:text-lg font-bold'>Comments On Forums</h2>
            </div>
            <div className='text-center'>
                <div className="bg-indigo-100 rounded-xl px-2 md:px-5 py-4 md:py-8 m-2 md:m-3 text-3xl md:text-5xl">
                    <FontAwesomeIcon className='text-black' icon={faAward} />
                </div>
                <AnimatedNumber component="text" value={864}
                    style={{
                        transition: '0.8s ease-out',
                        fontSize: (document.innerWidth > 768 ? 42 : 26),
                        transitionProperty:
                            'background-color, color, opacity'
                    }}
                    duration={2500}
                    formatValue={n => Math.trunc(n)}
                />
                <h2 className='text-sm md:text-lg font-bold'>Certificates Awarded</h2>
            </div>
        </div >
    );
}

export default GrowExpandSection;