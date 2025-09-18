const checklistData = [
    'Share in 6+ large WhatsApp groups (including your college and work ones)',
    'Share with 30+ friends',
    'Invite your Google contacts',
    'Create an Instagram story with your referral link',
    'Follow-up and remind all of the above people. Following up increases the chance of the person signing up by 140%!'
];

const WinnerChecklist = () => {
    return (
        <div className="mt-5 md:mt-10 w-full flex flex-col justify-center md:justify-start items-center md:items-start md:mx-5 text-[#9B9B9B]">
            <h1 className="text-sm md:text-2xl font-bold ">Checklist That Our Winners Followed to <span className="font-bold text-teal-500">Earn Their iPhone</span></h1>
            <ul className="list-disc md:ml-10">
                {
                    checklistData.map((item, idx) => (
                        <li className="text-sm md:text-xl py-2 font-semibold" key={idx}>{item}</li>
                    ))
                }
            </ul>
        </div>
    );
}

export default WinnerChecklist;