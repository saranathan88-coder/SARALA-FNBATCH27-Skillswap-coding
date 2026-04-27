import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
// import { useSelector, useDispatch } from "react-redux";

const ForgetPassword = () => {
    const [isDisabled, setIsDisabled] = useState(false);

    // const handleClick = () => {
    //     setIsDisabled((prev) => !prev);
    // };

    // OTP Generate
    const [otp, setOtp] = useState("");
    const [otp1, setOtp1]=useState("");
    const navigate=useNavigate();

    const generateOTP = (e) => {

        if (email !== null && email.length > 0) {
        e.preventDefault();
        const newOtp = Math.floor(1000 + Math.random() * 9000);
        setOtp(newOtp);

        setIsDisabled((prev) => !prev);
        }
        else
        {
            alert("Please Enter the Email Id");
        }
    };

     
     const getOTP = (e) => {
        e.preventDefault();
        // if(otp1 === otp)
        // {
        // navigate('/reset');
        navigate(`/reset/${email}`);
        // }
    }

    const [email, setEmail] = useState("");

    const handleLogin = (e) => {
    e.preventDefault(); // ✅ VERY IMPORTANT

    // Get Local storage value
    const users =JSON.parse(localStorage.getItem("users")) || [];
    console.log(users);

    // Check Users compare with input
    const user = users.find(
      (u) => u.email === email.trim()
    );

    if (user) 
    {
        // alert("OTP sent to your mobile");
    }
    else
    {
        alert("Invalid Email Id");
    }
    };
    

  return (
    <>
    <span>{otp}</span>
    <hr />
    <div className='bg-blue-200 flex justify-center item-center'>
     <form onSubmit={handleLogin} className='w-2xl bg-white mt-3 mb-5 rounded-xl shadow-xl p-5'>
      <h1 className='text-white font-bold text-center text-2xl mt-5 bg-red-300 p-2 rounded-xl'>Forget Password</h1><br />

      {/* Email */}
      <label htmlFor='email' className='mt-3'>Email</label><br />
      <input name="email" placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      className='w-full bg-white text-black border-solid outline rounded-lg p-2 mt-3'/><br /><br />

      <button onClick={generateOTP}
        className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 font-bold" >
        {isDisabled ? "Set OTP" : "Get OTP"}    </button><br />
    </form>
    </div>

    <div>
      {/* <button onClick={handleClick}>
        {isDisabled ? "Enable Div" : "Disable Div"}
      </button> */}

      <div className='text-center bg-blue-200'
        style={{
          pointerEvents: isDisabled ? "auto" : "auto",
          opacity: isDisabled ? 0 : 1,
          padding: "20px"
        }}>
        
        <label htmlFor='otp' className='text-m font-bold text-black'>Enter Your OTP Number: </label>
        <input type="text" 
        onChange={(e) => setOtp1(e.target.value)}
        className='w-50 bg-white text-black border-solid outline rounded-lg p-2 mt-3 mr-5'/>
        <button onClick={getOTP}
        className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 font-bold">
            Reset Password
        </button>
      </div>
    </div>
        {/* <Link to="/reset" > Reset Password</Link> */}
    
    </>
  )
}

export default ForgetPassword