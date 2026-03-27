import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'

const Mpesa = () => {
  const {product}=useLocation().state ||{}

  const [phone,setPhone]=useState("")
  const [message,setMessage]=useState("")
  const imgurl="http://paateresia.alwaysdata.net/static/images/"

  const handlesubmit=async(e)=>{
    e.preventDefault()

    setMessage("please wait we are processing your request...")

    const formData=new FormData()
    formData.append('phone',phone)
    formData.append('amount',product.product_cost)

    const response=await axios.post("http://paateresia.alwaysdata.net/api/mpesa_payment",formData)

    setMessage(response.data.message)

  }

  return (
    <div className='row justify-content-center'>
      <h2 className="text-success mt-3">Lipa na mpesa</h2>
      <h2 className="text-success">{message}</h2>
      <div className="col-md-6">
        <div className="card shadow card-margin">
          <img src={imgurl+product.product_photo} height="400px" style={{objectFit:"contain"}} alt="" />

          <div className="card-body">
            <h5 className='mt-3'>{product.product_name}</h5>
            <p className="text-muted">{product.product_description}</p>
            <b className="text-warning">kshs.{product.product_cost}</b><br />

            <form action="" onSubmit={handlesubmit}>
              <input type="tel" placeholder='Enter phone number(254xxxxxxxxx)' className='form-control' onChange={(e)=>setPhone(e.target.value)} /><br />
              <button type='submit' className='btn btn-success w-100'>Make payment</button>
            </form>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Mpesa
