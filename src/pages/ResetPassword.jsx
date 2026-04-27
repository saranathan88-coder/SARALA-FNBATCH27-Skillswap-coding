import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { useLoaderData } from 'react-router-dom';

export const userLoader=async({params}) => {
    const { id } = params;

    // Get Local storage value
    const users =JSON.parse(localStorage.getItem("users")) || [];
    // console.log(users);

    const user=users.find((a) => a.id === id);
    return user || {name:"User Not Found"};
};

// onSubmit={handleLogin} 
const ResetPassword = () => {
    const user1=useLoaderData();

    const [newPassword,setNewPassword] = useState("");
    const [confirmPassword,setConfirmPassword] = useState("");

    // if (!newPassword || !confirmPassword) {
    //   alert("Please fill all fields");
    //   return;
    // }

    // if (newPassword !== confirmPassword) {
    //   alert("Passwords do not match");
    //   return;
    // }

    // 1. Get users from localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];
    // const users = localStorage.setItem("currentUser", JSON.stringify(user));

    const handleUpdate = () => {

    // 2. Update password
    const updatedUsers = users.map(user =>
      user.email === user1.email
        ? { ...user, password: newPassword }
        : user
    );

    // 3. Save back to localStorage
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    alert("Password updated!");
  };

  return (
    <>
     <hr />
    <div className='bg-blue-200 flex justify-center item-center'>
    <form className='w-2xl bg-white mt-3 mb-5 rounded-xl shadow-xl p-5'>
    <h1 className='text-white font-bold text-center text-2xl mt-5 bg-teal-300 p-2 rounded-xl'>Change Password</h1><br />
    <p className='mb-1'><strong>User :</strong> {user1.name} </p>
    <p className='mb-3'><strong>Email ID:</strong> {user1.email} </p>

    <label htmlFor='npwd' className='mb-2 font-medium'>New Password</label>
    {/* Password  */}
      <input value={newPassword}
          onChange={e => setNewPassword(e.target.value)}
          type="password"
          name="password"
          placeholder="Enter New Password"
          title='1 uppercase, 1 lowercase, 1 digit(s), 1 symbol(s), 6-8 length'
          className="w-full p-2 mb-1 border rounded mb-3" />

      <label htmlFor='cpwd' className='mb-2 font-medium'>Confirm Password</label>
      {/* Confirm Password */}
      <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          className="w-full p-2 mb-3 border rounded" />

      {/*  type="submit" */}
      <button onClick={handleUpdate}
      className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 font-bold" >Update Password</button>
      <h4 className='text-center mt-3'><Link to="/login" className='text-blue-500 font-bold underline'>Login</Link></h4>
    </form>
    </div>
    </>
  )
}

export default ResetPassword