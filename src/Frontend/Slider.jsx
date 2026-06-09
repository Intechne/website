import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react'; 
import { Pagination } from 'swiper/modules'; 
import 'swiper/css';
import 'swiper/css/pagination';
import './Header.css';
import './style.css';
import './custom.css';
import './Subnews.css';

const SliderData = [
  {
    title: "TEKNOFEST",
    description:
      "TEKNOFEST, Türkiye’de milli teknolojinin geliştirilmesi konusunda kritik rol oynayan ve birçok kuruluşun paydaşlığıyla düzenlenen Türkiye'nin ilk ve tek havacılık, uzay ve teknoloji festivalidir.",
    link: "https://www.t3vakfi.org/tr/projelerimiz/teknofest",
    image:
      "https://cdnv2.t3vakfi.org/media/uploaded/CYs37jOnZGWDfCCOXKjlDbn1Cohc99Ub.jpg",
    stats: [
      { label: "7. Yıl - 10. Festival", value: "" },
      { label: "Paydaş Kurum", value: "128" },
      { label: "Yarışma", value: "50" },
      { label: "Yarışmacı Başvurusu", value: "1.650.000+" },
    ],
  },
  {
    title: "DENEYAP TEKNOLOJİ ATÖLYELERİ",
    description:
      "Geleceğin Teknoloji Yıldızları'nı yetiştirmek amacıyla 2 aşamalı sınavı başarı ile tamamlayan öğrencilerimize 11 farklı başlıkta 36 ay boyunca ücretsiz teknoloji eğitimleri veriyoruz.",
    link: "/tr/projelerimiz/deneyap",
    image: "https://cdnv2.t3vakfi.org/media/slider/3d_.jpg",
    stats: [
      { label: "3 Ülke - 81 İl", value: "" },
      { label: "Atölye", value: "132" },
      { label: "Öğrenci", value: "15.910" },
      { label: "Eğitmen", value: "9.010" },
    ],
  },
  {
    title: "MİLLİ TEKNOLOJİ BURS PROGRAMI",
    description:
      "Özdemir Bayraktar Milli Teknoloji Burs Programı kapsamında Milli Teknoloji Hamlesi vizyonuna sahip, Türkiye’nin yerli ve milli teknolojisini geliştirmesine katkı sağlamak konusunda istekli ortaokul, lise, lisans, yüksek lisans ve doktora öğrencilerine burs desteği sağlıyoruz.",
    link: "/tr/projelerimiz/ozdemir-bayraktar-milli-teknoloji-burs-programi",
    image: "https://cdnv2.t3vakfi.org/media/slider/SS_____.jpg",
    stats: [
      { label: "İl", value: "81" },
      { label: "2024 Toplam Bursiyer", value: "5.000" },
      { label: "Bugüne Kadar Toplam Bursiyer", value: "13.162" },
    ],
  },
];

const Slider = () => {
  return (
    <div className="slider-container">
      <Swiper
        modules={[Pagination]}
        spaceBetween={30}
        slidesPerView={1}
        pagination={{ clickable: true }}
      >
        {SliderData.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="slider">
              <div className="slider--text-area">
                <h3>
                  <strong>{slide.title}</strong>
                </h3>
                <p>{slide.description}</p>
                <a target="_blank" rel="noopener noreferrer" href={slide.link}>
                  Daha Fazla Bilgi
                </a>
              </div>
              <div className="slider--image-area">
                <div className="slider--image-area-inner">
                  <img src={slide.image} alt={slide.title} loading="lazy" />
                </div>
                <ul className="slider--counter">
                  {slide.stats.map((stat, idx) => (
                    <li key={idx}>
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;
