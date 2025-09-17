import React from 'react'

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css/navigation';
import 'swiper/css/pagination';


const Gallery = () => {
  const styles = {
    h1:{
      fontSize: '24px',
      color: 'white',
      textAlign: 'center'
    },
    p:{
      fontSize: '16px',
      color: 'white',
      textAlign: 'center',
      padding: '0 20px'
    }
  };

  return (
    <div>

      <h1>Courtesy Cars</h1>
      <p>
        24-hour, nationwide towing service; At Great South Autobody we understand the inconvenience 
        of being stuck without a vehicle. That is why we offer a Courtesy vehicle service to our clients 
        to assist your mobility while your vehicle is being repaired with us. We have a large fleet of 
        courtesy vehicles which are frequently replaced ensuring that our vehicles are always new, safe 
        and above all convenient. This means that whatever you require, we will have a solution for you, 
        whether it be an automatic vehicle or a larger vehicle for business purposes, we can guarantee that 
        you will not be inconvenienced while we restore your vehicle to its original glory.
      </p>
    </div>    
  )
}


export default Gallery
