import React, { useState } from 'react'
import './Contact.css'
import { motion } from "framer-motion";

const Contact = () => {
  const [dark, setDark] = useState(false);
  const [contactData, setContactData] = useState({
  name: "",
  email: "",
  message: ""
  });

  const [skillData, setSkillData] = useState({
    name: "",
    skillWanted: "",
    skillOffered: ""
  });

  const handleContactSubmit = (e) => {
  e.preventDefault();
  setMessages([...messages, contactData]);
  setContactData({ name: "", email: "", message: "" });
  };

  const handleSkillSubmit = (e) => {
  e.preventDefault();

  if (editIndex !== null) {
    const updated = [...skillRequests];
    updated[editIndex] = skillData;
    setSkillRequests(updated);
    setEditIndex(null);
  } else {
    setSkillRequests([...skillRequests, skillData]);
  }

  setSkillData({ name: "", skillWanted: "", skillOffered: "" });
  };

  const handleContactChange = (e) => {
  setContactData({
    ...contactData,
    [e.target.name]: e.target.value
  });
  };

  const handleSkillChange = (e) => {
    setSkillData({
      ...skillData,
      [e.target.name]: e.target.value
    });
  };

  const handleEdit = (index) => {
  setSkillData(skillRequests[index]);
  setEditIndex(index);
  };

  const [skillRequests, setSkillRequests] = useState([]);
  // Example
  // {
  // name: "Arun",
  // skillWanted: "React",
  // skillOffered: "Photoshop"
  // }
  const [swapRequests, setSwapRequests] = useState([]);

  const handleSwapRequest = (targetUser) => {
  const newSwap = {
    fromUser: "Current User",
    toUser: targetUser.name,
    offer: targetUser.skillWanted,   // better
    want: targetUser.skillOffered,
    status: "pending"
  };

  setSwapRequests([...swapRequests, newSwap]);
  };


  // example
  // {
  // fromUser: "Arun",
  // toUser: "Priya",
  // offer: "I teach React",
  // want: "Learn Cooking"
  // }
  const [feedbacks, setFeedbacks] = useState([]);
  const [feedbackData, setFeedbackData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    setFeedbacks([...feedbacks, feedbackData]);
    setFeedbackData({ name: "", message: "" });
  };
  // example
  // {
  // name: "User1",
  // message: "Great platform!"
  // }

 

  const [data, setData] = useState({
  skills: [],
  swaps: [],
  feedbacks: []
  });

  const handleDelete = (indexToDelete) => {
  const updatedList = skillRequests.filter((_, index) => index !== indexToDelete);
  setSkillRequests(updatedList);
  };

  const [editIndex, setEditIndex] = useState(null);

  const handleSubmit = (e) => {
  e.preventDefault();

  if (editIndex !== null) {
    // UPDATE
    const updatedList = [...skillRequests];
    updatedList[editIndex] = skillData;
    setSkillRequests(updatedList);
    setEditIndex(null);
  } else {
    // ADD
    setSkillRequests([...skillRequests, skillData])
  }
  {editIndex !== null ? "Update" : "Add"}

  setSkillData({
  name: "",
  skillWanted: "",
  skillOffered: ""
  });
  };

  const handleAccept = (index) => {
  const updated = [...swapRequests];
  updated[index].status = "accepted";
  setSwapRequests(updated);
  };

  const handleReject = (index) => {
    const updated = [...swapRequests];
    updated[index].status = "rejected";
    setSwapRequests(updated);
  };

  return (
    <>
    <div className={`${dark ? "dark bg-gray-900" : "bg-gradient-to-br from-blue-200 to-purple-200"} min-h-screen p-6`}>

      {/* Dark Mode Toggle */}
      <button onClick={() => setDark(!dark)}
      className="mb-5 px-4 py-2 rounded-lg bg-black text-white dark:bg-white dark:text-black" >
      Toggle {dark ? "Light" : "Dark"}</button>

    <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
    className="backdrop-blur-lg bg-white/30 dark:bg-white/10 border border-white/20 rounded-xl shadow-xl p-5">

    <div className='flex flex-wrap gap-6'>

    <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 200 }}
    className="w-90 mt-3 mb-5 ml-1 rounded-xl shadow-xl p-2 bg-gradient-to-r from-purple-400 to-purple-600">

    <h1 className='font-bold text-yellow-400 text-xl'><i class="fa-regular fa-envelope"></i> Contact Us</h1>
    <h4 className='mt-2'>Send us a message and we'll get back to you.</h4><br />

    <div>
    <form onSubmit={handleFeedbackSubmit}>
    {/* name */}
      <label htmlFor='name' className='mt-3 mb-1'>Name</label><br />
      <input type="text" placeholder="Enter name"
        name="name" value={feedbackData.name} onChange={(e) => setFeedbackData({ ...feedbackData, name: e.target.value }) }
      className='w-80 bg-white text-black border-solid outline rounded-lg p-2 mt-3 mb-1'/><br />

    {/* Email */}
      <label htmlFor='email' className='mt-3 mb-1'>Email</label><br />
      <input type="email" placeholder="Enter email"
      name="email" value={feedbackData.email || ""} onChange={(e) => setFeedbackData({ ...feedbackData, email: e.target.value })}
      className='w-80 bg-white text-black border-solid outline rounded-lg p-2 mt-3 mb-1'/><br />

    {/* Message */}
     <label htmlFor='msg' className='mt-3 mb-1'>Message</label><br />
     <textarea placeholder='Enter the message.......'
     name="message"  value={feedbackData.message}
    onChange={(e) => setFeedbackData({ ...feedbackData, message: e.target.value })}
     className='w-80 bg-white text-black border-solid outline rounded-lg p-2 mt-3 mb-2'></textarea><br />

    <motion.button whileTap={{ scale: 0.9 }} whileHover={{ scale: 1.05 }}
    className="bg-blue-800 text-white font-bold p-2 rounded-xl w-80">
    Add Message</motion.button>
    
    </form></div>
    </motion.div>
    
    <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 200 }}
    className="w-90 mt-3 mb-5 ml-1 rounded-xl shadow-xl p-2 bg-gradient-to-r from-purple-400 to-purple-600">

    <h1 className='font-bold text-yellow-400 text-xl'><i class="fa-regular fa-comment"></i> SkillSwap</h1>
    <h4 className='mt-2'>Skill swap and Learn together</h4><br />
    <div>
    <form onSubmit={handleSkillSubmit}>
      <label htmlFor='name' className='mt-3 mb-1'>Name</label><br />
      <input name="name" placeholder="Your name" value={skillData.name} onChange={handleSkillChange}
      className='w-80 bg-white text-black border-solid outline rounded-lg p-2 mt-3 mb-1'/><br />
      <label htmlFor='want' className='mt-3 mb-1'>Skill Wanted</label><br />
      <input name="skillWanted" placeholder="Skill you want" value={skillData.skillWanted} onChange={handleSkillChange}
      className='w-80 bg-white text-black border-solid outline rounded-lg p-2 mt-3 mb-1' /><br />
      <label htmlFor='offer' className='mt-3 mb-1'>Skill Offered</label><br />
      <input name="skillOffered" placeholder="Skill you offer" value={skillData.skillOffered} onChange={handleSkillChange}
      className='w-80 bg-white text-black border-solid outline rounded-lg p-2 mt-3 mb-9' /><br />
      <button type="submit" className='bg-blue-800 text-white font-bold text-center p-2 rounded-xl w-80'>Add</button>
    </form>
    </div>
    </motion.div>
    </div>

  
  <h2 className="ml-1 mt-6 font-bold text-xl">Skill Requests</h2>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[url(/images/swap2.jpg)] bg-no-repeat bg-cover">
  {skillRequests.length === 0 ? (
    <p className='text-yellow-400'>No requests yet</p>
  ) : (
  skillRequests.map((req, index) => (
    
    <motion.div key={index}
    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}
    className="border p-3 m-2 transition duration-300 hover:scale-105 hover:shadow-2xl mb-3 rounded-lg bg-purple-300
    bg-[url(/images/swap1.jpg)] bg-no-repeat bg-cover text-white">
      <p className='text-xl font-bold'>Name: {req.name}</p>
      <p>Wants: {req.skillWanted}</p>
      <p>Offers: {req.skillOffered}</p><br />

      <button onClick={() => handleEdit(index)} className='bg-blue-400 p-2 rounded-lg mr-3 
      transition duration-300 hover:bg-blue-900 active:scale-95'>Edit</button>
      <button onClick={() => handleDelete(index)} className='bg-blue-400 p-2 rounded-lg mr-3 
      transition duration-300 hover:bg-blue-900 active:scale-95'>Delete</button>

      <button onClick={() => handleSwapRequest(req)}
      className="bg-green-500 p-2 rounded-lg mt-2">
      Request Swap</button></motion.div>
      
    ))
  )}
  </div>

  <h2 className="mt-6 font-bold text-xl">Swap Requests</h2>

  {swapRequests.length === 0 ? (
    <p>No swap requests yet</p>
  ) : (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-white font-bold
    bg-[url(/images/pattern4.jpg)] bg-no-repeat bg-cover">
      {swapRequests.map((swap, index) => (
        <div key={index} className="bg-yellow-200 p-3 rounded shadow
        bg-[url(/images/p2.jpg)] bg-no-repeat bg-cover">
        <p><b>{swap.fromUser}</b> → {swap.toUser}</p>
        <p>Offers: {swap.offer}</p>
        <p>Wants: {swap.want}</p>
        <p>Status: {swap.status}</p>

        {swap.status === "pending" && (
          <>
            <button onClick={() => handleAccept(index)}
            className="bg-green-600 text-white px-2 py-1 mr-2 rounded">
            Accept</button>
            <button onClick={() => handleReject(index)}
            className="bg-red-600 text-white px-2 py-1 rounded">
            Reject</button>
          </>
        )}
      </div>
    ))}
  </div>
  )}
 

  <br />
  <h2 className="mt-6 font-bold text-xl">Skill Feedback</h2>

