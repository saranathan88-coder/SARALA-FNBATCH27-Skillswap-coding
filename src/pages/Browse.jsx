import React, { useEffect, useState } from 'react'
import { startVoiceSearch } from "../utils/voiceSearch";
import { useMemo } from "react";
import {useNavigate}  from 'react-router-dom'
import UserSkill from '../component/UserSkill';
import { motion } from "framer-motion";
// import Dashboard from './Dashboard';

const mockSkills = [
  { 
    id: 1, 
    title:"Acoustic Guitar for Beginners",
    category:"Music",
    info:"Learn the fundamentals of acoustic guitar including chords, strumming patterns, and your first songs. Perfect for absolute beginners!",
    skill_short_name: "Guitar", 
    level:"Beginner",
    session:"1 hour/session",
    user: "Sarah Chen" ,
    rating:"4.9",
    city:"San Francisco, CA",
    email:"sarah12@yahoo.com",
    phone:"9845362412",
    image: '/images/guitat.jpg',
    offers: ["Guitar", "Piano"],
    requests: [
    {
      userName: "",
      userEmail: "",
      status: "pending"
    }
  ]
  },
  { 
    id: 2, 
    title:"Italian Cuisine Masterclass",
    category:"Cooking",
    info:"Master authentic Italian cooking techniques. From pasta-making to perfecting your risotto - learn from a professional chef.",
    skill_short_name: "Italian cooking", 
    level:"Intermediate",
    session:"2 hour/session",
    user: "Marcus Johnson" ,
    rating:"5",
    city:"Austin, TX",
    email:"marcus.johnson@gmail.com",
    phone:"9564645563",
    image: '/images/cooking1x.jpg',
    offers: ["cooking"],
    requests: [
    {
      userName: "",
      userEmail: "",
      status: "pending"
    }
  ]
  },
  { 
    id: 3, 
    title:"React & Modern Web Development",
    category:"Technology",
    info:"Build modern web applications with React, TypeScript, and best practices. Includes hooks, state management, and deployment.",
    skill_short_name: "React", 
    level:"Intermediate",
    session:"90 minutes/session",
    user: "Emma Rodriguez" ,
    rating:"4.8",
    city:"Seattle, WA",
    email:"rodriguez_87@gmail.com",
    phone:"9563456352",
    image: '/images/download2.jpg',
    offers: ["React", "Node"],
    requests: [
    {
      userName: "",
      userEmail: "",
      status: "pending"
    }
  ]
  },
   { 
    id: 4, 
    title:"Hatha Yoga for All Levels",
    category:"Fitness",
    info:"Gentle yet powerful yoga practice focusing on alignment, breathing, and mindfulness. Suitable for all fitness levels.",
    skill_short_name: "Yoga", 
    level:"Beginner",
    session:"1 hour/session",
    user: "Liam O'Brien",
    rating:"4.7",
    city:"Portland, OR",
    email:"liamBrien@yahoo.com",
    phone:"9334543355",
    image: '/images/yoga.jpg',
    offers: ["Yoga"],
    requests: [
    {
      userName: "",
      userEmail: "",
      status: "pending"
    }
  ]
  },
   { 
    id: 5, 
    title:"Graphic Design Fundamentals",
    category:"Arts",
    info:"Learn design principles, color theory, typography, and modern design tools like Figma and Adobe Creative Suite.",
    skill_short_name: "Graphic", 
    level:"Beginner",
    session:"1 hour/session",
    user: "Zara Patel" ,
    rating:"4.9",
    city:"New York, NY",
    email:"zarapatel_fg@gmail.com",
    phone:"9877867565",
    image: '/images/download1.jpg',
    offers: ["Arts", "Design"],
    requests: [
    {
      userName: "",
      userEmail: "",
      status: "pending"
    }
  ]
  },
   { 
    id: 6, 
    title:"Python for Data Analysis",
    category:"Technology",
    info:"Master Python programming for data analysis using pandas, numpy, and visualization libraries. Great for career development.",
    skill_short_name: "Python", 
    level:"Intermediate",
    session:"2 hour/session",
    user: "Emma Rodriguez" ,
    rating:"4.8",
    city:"Seattle, WA",
    email:"rodriguez@gmail.com",
    phone:"8767678676",
    image: '/images/skill.jpg',
    offers: ["Python"],
    requests: [
    {
      userName: "",
      userEmail: "",
      status: "pending"
    }
  ]
  },
   { 
    id: 7, 
    title:"French Pastry Baking",
    category:"Cooking",
    info:"Create beautiful French pastries and desserts. Learn techniques for croissants, éclairs, and classic French tarts.",
    skill_short_name: "Pastries and Desserts", 
    level:"Advanced",
    session:"1 hour/session",
    user: "Marcus Johnson" ,
    rating:"5",
    city:"Austin, TX",
    email:"johnson123@gmail.com",
    phone:"7656565767",
    image: '/images/cooking2x.jpg',
    offers: ["Baking", "Grilling"],
    requests: [
    {
      userName: "",
      userEmail: "",
      status: "pending"
    }
  ] 
  },
   { 
    id: 8, 
    title:"Digital Photography Basics",
    category:"Photography",
    info:"Understand camera settings, composition, and lighting. Learn to capture stunning photos with any camera.",
    skill_short_name: "Photography", 
    level:"Beginner",
    session:"1 hour/session",
    user: "Sarah Chen" ,
    rating:"4.9",
    city:"San Francisco, CA",
    email:"sarah@yahoo.com",
    phone:"9988676676",
    image: '/images/photo.jpg',
    offers: ["Photography"],
   requests: [
    {
      userName: "",
      userEmail: "",
      status: "pending"
    }
  ]
  },
   { 
    id: 9, 
    title:"UI/UX designer who loves minimalism.",
    category:"Technology",
    info:"Master React programming for data analysis using pandas, numpy, and visualization libraries. Great for career development.",
    skill_short_name: "UI/UX Design", 
    level:"Intermediate",
    session:"1 hour/session",
    user: "Priya Singh" ,
    rating:"4.6",
    city:"Austin, TX",
    email:"priya677@gmail.com",
    phone:"954232435",
    image: '/images/download.jpg',
    offers: ["UI/UX", "React"],
    requests: [
    {
      userName: "",
      userEmail: "",
      status: "pending"
    }
  ] 
  },
];

