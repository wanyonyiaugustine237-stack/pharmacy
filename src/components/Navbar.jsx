import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='row'>
        <div className="col-md-12">
            <div className="navbar navbar-expand-lg  px-4 py-3 bg-white shadow">
                <div className="container-fluid">
                <Link className='navbar-brand'>Online pharmacy</Link>
            
            <button className='navbar-toggler' type='button' data-bs-toggle="collapse" data-bs-target="#navbarnav">
                <span className='navbar-toggler-icon'></span>
            </button>
{/* navbar items */}
            <div className="collapse navbar-collapse" id='navbarnav'>
                <div className="navbar-nav me-auto gap-3">
                    <div className="nav-item">
                        <Link to="/addproduct" className='nav-link'>Add product</Link>
                    </div>
                    <div className="nav-item">
                    <Link to="/" className='nav-link'>Get product</Link>
                    </div>               
                </div>

                {/* SIGNIN AND SIGNUP */}
                <div className="navbar nav ms-auto gap-2">
                    <div className="nav-item">
                        <Link to="/signup" className='nav-link'>Signup</Link>
                    </div>
                    <div className="nav-item">
                        <Link to="/signin" className='nav-link'>Signin</Link>
                    </div>
                </div>
            </div>



             </div>
        </div>
      
    </div>
</div> 
  )
}

export default Navbar
