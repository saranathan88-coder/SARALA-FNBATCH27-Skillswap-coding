import React, { useEffect, useState } from 'react'
import {Link} from 'react-router-dom'
import './AddSkills.css'
import { motion } from "framer-motion";
import { isLoggedIn } from '../utils/auth';

const AddSkills = () => {
  // current login user
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const [skills, setSkills] = useState([]);

  useEffect(() => {
  const storedSkills =
    JSON.parse(localStorage.getItem("skills")) || [];
  setSkills(storedSkills);
  }, []);

  // const addNewSkill = (newSkill) => {
  // setSkills((prevSkills) => [
  //   ...prevSkills,
  //   {
  //     ...newSkill,
  //     id: Date.now()
  //     // id: prevSkills.length + 1 // simple id
  //   }
  // ]);
  // };

  const [skillData, setSkillData] = useState({
  title: "",
  category: "",
  skill_short_name:"",
  level: "",
  session: "",
  user:"",
  description: "",
  rating: "",
  city: "",
  image: "/images/skill.jpg",
  offers: [],
  wantedSkills: [],
  requests: [] 
  });

  const [offer, setOffer] = useState("");
  const [request, setRequest] = useState("");

  const addOffer = () => {
    if (!offer.trim()) return;

    setSkillData(prev => ({
      ...prev,
      offers: [...prev.offers, offer]
    }));

    setOffer("");
  };

  const addRequest = () => {
    if (!request.trim()) return;

    setSkillData(prev => ({
      ...prev,
      wantedSkills: [...prev.wantedSkills, request]
    }));

    setRequest("");
  };

  const handleSubmit = (e) => {
  e.preventDefault();
  
  // if (!skillData.title || !skillData.category || !skillData.level) {
  // alert("Please fill required fields");
  // return;
  // }

  let updatedSkills;

  if (skillData.id) {
    // UPDATE existing
    updatedSkills = skills.map((s) =>
      s.id === skillData.id ? skillData : s
    );
  } else {
    // ADD new
    const newSkill = {
      ...skillData,
      user: user?.name,
      phone: user?.phone,   
      email: user?.email, 
      city: user?.city, 
      id: skillData.id || Date.now()
    };
    updatedSkills = [...skills, newSkill];
  }

  setSkills(updatedSkills);
  localStorage.setItem("skills", JSON.stringify(updatedSkills));

  reset();
  };

  // Delete Skill
  const deleteSkill = (id) => {
  const updatedSkills = skills.filter((s) => s.id !== id);

  setSkills(updatedSkills);
  localStorage.setItem("skills", JSON.stringify(updatedSkills));
  };

  // Edit Skill
  const editSkill = (skill) => {
  setSkillData({
    ...skill,
    offers: skill.offers || [],
    wantedSkills: skill.wantedSkills || [],
    requests: skill.requests || []
  });
};

  function reset()
  {
  setSkillData({
    id:"",
    title: "",
    category: "",
    info:"",
    skill_short_name:"",
    level: "",
    session: "",
    user:"",
    rating: "",
    city: "",
    image: "/images/default.jpg",
    offers: [],
    wantedSkills: [],
    requests: [] 
  });
  setOffer("");
  setRequest("");
  }

  // if (!skillData.title || !skillData.category || !skillData.level) {
  // alert("Please fill all required fields");
  // return;
  // }

  return (
    <>
    <hr />
    <div className='ml-10 mt-5 mb-10 text-xl font-bold flex'>
      <Link to="/" > ⬅️ Back</Link>
      <h1 style={{ paddingLeft: "20px",paddingBottom:"10px",color:"maroon",fontWeight:"medium" }}>Share Your Skill</h1>
    </div>

    {/* Current user Details */}
    <div style={{ paddingLeft: "20px",width:"100%"}} className='bg-linear-to-r from-blue-500 to-purple-500 p-3'>
    <h2 id="blink" className='font-bold text-4xl text-white text-center shadow-2xl'>
    Welcome to SkillSwap <span className='text-yellow-300'>{user?.name} ! </span></h2><br />
    <div className='flex flex-wrap'>
    <p className='font-medium text-white mr-5'>Email: <span className='text-yellow-300 font-bold'>{user?.email}</span></p>
    <p className='font-medium text-white mr-5'>Phone: <span className='text-yellow-300 font-bold'>{user?.phone}</span></p>
    <p className='font-medium text-white mr-5'>City: <span className='text-yellow-300 font-bold'>{user?.city}</span></p>  
    </div>
    </div><br />

    <div>
      <motion.h4 initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
      style={{ paddingLeft: "20px",paddingBottom:"10px",color:"navy",fontWeight:"bold" }}>Help others learn something new by offering your expertise.
      </motion.h4>
      <h6 style={{ paddingLeft: "20px",paddingBottom:"10px",color:"blue",fontWeight:"bold" }}>Skill Details</h6>
    </div>
    
    <div className='bg-gray-100 flex justify-around'>
      <div style={{ paddingLeft: "20px",width:"100%"}} >
        <form onSubmit={handleSubmit} style={{width:"100%"}}
          className="bg-teal-200 rounded-2xl shadow-lg mt-3 mb-3 p-5 bg-[url(/images/pattern.webp)] bg-no-repeat bg-cover">
              <div className="grid grid-cols-2 gap-4">

                    {/* Input start here */}
                    <label htmlFor='title' className='font-medium'>Skill Title *</label>
                    <input type='text' value={skillData.title}
                    onChange={(e) =>setSkillData({ ...skillData, title: e.target.value })}
                    className='bg-slate-100 rounded-xl' style={{width:"100%",padding:"5px"}} />
                
                    <label htmlFor="category" className='font-medium'>Category *</label>
                    <select value={skillData.category} onChange={(e) =>setSkillData({ ...skillData, category: e.target.value })}
                    type='text' className='bg-slate-100 rounded-xl' style={{width:"100%",padding:"5px"}} >
                      <option value="music">Music</option>
                      <option value="cooking">Cooking</option>
                      <option value="technology">Technology</option>
                      <option value="fitness">fitness</option>
                      <option value="arts">Arts & Crafts</option>
                    </select>

                    <label htmlFor="skillLevel" className='font-medium'>Skill Level *</label>
                    <select value={skillData.level} onChange={(e) =>setSkillData({ ...skillData, level: e.target.value })}
                    type='text' className='bg-slate-100 rounded-xl' style={{width:"100%",padding:"5px"}} >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>

                    <label htmlFor="sname" className='font-medium'>Skill Name *</label>
                    <input type='text'value={skillData.skill_short_name} placeholder='Short name'
                    onChange={(e) =>setSkillData({ ...skillData, skill_short_name: e.target.value })}
                    className='bg-slate-100 rounded-xl' style={{width:"100%",padding:"5px"}} />

                    <label htmlFor="session" className='font-medium'>Session Duration *</label>
                    <input type='text'value={skillData.session} placeholder='How long is each teaching session?'
                    onChange={(e) =>setSkillData({ ...skillData, session: e.target.value })}
                    className='bg-slate-100 rounded-xl' style={{width:"100%",padding:"5px"}} />

                    <label htmlFor="info" className='font-medium'>Description *</label>
                    <input type='text' value={skillData.info}
                    onChange={(e) =>setSkillData({ ...skillData, info: e.target.value })}
                    className='bg-slate-100 rounded-xl' style={{width:"100%",padding:"5px"}} />

                    <label htmlFor="rate" className='font-medium'>Rating *</label>
                    <input type='text' value={skillData.rating}
                    onChange={(e) =>setSkillData({ ...skillData, rating: e.target.value })}
                    className='bg-slate-100 rounded-xl' style={{width:"100%",padding:"5px"}} />

                    <label htmlFor="offer" className='font-medium'>Skill Offer *</label>
                    <div className='flex flex-wrap'>
                    <input className='bg-slate-100 rounded-xl mb-3' style={{width:"100%",padding:"5px"}}
                    value={offer} onChange={(e) => setOffer(e.target.value)}
                    placeholder="Skill you offer"/>
                    <button className='bg-blue-500 font-bold p-2 rounded-lg text-white mr-3'
                    type="button" onClick={addOffer}>Add Offer</button>
                    <ul className='p-2 text-blue-900 font-bold'>
                    {skillData.offers.map((o, i) => (
                      <li key={i}>{o}</li>
                    ))}
                    </ul>
                    </div>

                    <label htmlFor="request" className='font-medium'>Skill Request *</label>
                    <div className='flex flex-wrap'>
                    <input className='bg-slate-100 rounded-xl mb-3' style={{width:"100%",padding:"5px"}}
                    value={request} onChange={(e) => setRequest(e.target.value)}
                    placeholder="Skill you want"/>
                    <button className='bg-blue-500 font-bold p-2 rounded-lg text-white mr-3'
                    type="button" onClick={addRequest}>Add Request</button>
                    <ul className='p-2 text-blue-900 font-bold'>
                    {(skillData.wantedSkills || []).map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                    </ul>
                    </div>
    <div></div>
    <div className='text-center'>
    <button type="submit"
    className="w-50 mb-5 mt-5 bg-blue-400 text-white p-2 rounded hover:bg-blue-600 font-bold mr-3">
    {skillData.id ? "Update Skill" : "Publish Skill"}
    </button>
    <button type="button" onClick={reset}
    className="w-50 bg-blue-400 text-white p-2 rounded hover:bg-blue-600 font-bold" >
    Cancel</button>
    </div><br />

              </div>
            </form><br />

   

            <div>
             <h2 className='font-bold text-blue-900 mb-3'>Tips for a great skill listing:</h2>
             <ul className='font-medium text-black'>
             <li>✔️  Be specific about what you'll teach</li>
             <li>✔️  Mention any materials or prerequisites needed</li>
             <li>✔️  Set realistic session durations</li>
             <li>✔️  Be clear about the skill level you can teach</li>
             </ul>
             </div>

          <h2 className="text-xl font-bold mt-5">All Skills</h2>
          {skills.length === 0 ? (
            <p>No skills added yet</p>
          ) : (
            <ul className='mb-5'>
              {skills.map((s) => (
                <li key={s.id} className="border p-2 mt-2 rounded">
                  <p><b>{s.title}</b> ({s.category})</p>
                  <p>Level: {s.level}</p>
                  <p>Session: {s.session}</p>

                 <p>Offers: {s.offers?.join(", ") || "None"}</p>
                 <p>Wanted Skills: {s.wantedSkills?.join(", ") || "None"}</p><br />

                  <button
                    className="bg-red-500 text-white px-2 py-1 mr-2 rounded"
                    onClick={() => deleteSkill(s.id)}>
                    Delete</button>

                    <button
                      className="bg-yellow-500 text-white px-2 py-1 rounded"
                      onClick={() => editSkill(s)}>Edit</button>
                      </li>
                    ))}
                  </ul>
                )}
        </div>
    </div>
    </>
  )
}

export default AddSkills