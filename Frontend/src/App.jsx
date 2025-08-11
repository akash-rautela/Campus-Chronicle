import './App.css';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import TopNavbar from './components/landingPage/TopNavbar';
import Logo from './components/landingPage/Logo';
import {useLocation, Route, Routes} from 'react-router-dom';
import Home from './components/landingPage/Home';
import Login from './components/user/Login';
import Footer from './components/landingPage/Footer';
import ContactUs from './components/landingPage/ContactUs';
import AboutUs from './components/landingPage/AboutUs';
import NewsCategory from './components/landingPage/NewsCategory';
import NewsDetails from './components/landingPage/NewsDetails';
import ImageGallery from './components/landingPage/ImageGallery';
import LatestVideos from './components/landingPage/LatestVideos';
import Registration from './components/user/Registration';
import AdminContactUs from './components/admin/AdminContactUs';
import AllNews from './components/admin/AllNews';
import EditProfile from './components/admin/EditProfile';
import YourNews from './components/user/YourNews';
import UserEditProfile from './components/user/UserEditProfile';
import UserAddNews from './components/user/UserAddNews';
import UserAllList from './components/user/UserAllList';
import { useEffect, useState } from 'react';
import NotFound from './NotFound';
import UserEditNews from './components/user/UserEditNews'

function App() {
  const location = useLocation();
  const [userData, setUserData]=useState(null);
  useEffect(()=>{
    const user = JSON.parse(localStorage.getItem('userInfo'));
    setUserData(user);
  },[location?.pathname]);
return(<>

  <TopNavbar/>
  <Logo/>
    <Routes>
      {/* landingPage */}
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<AboutUs/>}/>
      <Route path='/news-category' element={<NewsCategory />}/>
      <Route path='/news-details' element={<NewsDetails/>}/>
      <Route path='/Gallery-photos' element={<ImageGallery/>}/>
      <Route path='/Gallery-videos' element={<LatestVideos/>}/>
      <Route path='/Contact' element={<ContactUs/>}/>
      <Route path='/registration' element={<Registration/>}/>
      <Route path='/login' element={<Login/>}/>

      {/* admin route  */}
      {
        userData?.userType == 'admin' && <>
          <Route path='/admin-profile' element={<EditProfile/>}/>
          <Route path='/admin-newslist' element={<AllNews/>}/>
          <Route path='/admin-contactus' element={<AdminContactUs/>}/>
        </>
      }
      {/* user route  */}
      {
        userData?.userType  == 'user' && <>
          <Route path='/user-edit-profile' element={<UserEditProfile/>}/>
          <Route path='/user-addnews' element={<UserAddNews/>}/>
          <Route path='/user-edit-news' element={<UserEditNews/>}/>
          <Route path='/user-list' element={<YourNews/>}/>
          <Route path='/user-all-list' element={<UserAllList/>}/>
        </>
      }
      <Route path='*' element={<NotFound/>}/>
    </Routes>
    <Footer/>
</>)
}

export default App
