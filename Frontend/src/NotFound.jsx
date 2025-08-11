import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import MyNavbar from './components/landingPage/Navbar';
const NotFound = () => {
    const navigate = useNavigate();
    useEffect(()=>{
        // navigate('/login')
    },[])
  return (
    <>
    <MyNavbar/>
    <div className="container-fluid" style={{minHeight:"40vh"}}>
        <div className='row'>
            <p className='error_heading text-center '>404</p>
        </div>
        <div className="row mb-5">
            <h1 className='text-center text-danger'> Page Not Found</h1>
            <h4 className='text-center text-dark'>The requested resources could not be found on this server!</h4>
        </div>
    </div>
    </>
  )
}

export default NotFound
