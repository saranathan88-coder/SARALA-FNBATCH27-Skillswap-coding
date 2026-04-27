import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

import './Login.css'

const Login = () => {

  // Hook
  const navigate = useNavigate();

  //Get input values
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  //Form Onsubmit
  const handleLogin = (e) => {
    e.preventDefault(); 

    if (!email || !password) {
    alert("Please enter email and password");
    return;
    }

    // Get Local storage value
    const users =JSON.parse(localStorage.getItem("users")) || [];
    console.log(users);

    // Check Users compare with input
    const user = users.find(
    (u) =>
      u.email.toLowerCase() === email.trim().toLowerCase() &&
      u.password === password.trim()
    );
    console.log(user);

    // Display message in browser
    if (user) {
      localStorage.setItem("isLoggedIn", "true"); 
      // localStorage.setItem("currentUser", JSON.stringify(user));
      localStorage.setItem("currentUser", JSON.stringify(user));

      setMessage("Login successful ✅");

      // Clear input fields
      setEmail("");
      setPassword("");

    // redirect
      navigate("/home"); // redirect to home/dashboard
    } 
    else {
      setMessage("Invalid credentials ❌");
    }
    };

  return (
  <>
  <hr />
  
  <div id="container">
  <div id="shape"></div>
  <div id="shape"></div>
  <div id="shape"></div>
  </div>

    <div className='bg-blue-200 flex justify-center item-center'>
     <form onSubmit={handleLogin} className='w-2xl bg-white mt-3 mb-5 rounded-xl shadow-xl p-5'>
      <h1 className='text-blue-500 font-bold text-center text-2xl mt-5 bg-blue-300 p-2 rounded-xl'>Login to SkillSwap</h1><br />

      {/* Email */}
      <label htmlFor='email' className='mt-3'>Email</label><br />
      <input name="email" placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      className='w-full bg-white text-black border-solid outline rounded-lg p-2 mt-3'/><br />

      {/* Password */}
      <label htmlFor='pwd'>Password</label><br />
      <input type="password" name="password" placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      className='w-full bg-white border-solid outline rounded-lg p-2 mt-3' /><br /><br />

    <button type="submit"
    className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 font-bold" >Login</button><br />

    {message && (
    <p className="text-center mt-2 text-red-500 font-bold">
      {message}
    </p>
    )}

    <h2 className='text-center'>_______________________ OR _______________________</h2>

      <button 
      type="button" className="w-full bg-black text-white p-2 rounded hover:bg-blue-600 font-bold mt-3" >
      <i className="fa-brands fa-google" style={{color:"yellow"}}></i>  Continue with Google</button>

      <h4 className='text-center mt-3'>Don't Have an account?  <Link to="/signup" className='text-blue-500 font-bold underline'>SignUp</Link></h4>
      {/* <button onClick={handleClick}
      className='bg-indigo-500 hover:bg-fuchsia-500 font-bold text-white p-2 rounded mt-3
      transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-indigo-500'>View User Info</button> */}
      <h4 className='text-center mt-3'><Link to="/forget" className='text-red-500 font-bold underline'>Forget Password </Link></h4>
      <h4 className='text-center mt-3 font-bold'>
            <Link to="/" > ⬅️ Back to Home</Link>
      </h4>

  </form>
</div>
  </>
  )
}

export default Login