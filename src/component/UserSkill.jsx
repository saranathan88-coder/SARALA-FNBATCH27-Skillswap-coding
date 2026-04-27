import React from 'react'
import { useParams, useLocation } from "react-router-dom";
import { Link } from 'react-router-dom';
import { motion } from "framer-motion";


const UserSkill = () => {
const currentUser =JSON.parse(localStorage.getItem("currentUser"));

// if (!currentUser) {
// alert("Please login first");
// return;
// }

const [requested, setRequested] = React.useState(false);
const { id } = useParams();
const { state } = useLocation();

React.useEffect(() => {
  if (!currentUser) return;

  const allSkills = JSON.parse(localStorage.getItem("skills")) || [];

  const currentSkill = allSkills.find((s) => String(s.id) === String(id));

  const exists = (currentSkill?.requests || []).some(
    (r) => r.userEmail === currentUser.email
  );

  setRequested(exists);
  }, [id, currentUser.email]);

  // const allSkills =JSON.parse(localStorage.getItem("skills")) || [];
 const requestSkill = (skill) => {
  const allSkills = JSON.parse(localStorage.getItem("skills")) || [];

  const updated = allSkills.map((s) => {
    if (String(s.id) === String(skill.id)) {

      const existingRequests = s.requests || []; // ✅ FIX HERE

      const alreadyRequested = existingRequests.some(
        (r) => r.userEmail === currentUser.email
      );

      if (alreadyRequested) {
        alert("You already requested this skill!");
        return s;
      }

      return {
        ...s,
        requests: [
          ...existingRequests, // ✅ FIX HERE
          {
            userEmail: currentUser.email,
            userName: currentUser.name,
            status: "pending"
          }
        ]
      };
    }
    return s;
  });

  localStorage.setItem("skills", JSON.stringify(updated));

  window.dispatchEvent(new Event("skillsUpdated")); // optional live update

  setRequested(true);
  alert("Request sent!");
};
 

  if (!state) return <p>No data received</p>;

 const cancelRequest = (skillId) => {
  const allSkills = JSON.parse(localStorage.getItem("skills")) || [];

  const updated = allSkills.map((s) => {
    if (String(s.id) === String(skillId)) {
      return {
        ...s,
        requests: (s.requests || []).filter(
          (r) => r.userEmail !== currentUser.email
        )
      };
    }
    return s;
  });

  localStorage.setItem("skills", JSON.stringify(updated));
  setRequested(false);
  };

  const sendMessage = (skillId, message) => {
  const allSkills = JSON.parse(localStorage.getItem("skills")) || [];

  const updated = allSkills.map((s) => {
    if (String(s.id) === String(skillId)) {
      return {
        ...s,
        chats: [
          ...(s.chats || []),
          {
            from: currentUser.email,
            message,
            time: Date.now()
          }
        ]
      };
    }
    return s;
  });

  localStorage.setItem("skills", JSON.stringify(updated));
  };

  const addRating = (skillId, value) => {
  const allSkills = JSON.parse(localStorage.getItem("skills")) || [];

  const updated = allSkills.map((s) => {
    if (String(s.id) === String(skillId)) {
      const filtered = (s.ratings || []).filter(
        (r) => r.userEmail !== currentUser.email
      );

      return {
        ...s,
        ratings: [
          ...filtered,
          {
            userEmail: currentUser.email,
            value
          }
        ]
      };
    }
    return s;
  });

  localStorage.setItem("skills", JSON.stringify(updated));
  };

  const avgRating = (state.ratings || []).length
  ? (
      state.ratings.reduce((a, b) => a + b.value, 0) /
      state.ratings.length
    ).toFixed(1)
  : "No ratings";
  
  const requestStatus = (state?.requests || []).find(
  (r) => r.userEmail === currentUser?.email
  )?.status;

  return (
    <div>
      <hr /><br />
      <Link to="/browse" className='font-bold ml-5'> ⬅️ Back to Browse</Link>
      <div className='m-3 bg-white p-2 rounded-lg flex flex-wrap' key={state.id}>
        <img className='rounded-xl mb-3 mr-5'
        src={state.image} alt={state.title}
        style={{ height: '310px', width: '700px', objectFit: 'cover' }} />

      <div className='w-[400px] border rounded-xl p-5'>
      <div className='flex justify-between'>
      <div>
      <h2 className='font-bold m-3'>Skill Provider</h2>

      <div className='flex mb-2'>
      <img src="/images/profile.jpg" alt='pic' width="20" height="10" className='rounded-3xl mr-3' />
      <p className='mb-3'> {state.user}</p>
      </div>

      <p className='mb-3'>📞 {state.phone}</p>
      {/* <p className='mb-3'>📩 {state.email}</p> */}
      <p className='mb-3'><i className="fa-solid fa-location-dot"></i> {state.city}</p>
      <p className='mb-3'>&nbsp;Rating : ⭐ {state.rating}</p>
      </div>
      <div>
        <img src='/images/skillicon.jpg' alt='pic' width="200" height="130" />
      </div></div>
      {/* <br /><hr /><br />
      
      <button className='bg-black w-50 text-white p-2 rounded'>
      <Link className="mr-3 font-bold text-Black rounded-xl p-2" to="/profile"><i class="fa-regular fa-circle-user"></i>  View Profile</Link>
      </button> */}
      </div>
      </div>

      <h4 className='font-bold m-5 text-4xl'>{state.title}</h4>
      <p className="m-5 text-gray-500">{state.category} • {state.level}</p>

      <div className='flex flex-wrap'>
        <div className='border rounded-lg m-5 p-3 w-200 bg-[url(/images/skill4.jpg)] bg-no-repeat bg-cover'>
          <h1 className='m-5 font-bold'>About the Skill</h1>
          <p className='m-5 text-lg text-blue-900 font-bold'>{state.info}</p>
          <hr className='mr-5 ml-5'/>
            <div className='flex flex-wrap justify-between p-7'>
            <p className='mb-2'><strong>🕧 Duration</strong><br /> {state.session}</p>
            <p className='mb-2'><strong>🎯 Skill Level</strong><br /> {state.level}</p>
            <p className='mb-2'><strong>Category</strong><br /> {state.category}</p>
            </div>
        </div>
      
        {/* skill exchange */}
        <div className='border m-5 rounded-xl p-5 w-70 bg-[url(/images/pattern4.jpg)] bg-no-repeat bg-cover'>
        <h1 className='font-bold text-lg mb-4'>Interested in learning?</h1>
        <h3 className='text-m mb-4'>Request a skill exchange</h3>

        <button disabled={requested} onClick={() => requestSkill(state)}
        className={`p-2 mb-3 rounded w-60 text-white ${requested ? "bg-gray-400" : "bg-green-500"}`}>
        {requested ? "Already Requested" : "Request Skill"}
        </button>

        <p className='font-bold text-blue-900'>⭐ Average Rating: {avgRating}</p><br />
        <select className='border p-1 mt-2 w-60'
        onChange={(e) => addRating(state.id, Number(e.target.value))}>
          <option value="5">5 ⭐</option>
          <option value="4">4 ⭐</option>
          <option value="3">3 ⭐</option>
          <option value="2">2 ⭐</option>
          <option value="1">1 ⭐</option>
        </select>

        {requested && (
        <button onClick={() => cancelRequest(state.id)}
        className="bg-red-500 text-white p-2 rounded w-60 mt-2">Cancel Request</button>)}

        {requestStatus && (
        <span className={`px-3 py-1 rounded text-white text-sm ml-2
        ${
        requestStatus === "pending"
        ? "bg-yellow-500"
        : requestStatus === "accepted"
        ? "bg-green-500"
        : "bg-red-500"
        }`}>{requestStatus}</span>)}

        </div>
      </div>


      <div className='flex flex-wrap'>
      <div className="border p-3 mt-5 ml-5 mr-5 rounded-lg
      bg-[url(/images/pattern2.webp)] bg-no-repeat bg-cover" style={{width:"100%"}}>
        <h3 className="font-bold">Chat <i class="fa-regular fa-comment"></i></h3>
        {(state.chats || []).map((c, i) => (
          <p key={i}>
            <b>{c.from}:</b> {c.message}
          </p>
        ))}

        <input className="border p-1 mt-2" placeholder="Type message..."
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage(state.id, e.target.value);
              e.target.value = "";
            }}}/>
      </div>
      
      {/* <div className='border p-3 mt-5 ml-5 mr-5 rounded-lg font-bold
      bg-[url(/images/pattern4.jpg)] bg-no-repeat bg-cover' style={{width:"100%"}}>
      <p>⭐ Average Rating: {avgRating}</p><br />
      <select className='border p-1 mt-2 w-48'
      onChange={(e) => addRating(state.id, Number(e.target.value))}>
        <option value="5">5 ⭐</option>
        <option value="4">4 ⭐</option>
        <option value="3">3 ⭐</option>
        <option value="2">2 ⭐</option>
        <option value="1">1 ⭐</option>
      </select>
      </div>*/}
      </div> 

      <div className='border rounded-lg m-5 p-10 bg-pink-200'>
      <h1 className='font-bold mb-3'>What you'll learn?</h1>
      <ul className='text-red-900 font-bold'>
        <li>• Fundamentals and core concepts</li>
        <li>• Hands-on practical experience</li>
        <li>• Tips and tricks from an experienced practitioner</li>
        <li>• Resources and materials for continued learning</li>
      </ul>
      </div>

    </div>
  );
};

export default UserSkill