{feedbacks.length === 0 ? (
  <p>No feedback yet</p>
) : (
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
    {feedbacks.map((fb, index) => (
      <div key={index} className="bg-white p-3 rounded shadow
      bg-[url(/images/arrow.jpg)] bg-no-repeat bg-cover">
        <p><b>{fb.name}</b></p>
        <p>{fb.message}</p>
      </div>
    ))}
  </div>
)}



  {/* <div className='flex flex-wrap'>
    <img src="images/skill5.jpg" alt="" height="300" width="400" className='mt-3 mb-5 ml-3 rounded-xl shadow-xl p-5'/>
    <img src="images/skill6.jpg" alt="" height="300" width="400" className='mt-3 mb-5 ml-3 rounded-xl shadow-xl p-5'/>
  </div>

  <div>
    <div>
      <img src="images/code.jpg" alt="" height="100" width="300" className='mt-3 mb-5 ml-3 rounded-xl shadow-xl p-5'/>
      <img src="images/cook.jpg" alt="" height="100" width="300" className='mt-3 mb-5 ml-3 rounded-xl shadow-xl p-5'/>
      <img src="images/pic.jpg" alt="" height="100" width="300" className='mt-3 mb-5 ml-3 rounded-xl shadow-xl p-5'/>
      <img src="images/tech.jpg" alt="" height="100" width="300" className='mt-3 mb-5 ml-3 rounded-xl shadow-xl p-5'/>
      <img src="images/music.jpg" alt="" height="100" width="300" className='mt-3 mb-5 ml-3 rounded-xl shadow-xl p-5'/>
    </div>
  </div> */}


  </motion.div>
  </div>
  </>
  )
}

export default Contact