import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signin = () => {
  const navigate=useNavigate()

  // 2 states
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")


  // 3 state process
  const [loading,setLoading]=useState("")
  const [success,setSuccess]=useState("")
  const [error,setError]=useState("")

  const handlesubmit=async(e)=>{
    e.preventDefault()

    // set loading
    setLoading("Please wait...")

    // formdata
    const formData=new FormData()
    formData.append("email",email)
    formData.append("password",password)

    try {
      const response=await axios.post("http://paateresia.alwaysdata.net/api/signin",formData)
      
      setLoading("")

      if (response.data.user){
        setError("")
        setSuccess(response.data.Message)
        navigate("/")
      }
      else{
        setSuccess("")
        setError(response.data.Message)
      }
    } catch (error) {
      setLoading("")
      setError(error.message) 
    }
  }

  return (
    <div className='row justify-content-center mt-4'>
      <div className="col-md-6 card shadow p-4">
      
        <h2>Sign in</h2>

        {/* bind the 3 states */}
        <h2 className="text-warning">{loading}</h2>
        <h2 className="text-success">{success}</h2>
        <h2 className="text-danger">{error}</h2>
        

        <form action="" onSubmit={handlesubmit}>
          <input type="email" placeholder='Email' className='form-control' onChange={(e)=>setEmail(e.target.value)} /><br />
          <input type="password" placeholder='password' className='form-control' onChange={(e)=>setPassword(e.target.value)} /><br />
          <input type="submit" value="Sign In"  className='btn btn-outline-success w-100'/>
        </form>

        Don't have an account? <Link to='/signup'>Signup</Link>
      </div>

      </div>
      
    
  )
}

export default Signin
