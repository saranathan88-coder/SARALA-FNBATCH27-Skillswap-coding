import React, { useState } from 'react'
import { Link } from 'react-router-dom';

import { useFormik } from "formik";
import * as Yup from 'yup'

const SignUp = () => {

  const formik = useFormik({
     
    initialValues: {
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        city:"",
        agree: false,
      },
  
      validationSchema: Yup.object({
        name: Yup.string()
          .min(3, "Minimum 3 characters")
          .max(10,"Maximum 10 character accepted")
          .required("Name is required"),
  
        email: Yup.string()
          .email("Invalid email")
          .required("Email is required"),

        phone: Yup.string()
          .required("Phone No is required")
          .max(10, "Maximum 10 numbers only")
          .min(10, "Minimum 10 numbers"),

        password: Yup.string()
          .min(6, "Minimum 6 characters")
        //    .matches(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{6,}$/,
        // "Password must contain uppercase, lowercase, number and min 6 chars")
          .required("Password is required"),
  
        confirmPassword: Yup.string()
          .oneOf([Yup.ref("password")], "Passwords must match")
          .required("Confirm Password is required"),

        city: Yup.string()
        //   .min(3, "Minimum 3 characters")
        //   .max(15,"Maximum 10 character accepted")
          .required("City is required"),

        // Checkbox
        agree: 
        Yup.boolean()
        .oneOf([true], "You must accept terms"),

        // feedback: Yup.string()
        //   .min(5, "Minimum 3 characters")
        //   .max(50,"Maximum 10 character accepted")
        //   .required("Feedback is required"),
      }),
  
      // onSubmit: (a1) => {
      //   alert("Account Created Successfully!");
      //   console.log(a1);
      // },

      onSubmit: (values, { resetForm }) => {
       const users = JSON.parse(localStorage.getItem("users")) || [];

      const userExists = users.find(
        (u) => u.email === values.email
      );

      if (userExists) {
        alert("User already exists ❌");
        return;
      }

     const newUser = {
      name: values.name,
      email: values.email,
      phone: values.phone,
      city: values.city,
      password: values.password,
      };

      localStorage.setItem("users", JSON.stringify([...users, newUser]));

      alert("Signup successful ✅");
      //clears all fields
      resetForm();
      }
    
      });

  return (
    <>
    {/* Form  bg-linear-to-r from-cyan-500 to-blue-500 */}
    <div className="flex items-center flex items-center justify-center bg-blue-200 mt-2
      bg-[url(/images/banner3.webp)] bg-no-repeat bg-cover" id="shadow">

      <form onSubmit={formik.handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg w-100 mt-3 mb-3">
    
      <h2 className="text-2xl font-bold mb-6 text-center bg-teal-500 p-2">SignUp Form</h2>
      {/* Name */}
      <input
          type="text"
          name="name"
          placeholder="Enter Name"
          onChange={formik.handleChange} value={formik.values.name}
          className="w-full p-2 mb-1 border rounded" />
      <p className="text-red-500 text-sm mb-3">{formik.errors.name}</p>
       {/* onInput={(e) => setName(e.target.value)}  */}

      {/* Email */}
      <input
          type="email"
          name="email"
          placeholder="Enter Email"
          onChange={formik.handleChange} value={formik.values.email}
          className="w-full p-2 mb-1 border rounded" />
      <p className="text-red-500 text-sm mb-3">{formik.errors.email}</p>
      {/*  onInput={(e) => setEmail(e.target.value)} */}

      {/* Phone */}
      <input
          type="text"
          name="phone"
          placeholder="Enter Phone No"
          onChange={formik.handleChange} value={formik.values.phone}
          className="w-full p-2 mb-1 border rounded" />
      <p className="text-red-500 text-sm mb-3">{formik.errors.phone}</p>
      {/*  onInput={(e) => setPhone(e.target.value)} */}

      {/* Password  */}
      <input
          type="password"
          name="password"
          placeholder="Enter Password"
          onChange={formik.handleChange}value={formik.values.password}
          title='1 uppercase, 1 lowercase, 1 digit(s), 1 symbol(s), 6-8 length'
          className="w-full p-2 mb-1 border rounded" />
      <p className="text-red-500 text-sm mb-3">{formik.errors.password}</p>
      {/*  onInput={(e) => setPwd1(e.target.value)} */}

      {/* Confirm Password */}
      <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          onChange={formik.handleChange} value={formik.values.confirmPassword}
          className="w-full p-2 mb-1 border rounded" />
      <p className="text-red-500 text-sm mb-4">{formik.errors.confirmPassword} </p>
      {/*  onInput={(e) => setPwd(e.target.value)} */}

      {/* City */}
      <input
          type="text"
          name="city"
          placeholder="Enter the City"
          onChange={formik.handleChange} value={formik.values.city}
          className="w-full p-2 mb-1 border rounded" />
      <p className="text-red-500 text-sm mb-3">{formik.errors.city}</p>
      {/*  onInput={(e) => setCity(e.target.value)}  */}

      {/* Feedback */}
      {/* <textarea 
      name="feedback"
      Placeholder="Enter the Feedback"
      onChange={formik.handleChange} value={feedback} onInput={(e) => setFeedback(e.target.value)}
      className="w-full p-2 mb-1 border rounded" />
      <p className="text-red-500 text-sm mb-4">{formik.errors.feedback} </p> */}
      
      <div className='flex'>
      <input type="checkbox" id="agree" name="agree"
      onChange={formik.handleChange} checked={formik.values.agree}/>

      <label htmlFor="agree" style={{ color: "black", display: "block" }}>
      &nbsp; &nbsp;  I agree to terms and conditions</label>
      </div>
      <p className="text-red-500 text-sm mb-3">{formik.errors.agree}</p>
      
        {/* onClick={handleAddToArray} */}
      <button 
      type="submit" className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 font-bold" >
      Create Account</button>

      <h2 className='text-center'>_____________________OR ___________________</h2>

      <button 
      type="submit" className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 font-bold mt-3" >
      <i className="fa-brands fa-google" style={{color:"yellow"}}></i>  Continue with Google</button>

      <h4 className='text-center mt-3'>Already have an account? 
      <Link to="/login" className='text-blue-500 font-bold underline'>Login</Link></h4>
      <h4 className='text-center mt-3 font-bold'>
            <Link to="/" > ⬅️ Back to Home</Link>
      </h4>
      
      </form>

      
     </div>
    </>
  )
}

export default SignUp