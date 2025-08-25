"use client"
import { useRouter } from 'next/navigation';
import React from 'react'

export default function Login() {
     const router = useRouter();
     const [formData,setFormData] = React.useState({
          email: '',
          password: ''
     })
     const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
          e.preventDefault();
          console.log(formData);
          let email = formData.email;
          let password = formData.password;
          if(email === "admin@gmail.com" && password === "123456"){
               // alert("Login Success");
               router.push("/dashboard")
          }else{
               alert("Login Failed");
               router.push("/")
          }
     }
     const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          setFormData({
               ...formData,
               [e.target.name]: e.target.value
          })
     }
  return (
    <div className='flex justify-center items-center h-screen'>
     <form onSubmit={handleSubmit} className='flex flex-col gap-2 p-10 border border-gray-300 rounded'>
          <h2 className='text-2xl font-bold text-center'>Login</h2>
          <input className='border border-gray-300 rounded p-2 mb-2' name='email' type="email" placeholder='Email' onChange={handleChange} />
          <input className='border border-gray-300 rounded p-2 mb-2' name='password' type="password" placeholder='Password' onChange={handleChange} />
          <button className='bg-blue-500 text-white p-2 rounded' type="submit">Login</button>
     </form>
    </div>
  )
}
