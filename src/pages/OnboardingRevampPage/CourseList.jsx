import React from 'react'
import SingleList from './SingleList'

const CourseList = ({ allCourses, handleDomainSelection }) => {

    return (
        <>
            {allCourses?.map((item, index) => (
                <SingleList item={item} key={index} handleDomainSelection={handleDomainSelection}/>
            ))}
        </>
    )
}

export default CourseList