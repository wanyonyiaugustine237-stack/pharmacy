import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Getproduct = () => {
  const navigate=useNavigate()

  const [products,setProducts]=useState([])
  const [loading,setLoading]=useState("")
  const [error,setError]=useState("")

  const getProduct=async()=>{
    
    setLoading("Please wait, we are working on your needs")

    try {
      const response=await axios.get("http://paateresia.alwaysdata.net/api/get_product")
      setLoading("")
      setProducts(response.data)
    } catch (error) {
      setError(error.message)
      setLoading("")
    }
  }


  useEffect(()=>{
    getProduct()
  },[])

  const imgurl="http://paateresia.alwaysdata.net/static/images/"
  return (
    <div className='row'>
      <h3 className='mt-3'>Available products and sevices</h3>
      <h2 className="text-warning">{loading}</h2>
      <h2 className="text-danger">{error}</h2>


      {/* carousel */}
      <div class="col-md-12">
            
             <div class="carousel slide" data-bs-ride="carousel" id="mycarousel">
                
                 <div class="carousel-inner">

                    
                     <div class="carousel-item active">
                        <img src="images/image1.jpg" alt="image1" class="w-100 d-block" height="300px" />
                     </div>
                     
                      <div class="carousel-item">
                        <img src="images/image2.jpg" alt="image2" class="w-100 d-block" height="300px"  />
                      </div>
                      
                       <div class="carousel-item">
                        <img src="images/image3.jpg" alt="image3" class="w-100 d-block" height="300px"  />
                       </div>
                       
                        <div class="carousel-item">
                          <img src="images/image4.jpg" alt="image4"  class="w-100 d-block"  height="300px" />
                        </div>

                        <div class="carousel-item">
                          <img src="images/image5.jpg" alt="image5"  class="w-100 d-block" height="
                          300px" />
                        </div>
                 </div>

                 <a href="#mycarousel" class="carousel-control-prev" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon bg-danger"></span>
                 </a>
                 <a href="#mycarousel" class="carousel-control-next" data-bs-slide="next">
                    <span class="carousel-control-next-icon bg-danger"></span>
                 </a>

      </div>
    </div>

{/* map over products and display */}
    {products.map((product)=>(
      <div className="col-md-3 justify-content-center mt-3">
        <div className="card shadow card-margin">
          <img src={imgurl+product.product_photo} alt="" height="200px" />
          <div className="card-body">

            {/* element to display the products */}
            <h5 className="mt-3">{product.product_name}</h5>
            <p className="text-muted">{product.product_description}</p>
            <b className="text-warning">{product.product_cost}</b><br />
            <button className='btn btn-success w-100' onClick={()=>navigate("/mpesa",{state:{product}})}>Purchase now</button>
          </div>
        </div>
        </div>
        ))}
        <footer class="bg-dark text-white text-center p-2">
    <h5>Developed by Teresia @2026 all rights reserved</h5>
  </footer>

    </div>
  )
}
  
  

export default Getproduct
