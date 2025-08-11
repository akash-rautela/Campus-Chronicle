import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Navbar, Nav, NavDropdown, Container } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaInfoCircle,
  FaNewspaper,
  FaImages,
  FaEnvelope,
  FaBlogger,
  FaCommentDots,
  FaSignInAlt,
  
} from "react-icons/fa";
import { useState } from "react";

import Login from "../user/Login";

const MyNavbar = () => {
  const navigate = useNavigate();

  const [userInfo, setUserInfo] = useState(null);
  useEffect(()=>{
   const userData =  JSON.parse(localStorage.getItem('userInfo'));
  setUserInfo(userData)
  },[])

  const logOut=()=>{
    localStorage.removeItem('userInfo');
    navigate('/login')
  }

  if(userInfo?.userType == "user"){
    return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            <img src="./images/logo4.png" alt="News Portal" height="60px" width="120px"/>
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0"> 
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/user-edit-profile">
                   Profile
                </Link>
              </li>  
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/user-addnews">
                   Post
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/user-list">
                   Your News
                </Link>
              </li>
               <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/user-all-list">
                   All News
                </Link>
              </li>
              <li className="nav-item" onClick={logOut}>
                <Link className="nav-link active" aria-current="page" >
                  Logout
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav> 
    </>
  )

  }else if(userInfo?.userType=="admin"){
   return (
    <>
    <Navbar bg="light" expand="lg" className="shadow-sm text-center">
      <Container>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto align-items-center">
            <Nav.Link as={Link} to="/admin-profile" ><FaHome className="me-1" /> Profile</Nav.Link >
            <Nav.Link as={Link} to="/admin-newslist" ><FaHome className="me-1" /> AllNews</Nav.Link >
            <Nav.Link as={Link} to="/admin-contactus" ><FaHome className="me-1" /> Contact Us</Nav.Link >
            <Nav.Link  onClick={logOut} ><FaSignInAlt className="me-1" /> Logout</Nav.Link >
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar></>
   )

  }else{
    return (
    <>
    <Navbar bg="light" expand="lg" className="shadow-sm text-center">
      <Container>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto align-items-center">
            <Link className="navbar-brand text-start" to="/">
            <img src="./images/logo4.png" alt="News Portal" height="60px" width="120px"/>
          </Link>
            <Nav.Link as={Link} to="/" ><FaHome className="me-1" /> Home</Nav.Link >
            <Nav.Link as={Link} to="/about" ><FaInfoCircle className="me-1" /> About Us</Nav.Link >
            <NavDropdown title={<><FaImages className="me-1" /> Gallery</>} id="gallery-dropdown">
              <NavDropdown.Item as={Link} to="/gallery-photos">Photos</NavDropdown.Item>
              <NavDropdown.Item  as={Link} to="/gallery-videos">Videos</NavDropdown.Item>
            </NavDropdown>
            <Nav.Link as={Link} to="/contact" ><FaEnvelope className="me-1" /> Contact Us</Nav.Link >
            <Nav.Link as={Link} to="/registration" ><FaSignInAlt className="me-1" /> Registration</Nav.Link >
            {/* <Nav.Link as={Link} to="/admin-login" ><FaSignInAlt className="me-1" /> Admin Login</Nav.Link > */}
            <Nav.Link as={Link} to="/Login" ><FaSignInAlt className="me-1" /> Login</Nav.Link >
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar></>
  );
  }
};

export default MyNavbar;
