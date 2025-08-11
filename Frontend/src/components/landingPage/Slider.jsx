import { FaNewspaper, FaEye, FaCalendar } from "react-icons/fa";
import React, { Component, useState } from "react";
import Slider from "react-slick";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import axios from "axios";
const LandingSlider = () => {
    const navigate=useNavigate()
    const [data, setData] = useState([]);
    useEffect(() => {
        fetchData()
      }, [])
    const fetchData = async () => {
        const response = await axios.get('http://localhost:9000/api/top-ten-news');
        console.log(response);
        if (response?.data?.code == 200) {
          setData(response?.data?.data)
        }
    }

    const styles = {
        basicStyle: {
            minHeight: '500px'
        },
        images: {
            height: '160px',
            width: '100%'
        },
        slideImages: {
            height: '550px'
        },
        headlineStyle: {
            color: 'black',
            fontSize: '16px',
            fontWeight: 'bold'
        },
        dateStyle: {
            color: 'gray',
            fontSize: '14px'
        },
        buttonStyle: {
            background: 'var(--primaryBg)',
            color: 'white'
        }
    }

    const sliderData = [
        {
            img: '/images/slider1.jpg',
            title: 'demo slide label',
            content: 'Some representative placeholder content for the first slide.'
        },
        {
            img: '/images/slider2.jpg',
            title: 'demo2 slide label',
            content: 'Some representative placeholder content for the second slide.'
        },
        {
            img: '/images/slider5.jpg',
            title: 'demo3 slide label',
            content: 'Some representative placeholder content for the third slide.'
        },
        {
            img: '/images/slider6.jpg',
            title: 'demo4 slide label',
            content: 'Some representative placeholder content for the first slide.'
        },
        {
            img: '/images/slider7.jpg',
            title: 'demo4 slide label',
            content: 'Some representative placeholder content for the first slide.'
        }
    ]

    return (<>
        <div className="container-fluid" style={styles.basicStyle}>
            <div className="row" style={styles.basicStyle}>
                <div className="col-md-7 col-sm-12">
                    <div
                        id="carouselExampleCaptions"
                        className="carousel slide"
                        data-bs-ride="carousel"
                    >
                        <div className="carousel-indicators">
                            <button
                                type="button"
                                data-bs-target="#carouselExampleCaptions"
                                data-bs-slide-to={0}
                                className="active"
                                aria-current="true"
                                aria-label="Slide 1"
                            />
                            <button
                                type="button"
                                data-bs-target="#carouselExampleCaptions"
                                data-bs-slide-to={1}
                                aria-label="Slide 2"
                            />
                            <button
                                type="button"
                                data-bs-target="#carouselExampleCaptions"
                                data-bs-slide-to={2}
                                aria-label="Slide 3"
                            />
                            <button
                                type="button"
                                data-bs-target="#carouselExampleCaptions"
                                data-bs-slide-to={3}
                                aria-label="Slide 4"
                            />
                            <button
                                type="button"
                                data-bs-target="#carouselExampleCaptions"
                                data-bs-slide-to={4}
                                aria-label="Slide 5"
                            />
                        </div>
                        <div className="carousel-inner">
                            {
                                sliderData.map((item, index)=>{
                                    return(<>
                                        <div className={`carousel-item ${index === 0 ? "active" : ""}`} 
                                        data-bs-interval="2000"
                                        key={index}>
                                            <img style={styles.slideImages} src= {item.img} className="d-block w-100" alt="path not found" />
                                            <div className="carousel-caption d-none d-md-block">
                                                {/* <h5>{item.title}</h5>
                                                <p>{item.content}</p> */}
                                            </div>
                                        </div>
                                    </>)
                                })
                            }
                        </div>
                        <button
                            className="carousel-control-prev"
                            type="button"
                            data-bs-target="#carouselExampleCaptions"
                            data-bs-slide="prev"
                        >
                            <span className="carousel-control-prev-icon" aria-hidden="true" />
                            <span className="visually-hidden">Previous</span>
                        </button>
                        <button
                            className="carousel-control-next"
                            type="button"
                            data-bs-target="#carouselExampleCaptions"
                            data-bs-slide="next"
                        >
                            <span className="carousel-control-next-icon" aria-hidden="true" />
                            <span className="visually-hidden">Next</span>
                        </button>
                    </div>


                </div>
                <div className="col-md-5 col-sm-12" >
                    <div className="h3 text-center my-3">Top 10 News <span style={{ color: 'var(--primaryBg)', fontWeight: "bold" }}>Headline <FaNewspaper /></span> </div>  
                    <div  className="slider-container" style={{ height: '480px', overflow: 'hidden' }}>
                        <Slider
                            dots={false}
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
                            {data.map((item, index) => (
                            <div key={index} style={{ padding: '5px' }}>
                                <div className="row m-1 rounded-2 p-0 border border-1" style={{ height: '150px' }}>
                                <div className="col-4 p-0">
                                    <img
                                    src={item.url}
                                    alt="news"
                                    style={{ height: '150px', width: '90%', objectFit: 'cover' }}
                                    />
                                </div>
                                <div className="col-8 d-flex flex-column justify-content-between p-2">
                                    <div style={styles.headlineStyle}>{item.title}</div>
                                    <p>{item?.desc?.slice(0, 50)}...</p>
                                    <div onClick={()=>{localStorage.setItem("newsDetails",JSON.stringify(item));navigate('/news-details')}} className="btn btn-sm mt-1" style={styles.buttonStyle}>
                                    View More <FaEye />
                                    </div>
                                    <div style={styles.dateStyle}>
                                    <FaCalendar style={{ color: 'var(--primaryBg)', fontSize: '14px' }} /> Date: {new Date(item?.createdAt)?.toDateString()}
                                    </div>
                                </div>
                                </div>
                            </div>
                            ))}
                        </Slider>
                    {data?.length == 0 && <h3 className="text-center">No Record Found</h3>}
                    </div>
                </div>
            </div>
        </div>
    </>)
}

export default LandingSlider;