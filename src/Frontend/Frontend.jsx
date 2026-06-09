import React, { useState, useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react'; // Swiper'ı doğru şekilde import et
// import Swiper styles
import 'swiper/css';
import Header from '../Header/Header'
import Footer from '../Header/Footer';
import SubNews from './SubNews';
import NewsSection from './NewsSection';
import Slider from './Slider';
import CommentsSection from './CommentsSection';
import DataSection from './DataSection';
import ProjectSlider from './ProjectSlider';
import './Header.css';
import './style.css';
import './custom.css';
import './Subnews.css';
import 'glightbox/dist/css/glightbox.min.css';










const Apps = () => {
  return (
    <div>
      <Header />
      <Slider />
      <ProjectSlider />
      <NewsSection />
      <SubNews />
      <CommentsSection />
      <DataSection />
      <Footer />

    </div>
  );
};

export default Apps;
