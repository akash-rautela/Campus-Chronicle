import React from 'react'
import LandingSlider from './Slider';
import NewsCategory from './NewsCategory';
import NewsDetails from './NewsDetails';
import Navbar from './Navbar';
import LatestNews from './LatestNews';
import ImageGallery from './ImageGallery';
import City from './City';
import AboutUs from './AboutUs';
import LatestVideos from './LatestVideos';
const Home = () => {
  return (
    <>
    <Navbar/>
    <LandingSlider/>
    <NewsCategory/>
    <LatestNews/>
    <ImageGallery/>
    <LatestVideos/>
    <City/>
    <AboutUs/>
    </>
  )
}

export default Home