const Browse = () => {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  // new
  const [skills, setSkills] = useState(mockSkills); 

  useEffect(() => {
  const storedSkills =JSON.parse(localStorage.getItem("skills")) || [];
  const merged = [...mockSkills, ...storedSkills];
  const uniqueSkills = merged.filter(
    (skill, index, self) =>
      index === self.findIndex((s) => s.id === skill.id)
  );

  setSkills(uniqueSkills);
  // setSkills([...mockSkills, ...storedSkills]);
  }, []);

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");

  const [favorites, setFavorites] = useState(() => {
  if (!user?.email) return [];
  return JSON.parse(localStorage.getItem(`favorites_${user.email}`)) || [];
  });

  useEffect(() => {
  if (user?.email) {
    localStorage.setItem(`favorites_${user.email}`, JSON.stringify(favorites));
  }
  }, [favorites, user]);
      
  const filtered = useMemo(() => {
  return skills.filter((s) => {
    const title = (s.title || "").toLowerCase();
    const shortName = (s.skill_short_name || "").toLowerCase();
    const skillCategory = (s.category || "").toLowerCase();
    const skillLevel = (s.level || "").toLowerCase();

    const q = query.toLowerCase();
    const cat = category.toLowerCase();
    const lvl = level.toLowerCase();

    return (
      (title.includes(q) || shortName.includes(q)) &&
      (cat === "" || skillCategory.includes(cat)) &&
      (lvl === "" || skillLevel === lvl)
    );
  });
  }, [skills, query, category, level]);

  const toggleFav = (skillId) => {
  setFavorites((prev) =>
    prev.includes(skillId)
      ? prev.filter((id) => id !== skillId)
      : [...prev, skillId]
  );};

  const navigate = useNavigate();
  
  const handleClick = (skill) => {
  navigate(`/userskill/${skill.id}`, { state: skill });
  };

  return (
    <div className='mt-5 bg-white' style={{ display: 'grid', placeItems: 'center'}}>
      <h2 className='font-bold text-3xl mt-5 text-blue-900'>Browse Skills</h2><br />
      <h4 className='font-bold text-lg text-center'>Discover skills you can learn from our community</h4>
      
      <div className='p-5 shadow-2xl mt-5 bg-indigo-200 rounded-xl bg-[url(/images/bubble.jpg)] bg-no-repeat bg-cover' 
      style={{ display: 'flex', justifyContent: 'center', alignItems: 'center',flexWrap:"wrap" }}>
      
      <div>
      <span className="text-medium w-80 bg-white p-2 mb-2">🔍</span>
      <input placeholder="Search skills..." className='text-medium font-bold bg-white p-2 w-80 mr-5 mb-2 rounded-lg'
      value={query} onChange={(e) => setQuery(e.target.value)} /></div>
       
      <button className='p-2 bg-blue-400 rounded-xl font-bold mr-5 mb-2
      transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-indigo-500'
      onClick={() => startVoiceSearch(setQuery)}>Search 🎤</button>

      <select type='text' placeholder="Select Category" 
      value={category} onChange={(e) => setCategory(e.target.value)}
      className='bg-white rounded-xl font-bold mr-5 p-2 w-50 mb-2'>
        <option value="">All</option>
        <option value="music">Music</option>
        <option value="cooking">Cooking</option>
        <option value="technology">Technology</option>
        <option value="fitness">fitness</option>
        <option value="arts">Arts & Crafts</option>
      </select>

      <select type='text' value={level} onChange={(e) => setLevel(e.target.value)}
      className='bg-white rounded-xl font-bold mr-5 p-2 w-50 mb-2'>
        <option value="">All levels</option>
        <option value="beginner">Beginner</option>
        <option value="intermediate">Intermediate</option>
        <option value="advanced">Advanced</option>
      </select>
      </div>

      <div className='w-100 p-10 shadow-2xl mt-5 rounded-xl bg-[url(/images/p2.jpg)] bg-no-repeat bg-cover' 
      style={{ display: 'flex', justifyContent: 'center', alignItems: 'center',flexWrap:"wrap" }}>
      <p className='mr-10 text-white font-bold text-xl'>Total skills: {skills.length}</p>
      <p className='text-yellow-200 font-bold text-xl'>Favorites 💖: {favorites.length}</p>
      </div><br />

      <motion.h1 initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
      className='text-xl font-bold text-red-900'>
      Swap Skills. Learn Faster.</motion.h1>

      {filtered.length === 0 ? (
      <p className="text-center font-bold text-gray-500">
      No skills found 😕
      </p>
      ) : (
      <div className="grid gap-7 p-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-zinc-100 mt-8 mb-5 rounded-lg">
      {filtered.map((skill) => {
      const isFav = favorites.includes(skill.id);

  return (
    <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 200 }}
    className='m-3 bg-white p-2 rounded-lg' key={skill.id}>
      <img className='rounded-xl mb-3'
      src={skill.image} alt={skill.title}
      style={{ height: '200px', width: '300px', objectFit: 'cover' }} />

      <h4 className='font-bold'>{skill.title}</h4>

      <div className='flex justify-between items-center mt-3 mb-4'>
        <h4 className='font-medium p-2'>{skill.skill_short_name}</h4>
        <h4 className='bg-blue-200 p-2 rounded-lg font-bold text-blue-900'>
          {skill.level}
        </h4>
      </div>

      <p className='mb-2'><strong>{skill.category}</strong>&nbsp; &nbsp; ⭐ {skill.rating}</p>
      <p className='mb-2'><strong>🕧</strong> {skill.session}</p>

      <div className='flex'>
      <img src="/images/profile.jpg" alt='pic' width="30" height="30" className='rounded-3xl mr-3' />
      <p><strong>By</strong> {skill.user}</p>
      </div>

      <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
        onClick={() => toggleFav(skill.id)}
        className={`w-20 p-2 mt-2 mb-2 rounded-lg mr-3 font-bold ${
          isFav ? 'bg-red-400' : 'bg-blue-200'
        }`}>💖
      </motion.button>

      <button key={skill.id} onClick={() => handleClick(skill)}
      className='w-50 bg-blue-500 text-white font-bold p-2 mt-2 mb-2 rounded-lg
      transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-indigo-500'>
      View Details
      </button>
    </motion.div>
  );
    })}
  </div>
)}




    </div>
  )
}

export default Browse