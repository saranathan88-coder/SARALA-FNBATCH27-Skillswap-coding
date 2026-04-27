import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {useNavigate}  from 'react-router-dom'
import UserSkill from '../component/UserSkill';
import { motion } from "framer-motion";

import './Home.css'

const mockSkills = [
  { 
    id: 1, 
    title:"Acoustic Guitar for Beginners",
    category:"Music",
    info:"Learn the fundamentals of acoustic guitar including chords, strumming patterns, and your first songs. Perfect for absolute beginners!",
    name: "Guitar", 
    level:"Beginner",
    session:"1 hour/session",
    user: "Sarah Chen" ,
    rating:"4.9",
    city:"San Francisco, CA",
    image: '/images/guitat.jpg'
  },
  { 
    id: 2, 
    title:"Italian Cuisine Masterclass",
    category:"Cooking",
    info:"Master authentic Italian cooking techniques. From pasta-making to perfecting your risotto - learn from a professional chef.",
    name: "Italian cooking", 
    level:"Intermediate",
    session:"2 hour/session",
    user: "Marcus Johnson" ,
    rating:"5",
    city:"Austin, TX",
    image: '/images/cooking1x.jpg' 
  },
  { 
    id: 3, 
    title:"React & Modern Web Development",
    category:"Technology",
    info:"Build modern web applications with React, TypeScript, and best practices. Includes hooks, state management, and deployment.",
    name: "React", 
    level:"Intermediate",
    session:"90 minutes/session",
    user: "Emma Rodriguez" ,
    rating:"4.8",
    city:"Seattle, WA",
    image: '/images/download2.jpg'
  }
];


