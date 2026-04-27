import React, { useEffect, useState } from 'react'
// Hooks
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
import { useLocation } from "react-router-dom";

// component
import Profile from '../pages/Profile';

const Navbar = () => {
    const [isLoggedIn,setIsLoggedIn] = useState(false);
    const location = useLocation();

    const handleLogin = () => {
        localStorage.setItem("isLoggedIn","true");
        setIsLoggedIn(true);
    }

    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");
        setIsLoggedIn(false);
        navigate("/login");
    };

    useEffect(() => {
    const checkLogin = () => {
        const status = localStorage.getItem("isLoggedIn");
        setIsLoggedIn(status === "true");
    };

    checkLogin();

    window.addEventListener("storage", checkLogin);

    return () => {
        window.removeEventListener("storage", checkLogin);
    };
    },[location]);

    // For sub Menu
    const [isOpen, setIsOpen] = useState(false);

  return (
    <>
    <div className='flex flex-wrap justify-between p-3'>
        <div>
        <div className='flex'>
        <img src="/images/ss.jpg" alt="pic1" width="50" height="50" />
        <h1 className='text-2xl text-blue-700 font-bold mr-5 p-2'>Skill<span className='text-black'>Swap</span></h1>
        </div></div>
        <div className='flex mt-3 font-medium' id="myLinks">
            <Link className='mr-5 p-2 rounded-2xl hover:bg-purple-300' to="/home"><i className="fa-regular fa-house"></i> Home</Link>
            <Link className='mr-5 p-2 rounded-2xl hover:bg-purple-300' to="/browse"><i className="fa-brands fa-searchengin"></i> Browse Skills</Link>

            <Link className='mr-5 p-2 rounded-2xl hover:bg-purple-300' to="/dashboard"><i className="fa-regular fa-chart-bar"></i> Dashboard</Link>

        <ul className='p-2'>
        {/* Parent Menu Item */}
        <li className='mb-3' onClick={() => setIsOpen(!isOpen)} style={{ cursor: 'pointer' }}>
          More {isOpen ? '  ▲  ' : '  ▼  '}
          
          {/* Submenu: Conditionality rendered based on state */}
          {isOpen && (
            <ul className="submenu">
              <li className='mb-2 mt-2 text-blue-900 font-bold'>
              <Link to='/about'>About</Link> </li>
              <li className='text-red-900 font-bold'>
              <Link to='/contact'>Contact</Link></li>
            </ul>
          )}
        </li>
        </ul>
        </div>

        <div className='mt-3'>
            <Link className='mr-3 font-bold text-black bg-red-400 rounded-xl p-2 animate-pulse' to="/skills">
            <i className="fa-regular fa-square-plus"></i> Add Skills</Link>

            {!isLoggedIn? (
            <>
            <Link className='mr-3 font-bold text-black bg-blue-400 rounded-xl p-2' to="/login">
            <i className="fa-solid fa-arrow-right-to-bracket"></i> Login</Link>
            <Link className='font-bold bg-blue-700 text-white rounded-xl p-2' to="/signup">SignUp</Link>
            </>
            ):(
            <>
            <button onClick={handleLogout} className="mr-3 font-bold bg-blue-700 text-white rounded-xl p-2">
            <i class="fa-solid fa-arrow-left"></i> Logout</button>
            <Link className="mr-3 font-bold text-Black border rounded-xl p-2" to="/profile"><i class="fa-regular fa-circle-user"></i> Profile</Link>
            </>
            )}
           
        </div>
    </div>
    </>
  )
}

export default Navbar