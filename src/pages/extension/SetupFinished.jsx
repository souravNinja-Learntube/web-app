import InfoButton from '../../components/Buttons/InfoButton';

export default function SetupFinished() {
    return (
        <div className="flex flex-col justify-start items-start p-4 w-full h-full">
            <h2 className="text-4xl font-bold text-left pt-6">Setup Finished 🎊</h2>
            <div className="flex justify-between items-center">
                <div className="pt-16">
                    <p>Thank You For Finishing This Guide!</p>
                    <p>Click on the Extension Icon When Browsing Youtube to Start Using This Tool</p>
                    <br />
                    <p>Or Click the Button Below To Get Started!</p>
                    <br />
                </div>
            </div>
            <div className='pt-16 px-auto'>
                <InfoButton buttonText={"Get Started!"} type="primary" onClick={() => { window.location.href = "https://www.youtube.com/watch?v=dgkQ62HO7j4&ab_channel=CareerNinja" }} />
            </div>
        </div>
    )
}