import InfoButton from '../../components/Buttons/InfoButton';

export default function PinExtension({ currentStep, setCurrentStep }) {
    return (
        <div className="flex flex-col justify-start items-start p-4 w-full h-full">
            <h2 className="text-4xl font-bold text-left pt-6">Pin Extension</h2>
            <div className="flex justify-between items-center">
                <div className="pt-16">
                    <p>To Make The Extension More Accessible, We Recommend To <strong>Pin the Extension</strong>.</p>
                    <p>Follow The Below Steps:</p>
                    <br />
                    <ol>
                        <li>1. Click on the puzzle icon right next to your avataar.</li>
                        <li>2. In dropdown menu, find LearnTube.</li>
                        <li>3. Click the Pin icon until it turns blue.</li>
                    </ol>
                </div>
            </div>
            <div className='pt-16 px-auto'>
                <InfoButton buttonText={"Pinned, Next"} onClick={() => setCurrentStep(prev => prev + 1)} />
            </div>
        </div>
    )
}