const Home = () => {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("skills")) || [];

    // give unique ids if needed
    const updatedStored = stored.map((s, i) => ({
      ...s,
      id: mockSkills.length + i + 1
    }));

    setSkills([...mockSkills, ...updatedStored]);
  }, []);

  const navigate = useNavigate();
  
  const handleClick = (skill) => {
  navigate(`/userskill/${skill.id}`, { state: skill });
  };

  return (
    <>
    <div id="animated-bg" className='bg-[url(/images/skill.jpg)] bg-cover bg-center h-120 w-full p-15'>
        <h1 className='text-5xl text-white text-center font-bold'>Welcome to Skill<span className='text-yellow-500'>Swap</span></h1><br />
        <p className='text-white text-2xl text-yellow-300 font-bold p-5 text-center'>
          Learn anything.Teach what you love.
        </p>
        <p className='text-2xl text-purple-700 font-bold p-2 text-center'>
          Trade Skills, Grow Together
        </p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
        className='text-white text-lg p-2'>
            SkillSwap is a platform where people connect to teach what they know and learn what they don't—for free. 
            Whether it's coding, design, music, or language exchange, you can find someone to swap skills with, 
            build connections, and grow together.
        </motion.p><br />
        
          <motion.div animate={{ x: [0, 20, 0] }} transition={{ repeat: Infinity, duration: 4 }}
            className="flex justify-center items-center">
            <Link to="/browse">
            <button className="w-45 bg-blue-700 transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-100 hover:bg-indigo-500 p-3 rounded-xl text-white font-medium text-center text-m mr-5">
           <i class="fa-solid fa-magnifying-glass"></i>  Browse Skill
            </button></Link>

            <Link to="/skills">
            <button className="w-45 bg-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-100 hover:bg-indigo-500 p-3 rounded-xl text-black font-bold text-center text-m">
            Share Your Skills <i class="fa-solid fa-right-long"></i>
            </button>
            </Link>
          </motion.div>

    </div><br /><br />

    {/* <div className='bg-linear-to-r from-blue-500 to-purple-500 flex p-5 mb-10 h-70'>

      <motion.div animate={{ x: [0, 20, 0] }} transition={{ repeat: Infinity, duration: 4 }}>
      🎨 Design ↔ 💻 Coding ↔ 🎥 Editing
      </motion.div> */}

      {/* <div id="move" className='p-2'>Python</div>
      <div id="move" className='p-2'>Design</div>
      <div id="move" className='p-2'>Marketing</div>
      <div id="move" className='p-2'>React</div>
      <div id="move" className='p-2'>Photography</div> */}
    {/* </div> */}



    <div className='text-center'>
      <h1 className='text-2xl text-black text-center font-bold mt-7'>How  Skill<span className='text-blue-600'>Swap</span>  Works?</h1><br />
      <div className='transition' id="grid_column">
        <div className='w-80 shadow-xl/30 p-5 rounded-xl'>
          <h2 className='text-center mb-3 font-bold'>
            <i className="fa-solid fa-image-portrait" style={{ color: "blue", fontSize: "25px" }}></i>  Create a Profile</h2>
          <p className='mb-3'>Discover people with matching interests and skills.</p>
          <p className='mb-3 text-red-900 font-bold'>Use filters and search to find users who match your learning or teaching goals.</p>
        </div>
         <div className='w-80 shadow-xl/30 p-5 rounded-xl'>
          <h2 className='text-center mb-3 font-bold'>
          <i className="fa-solid fa-magnifying-glass"  style={{ color: "blue", fontSize: "25px" }}></i>  Browse Users</h2>
          <p className='mb-3'>Discover people with matching interests and skills.</p>
          <p className='mb-3 text-red-900 font-bold'>Use filters and search to find users who match your learning or teaching goals.</p>
        </div>
        <div className='w-80 shadow-xl/30 p-5 rounded-xl'>
          <h2 className='text-center mb-3 font-bold'>
            <i className="fa-solid fa-hand-holding-hand" style={{ color: "blue", fontSize: "25px" }}></i>  Send Connection Requests</h2>
          <p className='mb-3'>Reach out to users you'd like to connect with.</p>
          <p className='mb-3 text-red-900 font-bold'>Send a request to start a skill swap. You both must accept to start chatting.</p>
        </div>
        <div className='w-80 shadow-xl/30 p-5 rounded-xl'>
          <h2 className='text-center mb-3 font-bold'>
            <i className="fa-brands fa-rocketchat" style={{ color: "blue", fontSize: "25px" }}></i>  Start Chatting</h2>
          <p className='mb-3'>Coordinate with your match to begin the exchange.</p>
          <p className='mb-3 text-red-900 font-bold'>Use the built-in chat to discuss what and how you want to learn or teach.</p>
        </div>
        <div className='w-80 shadow-xl/30 p-5 rounded-xl'>
          <h2 className='text-center mb-3 font-bold'>
            <i className="fa-solid fa-people-roof" style={{ color: "blue", fontSize: "25px" }}></i>  Learn & Teach Together</h2>
          <p className='mb-3'>Swap skills, help each other grow, and keep the cycle going.</p>
          <p className='mb-3 text-red-900 font-bold'>Enjoy teaching what you know and learning something new—it's a win-win.</p>
        </div>
      </div>
    </div><br /><br />

    <div className='flex justify-between ml-10 mr-10'>
    <h1 className='font-bold text-4xl mb-5'>Featured Skills</h1>
    <div><button className='text-lg font-bold p-1 w-30 border rounded-lg'><Link to="/browse" >View All ➡️</Link></button></div>
    </div>
    <h4 className='ml-10 mr-10 font-medium text-lg'>Popular skills being shared right now</h4>
    <div className="grid gap-7 p-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-zinc-100 mt-8 mb-5 rounded-lg">
    {skills.slice(0, 3).map((skill) => {
    return (
    <div className='m-3 bg-white p-5 rounded-lg' key={skill.id}>
      <img className='rounded-xl mb-3'
      src={skill.image} alt={skill.title}
      style={{ height: '200px', width: '300px', objectFit: 'cover' }} />

      <h4 className='font-bold'>{skill.title}</h4>

      <div className='flex mt-3 mb-4'>
        <h4 className='font-medium mr-5'>{skill.name}</h4>
        <h4 className='bg-blue-200 rounded-lg font-bold text-blue-900'>
          {skill.level}
        </h4>
      </div>

      <p className='mb-2'><strong>{skill.category}</strong>&nbsp; &nbsp; ⭐ {skill.rating}</p>
      <p className='mb-2'><strong>🕧</strong> {skill.session}</p>
      <p><strong>By</strong> {skill.user}</p>

      <button key={skill.id} onClick={() => handleClick(skill)}
      className='w-75 bg-black text-white font-bold p-2 mt-2 mb-2 rounded-lg'>
      View Details
      </button>
    </div>
  );
  })}
  </div>

  <div className='bg-linear-to-r from-blue-500 to-purple-500 flex justify-between item-center p-15 mb-10'>
      <div>
        <h1 className='text-white font-bold text-3xl'>1,200+</h1>
        <h5 className='text-red-900 font-bold text-xl'>Active Members</h5>
      </div>
      <div>
        <h1 className='text-white font-bold text-3xl'>500+</h1>
        <h5 className='text-red-900 font-bold text-xl'>Skills Available</h5>
      </div>
      <div>
        <h1 className='text-white font-bold text-3xl'>3,000+</h1>
        <h5 className='text-red-900 font-bold text-xl'>Successful Exchanges</h5>
      </div>
    </div>


    <div className='text-center p-10 mb-6'>
      <h1 className='font-bold text-2xl'>Ready to Start Learning?</h1><br />
      <p className='font-medium'>Join our community today and discover the skills you've always wanted to learn.</p><br />
      <Link to="/skills">
            <button className="w-45 text-white bg-black transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-100 hover:bg-indigo-500 p-3 rounded-xl text-black font-bold text-center text-m">
            Get Started <i class="fa-solid fa-right-long"></i> </button>
      </Link>
    </div>

  </>
  )
}

export default Home