import React, { useState } from 'react'
import {useNavigate}  from 'react-router-dom'

const SkillCard = ({ skill, toggleFav, isFav }) => {
  const [favorites, setFavorites] = useState([]);
  
  const navigate = useNavigate();

  const handleClick = () => {
    // navigate(`/users/${p.id}`);
    // navigate(`/userskill/${skill.id}`);
  };
  return (
          <div className='m-3' key={skill.id}>
          <img className='rounded-xl mb-3'
          src={skill.image} alt={skill.title} style={{ height: '200px', width: '300px', objectFit: 'cover' }}  />

          <h4 className='font-bold'>{skill.title}</h4>

          <div className='flex justify-between items-center mt-3 mb-4'>
          <h4 className='font-medium p-2'>{skill.name}</h4>
          <h4 className='bg-blue-200 p-2 rounded-lg font-bold text-blue-900'>{skill.level}</h4>
          </div>

          <p className='mb-2'><strong>{skill.category}</strong></p>
          <p className='mb-2'><strong>🕧</strong> {skill.session}</p>
          <p><strong>By</strong> {skill.user}</p>
          <button onClick={() => toggleFav(skill)}
            className={`w-20 p-2 mt-2 mb-2 rounded-lg mr-3 font-bold ${isFav ? 'bg-red-400' : 'bg-blue-200'}`}>
            💖</button>
          <button onClick={handleClick}
            className='w-50 bg-blue-500 text-white font-bold p-2 mt-2 mb-2 rounded-lg'>View Details</button>
          </div>
  )
}

export default SkillCard