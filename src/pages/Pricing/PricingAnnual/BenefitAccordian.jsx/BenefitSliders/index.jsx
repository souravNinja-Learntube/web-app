import React from 'react'
import CertificatePerk from './CertificatePerk'
import ProjectPerk from './ProjectPerk'
import PlacementSupport from '../PlacementSupport'
import CVReview from '../CVReview'
import HiringPartners from './HiringPartners'
import FeedBackBot from '../FeedBackBot'
import WorkshopPerk from './WorkshopPerk'
import AccessToCourses from '../AccessToCourses'

const BenefitSliders = ({point,benefitData}) => {
    console.log('benefitData',benefitData)
    if(point === "Get Unlimited Certifications")
  return (<CertificatePerk/>
  )
  else if(point === "Work on Practical Projects"){
    return (<ProjectPerk projects={benefitData?.data?.projects}/>)
  }
  else if(point === "Placement Support"){
    return (<PlacementSupport />)
  }
  else if(point === "CV & LinkedIn Review"){
    return (<CVReview CvData={benefitData?.data?.cv_before_and_after}/>)
  }
  else if(point === "Doubt & Interview Feedback Bot"){
    return (<FeedBackBot/>)
  }
  else if(point === "Access to our 900+ Hiring Partners"){
    return (<HiringPartners companies={benefitData?.data?.hiring_partners}/>)
  }
  else if(point === "Live Weekly Workshops"){
  return (<WorkshopPerk webinars={benefitData?.data?.missed_webinars}/>)
  }
  else if(point === "Access To All Courses"){
  return (<AccessToCourses courses={benefitData?.data?.skills_of_domain}/>)
  }
  else
  return <></>
  
}

export default BenefitSliders
