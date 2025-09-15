import React from 'react'
import AboutUs from '../Components/About/AboutUs'
import Home from '../Components/Home/home'
import Gallery from '../Components/Home/GallerySection/gallery'
import Service from '../Components/Service/service'
import Approval from '../Components/Approval/Approvel'
import Footer from '../Components/Footer/footer'
const HomeComponents = () => {
  return (
    <div>
      <Home/>
     <Gallery/>
      <Service/>
    <Approval/>
      <AboutUs/>
      <Footer/>
    </div>
  )
}

export default HomeComponents
