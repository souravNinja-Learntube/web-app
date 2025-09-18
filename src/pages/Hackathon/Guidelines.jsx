import React from 'react'

const Guidelines = ({guideRef}) => {
  return (<div ref={guideRef} className='mx-5 md:mx-24'>
    <div className='text-white my-3'>
        <h3 className='text-2xl text-yellow-600 font-bold pb-2 uppercase'>Hygiene Guidelines</h3>
        <ul className='list-disc text-base text-justify leading-relaxed'>
            <li className='pb-1'>You will have 3 hours to work on your app design.</li>
            <li><span className='font-bold'>The event will be hosted by Team LearnTube along with Mentor Dulal Deb, UI/UX designer at Maersk</span> & your judge for the event. You may seek guidance from the judge if needed. The Judge will be present to give you clues and tips! So stay tuned!.</li>
            <li>The competition will be conducted on zoom/ google meet strictly with the candidate system cameras on.</li>
            <li>No phone calls are to be made during the event.</li>
            <li>Respect the time limit set for the competition.</li>
            <li>No plagiarization. Any idea or design used must be original or with the necessary permissions obtained.</li>
            <li>Do not use any copyrighted or trademarked material unless you have obtained the necessary permissions and licenses.</li>
            <li>Ensure that your design and submission meets the competition requirements and guidelines.</li>
            <li>Do not use inappropriate language or behavior: Avoid using offensive or discriminatory language, or engaging in any behavior that could be deemed inappropriate or disrespectful towards other participants or judges.</li>
            <li>Accept feedback from judges and organizers in a respectful and constructive manner.</li>
            <li>Your submission should be either in pdf or ppt format in a form shared by Team LearnTube at the end of the competition. </li>
            <li>No submissions will be accepted post submission deadlines.</li>
        </ul>

    </div>
    <hr className='my-5'/>
    <div className='text-white'>
            <h3 className='text-2xl text-yellow-600 font-bold pb-2 uppercase'>Competiton Guidelines</h3>
            <ul className='list-disc text-base text-justify leading-relaxed'>
                <li className='pb-1'><span className='font-bold'>Define the main problem areas of the existing LearnTube app</span> and identify the primary user persona or personas for the redesign.</li>
                <li className='pb-1'><span className='font-bold'>Review the existing LearnTube app and identify elements that need to be improved,</span> such as user interface, navigation, content curation, and personalized learning pathways.</li>
                <li className='pb-1'>Use a design tool such as <span className='font-bold'>Sketch, Figma or Adobe XD</span> to create a basic wireframe for the redesigned app. Focus on key features and prioritize them based on importance.</li>
                <li className='pb-1'><span className='font-bold'>Create a design style guide and choose a color scheme</span> and typography that aligns with LearnTube's branding.</li>
                <li className='pb-1'><span className='font-bold'>Create a high-fidelity prototype</span> of the redesigned app using the wireframe and style guide. Focus on key features that will make the app user-friendly and engaging.</li>
                <li className='pb-1'><span className='font-bold'>Conduct user testing on the prototype with a small group of people that represent the user persona.</span> Gather feedback and insights to iterate and improve the design.</li>
                <li className='pb-1'><span className='font-bold'>Revise the prototype based on user feedback</span> and finalize the design.</li>
                <li className='pb-1'><span className='font-bold'>Develop a pitch deck that showcases the redesigned app</span> and explains the key features and benefits to potential investors or stakeholders.</li>
                <li className='pb-1'><span className='font-bold'>Submit/ Present the pitch deck to a our group of judges,</span> explaining the design choices and user research that went into the redesigned app.</li>
            </ul>
        </div>
        <hr className='my-5'/>
        <div className='text-white my-3'>
            <h3 className='text-2xl text-yellow-600 font-bold pb-2 uppercase'>Themes to keep in mind</h3>
            <ul className='list-disc text-base text-justify leading-relaxed'>
                <li  className='pb-1'><span className='font-bold'>User-centric design:</span> Focus on creating an app that is intuitive, user-friendly, and provides a personalized learning experience for the user. The design should be tailored to the needs of the user persona.</li>
                <li><span className='font-bold'>Visual consistency:</span> Use a consistent color scheme, typography, and iconography throughout the app to create a cohesive visual experience. This will help users to navigate the app more easily and improve overall usability.</li>
                <li><span>Seamless navigation:</span> Create a navigation system that is intuitive and easy to use. Users should be able to find the content they need quickly and easily.</li>
                <li><span className='font-bold'>Relevant and engaging content:</span> The content presented in the app should be relevant, engaging, and high-quality. Ensure that the app provides a wide range of learning materials that appeal to the user persona and covers different topics and levels of difficulty.</li>
                <li><span className='font-bold'>Personalized learning pathways:</span> Allow users to create a personalized learning journey based on their interests, skill level, and learning goals. The app should provide recommendations and suggestions for learning materials based on the user's activity and performance.</li>
                <li><span className='font-bold'>AI-based features:</span> Leverage AI technology to create features such as chatbots, virtual tutors, and personalized assessments to enhance the learning experience and make the app more engaging.</li>
                <li><span className='font-bold'>Social interaction:</span> Allow users to interact with other learners and teachers through social features such as discussion forums, peer reviews, and collaboration tools. This will create a sense of community and improve user engagement.</li>
            </ul>
            <hr className='my-5'/>
        </div>
        </div>

  )
}

export default Guidelines