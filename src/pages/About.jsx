import React from 'react'

const About = () => {
  return (
    <>
    <div className='p-10'>
    <hr />
    <h1 className='text-center font-bold text-blue-800 text-3xl mt-3'>About Us</h1>

    <h3 className='font-bold text-xl text-blue-800 mb-3 mt-2'>Who We Are</h3>
    <p>
    SkillSwap is a platform built to connect learners and teachers through the power of skill exchange. 
    We believe that everyone has something valuable to offer and something new to learn.
    </p>

    <h3 className='font-bold text-xl text-blue-800 mb-3 mt-2'>Our Mission</h3>
    <p>
      Our mission is to make learning accessible, affordable, and community-driven. 
      By enabling users to swap skills, we encourage collaboration, personal growth, 
      and a culture of sharing knowledge.
    </p>

    <h3 className='font-bold text-xl text-blue-800 mb-3 mt-2'>What We Offer</h3>
    <p>
      <ul>
        <li>💠 Browse and connect with people who share skills.</li>
        <li>💠 Offer your expertise in exchange for learning something new.</li>
        <li>💠 Build meaningful connections within a global learning community.</li>
      </ul>
    </p>

    <h3 className='font-bold text-xl text-blue-800 mb-3 mt-2'>Our Values</h3>
    <p>
      <ul>
        <li><strong>Collaboration: </strong>Learning works best when shared.</li>
        <li><strong>Accessibility: </strong>Knowledge should be available to everyone, everywhere.</li>
        <li><strong>Trust: </strong>We promote safe, respectful, and fair exchanges between users.</li>
      </ul>
    </p>
    </div>
    </>
  )
}

export default About