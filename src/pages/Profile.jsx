import React, { useEffect, useState } from 'react'
import { motion } from "framer-motion";


const Profile = () => {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const [skills, setSkills] = useState([]);
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("skills")) || [];
    setSkills(stored);
  }, []);

  const mySkills = skills.filter(
  (s) => s.email === user?.email
  );

  // Skills wanted to know
  const [wantedSkills, setWantedSkills] = useState([]);

  useEffect(() => {
    const storedWanted = JSON.parse(localStorage.getItem("wantedSkills")) || [];
    setWantedSkills(storedWanted);
  }, []);

  const myWantedSkills = mySkills.flatMap(
  (s) => s.wantedSkills || []
  );

  
  // const generatePassion = (skill) => {
  // return `I'm passionate about teaching ${skill.skill_short_name} and helping others grow with confidence!`;
  // };

  return (
    <>

    <div className='flex p-5'>
        <div className='mr-10'>
          <img src="/images/profile.jpg" alt='pic' width="200" height="150" className='rounded-3xl' />
        </div>

        <div>
          <h2 className='text-4xl font-medium text-blue-900 mb-2'>{user?.name}</h2>
          <p className='font-medium'>
            <i className="fa-solid fa-location-dot"></i> {user?.city}
          </p>

          <p className="italic text-purple-700 mt-2">
            I'm passionate about teaching &nbsp; &nbsp;
            {mySkills.map((skill) => (
              <span className='font-bold text-red-900'>
                {skill.skill_short_name || "No message provided"}, &nbsp;
              </span>
            ))}
            &nbsp;and helping others grow with confidence!
          </p>

        </div>

        {/* <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          Hello! I can teach {mySkills.map((skill) => {skill.title})}
        </motion.div> */}
      </div>

      {/* USER SKILLS */}
      <div className='p-5'>
        <h3 className='text-2xl font-bold mb-3'>Skills Offered</h3>

        <div className='flex flex-wrap gap-5 rounded-lg bg-slate-200 p-2
        bg-[url(/images/pattern4.jpg)] bg-no-repeat bg-cover'>
        {mySkills.length === 0 ? (
          <p>No skills added yet</p>
        ) : (
          mySkills.map((skill) => {
            const avg =
              (skill.ratings || []).length > 0
                ? (
                    skill.ratings.reduce((a, b) => a + b.value, 0) /
                    skill.ratings.length
                  ).toFixed(1)
                : "No ratings";

            return (
              <div key={skill.id} className='bg-white p-3 mb-1 rounded shadow w-100'>
                  <img src={skill.image} alt="pic" height="200" width="200" className='rounded-lg mb-2' />
                  <h1 className='text-xl font-bold text-blue-900'>{skill.skill_short_name}</h1>
                  <h4 className='font-bold'>{skill.title}</h4>
                  <p>{skill.category} • {skill.level}</p>
                  <p className='text-yellow-600 font-bold'>⭐ {avg}</p>
              </div>
            );
          })
        )}
        </div>
      </div>
      {/* skills offered */}

      <div className='p-5'>
        <h3 className='text-2xl font-bold mb-3'>Skills Wanted</h3>
         <div className='flex flex-wrap gap-5 rounded-lg p-2
         bg-[url(/images/pat1.jpg)] bg-no-repeat bg-cover'>
         {myWantedSkills.length === 0 ? (
          <p>No skills requested yet</p>
          ) : (
          <ul className=''>
            {myWantedSkills.map((skill, i) => (
              <li key={i} className="p-2 mb-2 rounded shadow text-xl font-bold text-yellow-400">
                {skill}
              </li>
            ))}
              <h2 className='p-2 text-white'>{user?.name} is looking for this skill to learn</h2>
              <button type='button' className='p-2 border rounded-lg ml-1 text-white'>Find Teacher</button>
          </ul>
        )}
        </div>
      </div> 
      {/* Skills wanted */}

</>
  )
}

export default Profile