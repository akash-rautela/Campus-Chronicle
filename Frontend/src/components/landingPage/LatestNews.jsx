import axios from 'axios'
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Slider from "react-slick";
import { FaNewspaper, FaEye, FaCalendar } from "react-icons/fa";
import { useRef } from 'react';

function LatestNews() {
  const [categoryList, setCategoryList] = useState([])
  const [newsList, setNewsList] = useState([])
  const [cityList, setCityList] = useState([])
  const sliderRef = useRef(null);

  useEffect(() => {
    fetchCategory()
    fetchTopNews()
    fetchCity()
  }, [])
  const navigate = useNavigate()
  const fetchCategory = async () => {
    const response = await axios.get('http://localhost:9000/api/top-category');
    if (response?.data?.code == 200) {
      setCategoryList(response?.data?.data?.slice(0, 4));
    }
  }
  const fetchTopNews = async () => {
    const response = await axios.get('http://localhost:9000/api/top-ten-news');
    if (response?.data?.code == 200) {
      setNewsList(response?.data?.data?.slice(0, 3));
    }
  }
  const fetchCity = async () => {
    const response = await axios.get('http://localhost:9000/api/top-city');
    if (response?.data?.code == 200) {
      setCityList(response?.data?.data?.slice(0, 4));
    }
  }

   const sliderSettings = {
    dots: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    vertical: true,
    verticalSwiping: true,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: false
  };


  return (<>
    <div className="row py-2">
      <p className='text-center fs-3'>Latest <b className='text-mycolor'>News</b></p>
      <div className="col-sm-10 mx-auto">
        <div className="row">
        </div>
        <div className="row py-3">
          <div className="col-sm-3" style={{maxHeight:"341px"}}>
            <div className="card mx-auto shadow-lg">
              <div className="card-header text-center text-light h5" style={{ background: "var(--primaryBg)" }}>News Category</div>
              <ul className="list-group list-group-flush">

                {categoryList?.map((item) => {
                  return (<>
                    <li onClick={() => { localStorage.setItem("newsDetails", JSON.stringify(item)); navigate('/news-details') }} className="list-group-item">
                      <div className="card m-1">
                        <div className="row g-0">
                          <div className="col-4">
                            <img src={item?.url} alt="" className=' img-fluid rounded-start' style={{ height: "50px", width: "100%" }} />
                          </div>
                          <div className="col-8 ">
                            <p className='text-center pt-1 '>{item?.category}</p>
                          </div>
                        </div>
                      </div>
                    </li></>)
                })}
              </ul>
              {categoryList?.length == 0 && <h3 className="text-center">No Record Found</h3>}
            </div>
          </div>
          <div className="col-sm-6" style={{height:"341px"}}>
            <div  className="slider-container" style={{ height: '380px', overflow: 'hidden' }}>
                        <Slider
                            dots={true}
                            infinite={true}
                            slidesToShow={3}
                            slidesToScroll={1}
                            vertical={true}
                            verticalSwiping={true}
                            autoplay={true}
                            autoplaySpeed={3000}
                            pauseOnHover={true}
                            arrows={false} 
                        >
                            {newsList.map((item, index) => {
                              return(<>
                                <div key={index} style={{ padding: '5px' }}>
                                <div className="row m-2 rounded-2 p-0 border border-1" style={{ height: '150px' }}>
                                <div className="col-4 p-0">
                                    <img
                                    src={item.url}
                                    alt="news"
                                    style={{ height: '98%', width: '90%', objectFit: 'cover' }}
                                    />
                                </div>
                                <div className="col-8 d-flex flex-column justify-content-between p-2">
                                    <div className='fw-bolder' >{item.title}</div>
                                    <p>{item?.desc?.slice(0, 10)}...</p>
                                    <div onClick={()=>{localStorage.setItem("newsDetails",JSON.stringify(item));navigate('/news-details')}} className="btn btn-sm mt-1 text-light" style={{background:"var(--primaryBg)"}}>
                                    View More <FaEye />
                                    </div>
                                    <div>
                                    <FaCalendar style={{ color: 'var(--primaryBg)', fontSize: '14px' }} /> Date: {new Date(item?.createdAt)?.toDateString()}
                                    </div>
                                </div>
                                </div>
                            </div>
                              </>)
                            })}
                        </Slider>
                    {newsList?.length == 0 && <h3 className="text-center">No Record Found</h3>}
                    </div>
                    
          </div>
          <div className="col-sm-3" >
            <div className="card mx-auto shadow-lg">
              <div className="card-header text-center text-light h5" style={{ background: "var(--primaryBg)" }}>Cities</div>
              <ul className="list-group list-group-flush " style={{maxHeight:"341px"}}>

                {
                  cityList.map((item) => {
                    return (<>
                      <li onClick={() => { localStorage.setItem("newsDetails", JSON.stringify(item)); navigate('/news-details') }} className="list-group-item">

                        <div className="card m-1">
                          <div className="row g-0">
                            <div className="col-4">
                              <img src={item.url} alt="" className='categoryimg img-fluid rounded-start' />
                            </div>
                            <div className="col-8 ">
                              <p className='text-center pt-1 '>{item.city}</p>
                            </div>
                          </div>
                        </div>
                      </li>
                    </>)
                  })
                }
              </ul>
                {cityList?.length == 0 && <h3 className="text-center">No Record Found</h3>}
            </div>
          </div>
        </div>
      </div>
    </div></>
  )
}

export default LatestNews
