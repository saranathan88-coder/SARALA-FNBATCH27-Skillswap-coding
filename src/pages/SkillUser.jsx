import React, { useState } from 'react'
import { startVoiceSearch } from "../utils/voiceSearch";

const mockSkills = [
  { id: 1, name: "React", user: "John" },
  { id: 2, name: "Photoshop", user: "Sara" },
];

const SkillUser = () => {
    const [query, setQuery] = useState("");
    const [favorites, setFavorites] = useState([]);
    
    const filtered = mockSkills.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase()));

    const toggleFav = (skill) => {
    setFavorites((prev) =>
      prev.includes(skill)
        ? prev.filter((f) => f !== skill)
        : [...prev, skill]
    );
    };

  return (
         <div>
         <h2>Skills</h2>
   
         <input
           placeholder="Search skills..."
           value={query}
           onChange={(e) => setQuery(e.target.value)}
         />
   
         <button onClick={() => startVoiceSearch(setQuery)}>🎤</button>
   
         {filtered.map((skill) => (
           <div key={skill.id}>
             <h4>{skill.name}</h4>
             <p>By {skill.user}</p>
             <button onClick={() => toggleFav(skill)}>⭐</button>
           </div>
         ))}
       </div>
  )
}

export default SkillUser