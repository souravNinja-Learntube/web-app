import Navbar from "./Navbar";
import HomePage from "./HomePage";
import Registration from "./Registration";
import Guidelines from "./Guidelines";
import AboutUs from "./AboutUs";
import Judges from "./Judges";
import { useRef } from "react";
import './index.css'


function Hackathon() {
    const regRef = useRef()
    const guideRef = useRef()
    const judgeRef = useRef()
    const aboutRef = useRef()
    


    return (
        <div className="w-screen h-screen overflow-x-hidden bg-[#0C4160]" 
        // style={{backgroundImage: 'linear-gradient(to right, #0f0c29, #302b63, #24243e)'}}
        >
            <Navbar
                regRef={regRef}
                guideRef={guideRef}
                judgeRef={judgeRef}
                aboutRef={aboutRef}
            />
            <HomePage
                regRef={regRef}
            />
            <Registration
                regRef={regRef}
            />
            <Guidelines
                guideRef={guideRef}
            />
            <Judges
                judgeRef={judgeRef}
            />
            <AboutUs
                aboutRef={aboutRef}
            />
        </div>
    );
}

export default Hackathon;
