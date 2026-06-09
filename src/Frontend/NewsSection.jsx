import React, { useState, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

import './Header.css';
import './style.css';
import './custom.css';
import './Subnews.css';
import 'glightbox/dist/css/glightbox.min.css';

const NewsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const swiperRef = useRef(null);

  const newsArticles = [
    {
      title: 'T3 Su Altı Sistemleri Eğitimleri Başvuruları Tekrar Açıldı!',
      date: '18 Kasım 2024 18:12',
      image: 'https://cdnv2.t3vakfi.org/media/uploaded/e8KfMJsgf8GIEs3jq8dz43xggv6DpMbK.jpg',
      link: '/tr/haberler/t3-su-alti-sistemleri-egitimleri-basvurulari-tekrar-acildi',
    },
    {
      title: 'Bilim Türkiye Eğitmen Eğitimi Programı Gerçekleşitirldi',
      date: '26 Kasım 2024 15:29',
      image: 'https://cdnv2.t3vakfi.org/media/uploaded/fmBoc06xVNFb2HWUXWrGJjW2LFXz7uke.jpg',
      link: '/tr/haberler/bilim-turkiye-egitmen-egitimi-programi-gerceklesitirldi',
    },
    {
      title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
      date: '06 Kasım 2024 18:00',
      image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
      link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
    },
    {
      title: 'DENEYAP Teknoloji Atölyeleri Mentör Başvuruları Başladı!',
      date: '02 Kasım 2024 19:11',
      image: 'https://cdnv2.t3vakfi.org/media/uploaded/86OQG9JlZUhikt5bYxP5v4LcQ5YfGWrw.jpg',
      link: '/tr/haberler/deneyap-teknoloji-atolyeleri-mentor-basvurulari-basladi',
    },
    {
      title: 'T3 Su Altı Sistemleri Eğitimleri Başvuruları Başlıyor',
      date: '30 Ekim 2024 16:21',
      image: 'https://cdnv2.t3vakfi.org/media/uploaded/52GQB6D3g6gdmzIkEUcSLn2n93lf6Jtr.jpg',
      link: '/tr/haberler/t3-su-alti-sistemleri-egitimleri-basvurulari-basliyor',
    },
  ];

  const handleNext = () => swiperRef.current?.swiper.slideNext();
  const handlePrev = () => swiperRef.current?.swiper.slidePrev();

  return (
    <section className="news">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="news--title">
              <h2>Haberler</h2>
            </div>
          </div>
          <div className="col-12 col-lg-6">
            <article className="news--article-big">
              <strong className="news--article-big-badge">T3 Manşet Haber</strong>
              <figure>
                <img
                  src={newsArticles[currentIndex]?.image}
                  alt={newsArticles[currentIndex]?.title || 'T3 Haber Görseli'}
                  loading="lazy"
                />
              </figure>
              <div className="news--article-big-date">
                {newsArticles[currentIndex]?.date}
              </div>
              <h5 className="news--article-big-title">
                {newsArticles[currentIndex]?.title}
              </h5>
              <a
                href={newsArticles[currentIndex]?.link}
                className="news--article-big-more"
              >
                <span>Devamını Gör</span>
                <i className="news--article-big-more-icon"></i>
              </a>
            </article>
          </div>
          <div className="col-12 col-lg-6">
            <div className="news--slider">
              <Swiper
                ref={swiperRef}
                spaceBetween={16}
                slidesPerView="auto"
                loop
                onSlideChange={({ realIndex }) => setCurrentIndex(realIndex)}
              >
                {newsArticles.map((article, index) => (
                  <SwiperSlide key={index} style={{ width: '220px' }}>
                    <article className="news--article">
                      <figure>
                        <img
                          src={article.image}
                          alt={article.title || 'Haber Görseli'}
                          loading="lazy"
                        />
                      </figure>
                      <div className="news--article-date">{article.date}</div>
                      <h5 className="news--article-title">{article.title}</h5>
                      <a href={article.link} className="news--article-more">
                        <span>Devamını Gör</span>
                        <i className="news--article-more-icon"></i>
                      </a>
                    </article>
                  </SwiperSlide>
                ))}
              </Swiper>
              <div className="news--pagination">
                <button
                  className="news--pagination-prev"
                  
                  onClick={handlePrev}
                >    &lt;  </button>
                <button
                  className="news--pagination-next"
                  onClick={handleNext}
                >    &gt; </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
