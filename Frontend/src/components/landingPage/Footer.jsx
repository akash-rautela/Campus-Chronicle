import React from 'react'
import { FaGithub ,FaGooglePlusG,FaLinkedinIn, FaPinterest, FaFacebookF, FaGooglePlay, FaApple } from 'react-icons/fa'

const Footer = () => {
  const styles = {
    basicStyle:  {
      boxSizing: 'borderbox',
      minHeight: '100px',
      padding: '20px',
      color: 'white'
    }
  }
  return (
    <>
      <div className="container-fluid m-0 bg-dark " style={styles.basicStyle}>
        <div className="row fixed-Bottom bg-dark" style={styles.basicStyle}>
          <div className="col-md-3 col-sm-10">
            <div className="row" >
              <img src="/images/logo4.png" alt="path not found" style={{height: "250px"}}/>
            </div>
            {/* <FaGooglePlay/>Google Play <br />
            <FaApple/> App Store  */}
          </div>
          <div className="col-md-6 col-sm-10 mt-2 ">
            At My Campus Chronicle, we believe that every voice matters, every story deserves a spotlight, and every campus moment is history in the making.
We are more than just a news portal — we are a movement of young minds, curious hearts, and fearless storytellers.

Our mission is simple: To inform with integrity, inspire with truth, and ignite conversations that create change.
Whether it’s breaking news, unheard student stories, campus innovations, or opinions that challenge the norm — we’re here to document the spirit of the youth, one headline at a time.

This is your platform. Your Chronicle. Your voice.


            <div className='text-center text-light fs-5'>
              &nbsp;<a target='_blank' className='text-light' href="mailto:akashrautelacms@gmail.com"><FaGooglePlusG/></a>
              &nbsp;<a target='_blank' className='text-light' href="www.linkedin.com/in/akash-singh-rautela-7530b328b"><FaLinkedinIn/></a>
              &nbsp;<a target='_blank' className='text-light' href="https://github.com/akash-rautela"><FaGithub /></a>
            </div>
          </div>
          <div className="col-md-3 col-sm-10 mt-2 ">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.161150933276!2d80.96384467514441!3d26.898380260706872!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39995785d5f7f1a5%3A0xffa47f1efe103f0d!2sTechpile%20Technology%20Private%20Limited!5e0!3m2!1sen!2sin!4v1753896162449!5m2!1sen!2sin"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className='w-100'
            />
          </div>
        </div>
        <div className="row">
          <hr className='text-secondary' />
          <div className="col-sm-12 text-center">
            Designed & Developed By: <a className='text-light' style={{textDecoration:'none'}} href="https://share.google/poEu3IaH1evXwyGLT"> Akash Singh Rautela &copy;</a>
          </div>
        </div>
      </div>
    </>
  )
}

export default Footer
