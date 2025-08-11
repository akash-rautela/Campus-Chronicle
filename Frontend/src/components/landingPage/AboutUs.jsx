import React from 'react'
import { FaInfoCircle } from 'react-icons/fa';
import Navbar from './Navbar';
import { useLocation } from 'react-router-dom';


const AboutUs = () => {
  const location = useLocation();
  return (
    <>
    {location?.pathname!=="/" && <Navbar/>}
      
      <div className="container-fluid p-4">
        <div className="row">
          <div className='h4 fs-3 text-center'>About <b className='p-1' style={{color: 'var(--primaryBg)'}}>Us <FaInfoCircle/></b></div>
          <div className="col-md-7 col-sm-10 mx-auto mb-4">
            <p className='text-center text-secondary'>There are multiple reasons to choose us for reliable, student-focused news. Believe us — you’ll find Campus Chronicle your most trusted campus source.</p>
          </div>
          <div className="col-sm-10 col-md-8 mx-auto text-center bg-light">
            <div className="row p-4">
              <div className="col-md-3">
                <img src="/images/logo4.png" alt="" height="120px" className='w-100' />
              </div>
              <div className="col-md-9 text-start pt-2">
                Campus Chronicle is the official digital news portal run by students, for students. It is a dynamic media initiative designed to inform, engage, and represent the voices across college campuses. With a strong presence in the academic sphere, we deliver timely updates, authentic stories, and insightful articles that matter to students, faculty, and the larger campus community.
              </div>
              <div className="col-md-12 text-start">
                Campus Chronicle publishes news and information that sparks awareness, encourages student participation, and builds an informed youth audience. Our platform covers a range of topics — campus news, national affairs, interviews, opinion columns, placements, tech, culture, and youth trends — all from a student lens.

Currently, Campus Chronicle reaches hundreds of active readers across departments and continues to grow rapidly through digital engagement, live coverage, and exclusive stories. Our goal is to become the most recognized and reliable student news source within the academic ecosystem.


              </div>
            </div>
          </div>


        </div>
      </div>
    </>
  )
}

export default AboutUs
