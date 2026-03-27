import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {
  // declare the 4 states to hold the data
  const[username,setUsername]=useState("")
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")
  const[phone,setPhone]=useState("")

  // 3 states
  const [loading,setLoading]=useState("")
  const [success,setSuccess]=useState("")
  const [error,setError]=useState("")

  // creat function to handle submit
  const handlesubmit=async(e)=>{

    e.preventDefault()

    // set loading
    setLoading("Please wait...")


    // prepare your data
    const formData=new FormData()
    formData.append("username",username)
    formData.append("email",email)
    formData.append("password",password)
    formData.append("phone",phone)


    try {
      const response=await axios.post("http://paateresia.alwaysdata.net/api/signup",formData)

      setLoading("")

      setSuccess(response.data.Message)

      // clear form
      setUsername("")
      setEmail("")
      setPassword("")
      setPhone("")
    } catch (error) {
      setLoading("")
      setError(error.message)
    }
  }



  return (
    <div className='row justify-content-center mt-4'>
      <div className="col-md-6 card shadow p-4">
        <h2>Sign Up</h2>
        {/* bind the 3 states */}
        <h2 className="text-warning">{loading}</h2>
        <h2 className="text-success">{success}</h2>
        <h2 className="text-danger">{error}</h2>
        

        <form action="" onSubmit={handlesubmit}>
          <input type="text" placeholder='Enter username' className='form-control' onChange={(e)=>setUsername(e.target.value)} required/><br />
          <input type="email" placeholder='Enter email' className='form-control' onChange={(e)=>setEmail(e.target.value)} required/><br />
          <input type="password" placeholder='Enter password' className='form-control' onChange={(e)=>setPassword(e.target.value)} required/><br />
          <input type="tel" placeholder='Enter phone' className='form-control' onChange={(e)=>setPhone(e.target.value)} required/><br />
          <input type="submit" value="Signup" className='btn btn-outline-success w-100' />

        </form>

        {/* link to signin */}
        Already have an account? <Link to='/signin'>Signin</Link>
      </div>
    
    </div>
  )
}

export default Signup
