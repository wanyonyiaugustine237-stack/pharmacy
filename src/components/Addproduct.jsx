import axios from 'axios'
import React, { useState } from 'react'

const Addproduct = () => {

  // states to hold data
  const [productName,setProductName]=useState("")
  const [productDescription,setProductDescription]=useState("")
  const [productCost,setProductCost]=useState("")
  const [productPhoto,setProductPhoto]=useState("")

   // 3 states
  const [loading,setLoading]=useState("")
  const [success,setSuccess]=useState("")
  const [error,setError]=useState("")

  // create the function to handle submit
  const handlesubmit=async(e)=>{
    e.preventDefault()

    // set loading
    setLoading('loading...')

    // create a formdata
    const formData=new FormData()
    formData.append("product_name",productName)
    formData.append("product_description",productDescription)
    formData.append("product_cost",productCost)
    formData.append("product_photo",productPhoto)


    try {
      const response=await axios.post("http://paateresia.alwaysdata.net/api/add_product",formData)
      setLoading("")
      setError("")
      setSuccess(response.data.Message)

      // reset the input fields
      setProductName("")
      setProductDescription("")
      setProductCost("")
      setProductPhoto("")
      
    } catch (error) {
      setLoading("")
      setSuccess("")
      setError(error.message)  
    }
  }

 
  return (
    <div className='row justify-content-center mt-4'>
      <div className="col-md-6 card shadow p-4">
        <h1>Upload Products and services</h1>
        {/* bind the 3 states */}
        <h2 className="text-warning">{loading}</h2>
        <h2 className="text-success">{success}</h2>
        <h2 className="text-danger">{error}</h2>

        <form action="" onSubmit={handlesubmit}>
          <input type="text" placeholder='Enter product name' className='form-control' onChange={(e)=>setProductName(e.target.value)}/><br />
          <textarea name="" id="" cols="60" className='form-control' onChange={(e)=>setProductDescription(e.target.value)} placeholder='Describe your product'></textarea ><br />
          <input type="number" placeholder='Enter product cost' className='form-control' onChange={(e)=>setProductCost(e.target.value)} /><br />
          <input type="file" className='form-control' required accept='images/*' onChange={(e)=>setProductPhoto(e.target.files[0])} /><br />
          <input type="submit" value='Upload product' className='btn btn-outline-success' />
        </form>

      </div>


      
    </div>
  )
}

export default Addproduct
