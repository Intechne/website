import React, { useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/swiper-bundle.css'


const ProjectSlider = () => {
  return (
    <section className="projects t3-bg-1">
      <div className="projects--title">
        <h2>Markalarımız</h2>
        <p>Türkiye Teknoloji Takımı Vakfı olarak teknoloji tutkusunu 7'den 70'e herkese aşılamak için çalışıyoruz.</p>
      </div>
      <Swiper
        spaceBetween={10} // Space between slides
        slidesPerView={1} // Show one slide at a time
        navigation={true} // Enable navigation (previous/next buttons)
        pagination={{ clickable: true }} // Enable clickable pagination
        loop={true} // Infinite loop
      >
        <SwiperSlide>
          <div className="projects--slider">
            <div className="projects--slider-image">
              <img src="https://cdnv2.t3vakfi.org/media/project/DSC_0428_____.jpg" alt="" loading="lazy" />
            </div>
            <div className="projects--slider-text">
              <div className="projects--slider-text-company">
                <div className="projects--slider-text-company-logo">
                  <img src="https://cdnv2.t3vakfi.org/media/uploaded/M45QoG0RIKtiunFZocBVs1AdHkHuij9l.png" alt="" loading="lazy" />
                </div>
                <strong>BİLİM TÜRKİYE</strong>
              </div>
              <p>
                Kendi kendine öğrenebilen, iş birliği içerisinde çalışabilen, yaratıcı ve eleştirel düşünme becerileri gelişmiş bir nesil oluşturmak amacıyla eğitim içerikleri geliştirmektir. Bu bağlamda, farklı alanları öğrenciye tanıtmak üzere söyleşiler, seminerleri, konferanslar, bilim şenlikleri gibi çeşitli çalışmalar düzenleyerek bilim ve teknoloji alanında farkındalık oluşturmaktır.
              </p>
              <a href="/tr/project/bilim-turkiye">Detayı Gör</a>
            </div>
          </div>
        </SwiperSlide>
        {/* Add more slides here... */}

        <SwiperSlide>
          <div className="projects--slider">
            <div className="projects--slider-image">
              <img src="https://cdnv2.t3vakfi.org/media/project/DSC_0428_____.jpg" alt="" loading="lazy" />
            </div>
            <div className="projects--slider-text">
              <div className="projects--slider-text-company">
                <div className="projects--slider-text-company-logo">
                  <img src="https://cdnv2.t3vakfi.org/media/uploaded/M45QoG0RIKtiunFZocBVs1AdHkHuij9l.png" alt="" loading="lazy" />
                </div>
                <strong>BİLİM TÜRKİYE</strong>
              </div>
              <p>
                Kendi kendine öğrenebilen, iş birliği içerisinde çalışabilen, yaratıcı ve eleştirel düşünme becerileri gelişmiş bir nesil oluşturmak amacıyla eğitim içerikleri geliştirmektir. Bu bağlamda, farklı alanları öğrenciye tanıtmak üzere söyleşiler, seminerleri, konferanslar, bilim şenlikleri gibi çeşitli çalışmalar düzenleyerek bilim ve teknoloji alanında farkındalık oluşturmaktır.
              </p>
              <a href="/tr/project/bilim-turkiye">Detayı Gör</a>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="projects--slider">
            <div className="projects--slider-image">
              <img src="https://cdnv2.t3vakfi.org/media/project/DSC_0428_____.jpg" alt="" loading="lazy" />
            </div>
            <div className="projects--slider-text">
              <div className="projects--slider-text-company">
                <div className="projects--slider-text-company-logo">
                  <img src="https://cdnv2.t3vakfi.org/media/uploaded/M45QoG0RIKtiunFZocBVs1AdHkHuij9l.png" alt="" loading="lazy" />
                </div>
                <strong>Mert Baba</strong>
              </div>
              <p>
                Mert BabaMert BabaMert BabaMert BabaMert BabaMert BabaMert BabaMert BabaMert BabaMert BabaMert BabaMert BabaMert BabaMert BabaMert BabaMert BabaMert BabaMert BabaMert Baba.
              </p>
              <a href="/tr/project/bilim-turkiye">Detayı Gör</a>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

      <div className="container">
        <div className="row">
          <div className="col-lg-12"></div>
        </div>
      </div>
    </section>
  );
};

export default ProjectSlider;
