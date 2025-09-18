export default function ExtensionSidebar({ currentStep, setCurrentStep }) {

    return (
        <div className="w-full h-full flex flex-col justify-start items-center my-10">
            <div className={`w-full flex justify-start items-center py-2 pl-8 mb-10 ${currentStep === 1 && 'bg-cyan-700'}`}>
                <div className={`w-8 h-8 rounded-full flex justify-center items-center mr-6 font-bold text-cyan-800 ${currentStep === 1 ? 'bg-white' : 'bg-cyan-500'}`}>
                    <p>1</p>
                </div>
                <div className="text-lg">
                    <h5>STEP 1</h5>
                    <small>Sign In</small>
                </div>
            </div>
            <div className={`w-full flex justify-start items-center py-2 pl-8 mb-10 ${currentStep === 2 && 'bg-cyan-700'}`}>
                <div className={`${currentStep === 2 ? 'bg-white' : 'bg-cyan-500'} text-cyan-800 font-bold relative w-8 h-8 rounded-full flex justify-center items-center mr-6 before:w-0.5 before:h-20 before:border-dotted before:border-l-2 before:bottom-8 before:left-auto before:absolute before:content-[''] after:w-0.5 after:h-20 after:border-dotted after:border-l-2 after:top-8 after:left-auto after:absolute after:content-['']`}>
                    <p>2</p>
                </div>
                <div className="text-lg">
                    <h5>STEP 2</h5>
                    <small>Pin Extension</small>
                </div>
            </div>
            <div className={`w-full flex justify-start items-center py-2 pl-8 mb-10 ${currentStep === 3 && 'bg-cyan-700'}`}>
                <div className={`w-8 h-8 rounded-full flex justify-center items-center mr-6 font-bold text-cyan-800 ${currentStep === 3 ? 'bg-white' : 'bg-cyan-500'}`}>
                    <p>3</p>
                </div>
                <div className="text-lg">
                    <h5>STEP 3</h5>
                    <small>Setup Finished</small>
                </div>
            </div>
        </div >
    )
}