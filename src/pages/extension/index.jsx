import { useState } from "react";
import ExtensionSidebar from "./ExtensionSidebar";
import PinExtension from "./PinExtension";
import SetupFinished from "./SetupFinished";
import SignInStep from "./SignInStep";

export default function ExtensionPage() {
    const [currentStep, setCurrentStep] = useState(1)

    return (
        <div className="fixed top-0 left-0 w-full h-full z-10 bg-white flex justify-center items-center">
            <div className="sidebar bg-cyan-600 h-full w-1/4 py-3 text-white">
                <ExtensionSidebar currentStep={currentStep} setCurrentStep={setCurrentStep} />
            </div>
            <div className="h-full w-3/4 rounded-r-3xl relative">
                {currentStep === 1 && <SignInStep />}
                {currentStep === 2 && <PinExtension currentStep={currentStep} setCurrentStep={setCurrentStep} />}
                {currentStep === 3 && <SetupFinished />}
                {currentStep < 3 && <button className="absolute bottom-6 right-6 text-lg text-blue-500" onClick={() => setCurrentStep(prev => prev + 1)}>Skip</button>}
            </div>
        </div>
    )
}