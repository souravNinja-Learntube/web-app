import React from 'react'

const AboutUs = ({aboutRef}) => {
  return (
    <div ref={aboutRef} className='text-white flex flex-col items-center pb-3 mx-3 my-3 md:mx-24'>
        <h2 className='uppercase text-2xl font-bold text-center mb-3 text-yellow-600'>About Us</h2>
        <p className='md:text-base text-sm text-justify md:text-center'>LearnTube by CareerNinja is global, AI-driven product that transforms the scattered content of the internet and YouTube into bite-sized courses complete with a structured path, auto-generated assessments &amp; peer-interactions.</p>
        <p className='md:text-base text-sm text-justify md:text-center'>We have 5 Lakh Learners, across 64 different countries &amp; 2112 cities in India. LearnTube provides 200+ Skill courses in domains like Tech, Marketing, Data Science and Design. These courses are rated an awesome 4.8/5 &amp; are delivered through an easy-to-use Whatsapp Bot, a mobile and a web app. Our courses are co-certified by global brands liks Canva, Zoho, Hootsuite, Semrush, Wix &amp; more while 900+ companies including brands like Amazon, Schbang, Foxymoron, Publicis media, Popxo, DU Times hire from us.</p>
    </div>
  )
}

export default AboutUs