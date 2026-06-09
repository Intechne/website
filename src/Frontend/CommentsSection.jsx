import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react'; 
import { Pagination, Navigation } from 'swiper/modules'; 
import 'swiper/css';
import 'swiper/css/pagination';
import './Header.css';
import './style.css';
import './custom.css';
import './Subnews.css';

const CommentsSection = () => {
  return (
    <div className="t3-orange-wrapper">
      <div className="container">
        <section className="cta-banner">
          <div className="cta-banner--text">
            <h6>T3 Vakfı'nı Tanıyor musunuz?</h6>
            <p>
              T3 Vakfı'nı yakından tanımak ve T3 Vakfı'nın projelerinde yer almak için bizimle iletişime geçin.
            </p>
          </div>
          <div className="cta-banner--buttons">
            <a href="mailto:iletisim@t3vakfi.org" className="mesaj">
              <span>iletisim@t3vakfi.org</span>
            </a>
            <a href="tel:0 212 501 94 34" className="telefon">
              <span>0 212 501 94 34</span>
            </a>
          </div>
          <div className="cta-banner--image">
            <img
              src="https://cdnv2.t3vakfi.org/media/widget/cta-banner.png"
              alt="CTA Banner"
              width="100%"
              height="100%"
            />
          </div>
        </section>
      </div>

      <div className="container">
        <section className="comments">
          <div className="row">
            <div className="col-12 col-md-5">
              <div className="comments--text">
                <h4>T3 Vakfı için Neler Söylediniz?</h4>
                <p>
                  T3 Vakfı hakkındaki düşüncelerinizi, önerilerinizi ve deneyimlerinizi bizimle paylaşın.
                </p>
                <div className="comments--text-buttons">
                  <button onClick={() => alert('Sen de Yaz clicked!')} data-popup="sen-de-yaz">
                    Sen de Yaz
                  </button>
                  <a href="/tr/neler-soylediniz/" className="text-center">
                    Tümünü Gör
                  </a>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6 offset-md-1">
              <div className="comments--slider-wrapper">
                <Swiper
                  modules={[Navigation, Pagination]} // Modüller
                  spaceBetween={10}
                  slidesPerView={1}
                  loop={true}
                  navigation={true} // Navigation aktif
                  pagination={{ clickable: true }} // Pagination aktif
                  autoplay={{
                    delay: 2000, // Her 2 saniyede bir kaydırma
                    disableOnInteraction: false, // Kullanıcı etkileşiminde durmamalı
                  }}
                  breakpoints={{
                    640: {
                      slidesPerView: 2,
                    },
                    768: {
                      slidesPerView: 3,
                    },
                  }}
                >
                  {/* SwiperSlide Örnekleri */}
                  <SwiperSlide>
                    <div className="comments--slider-item redArea">
                      <div className="comments--slider-item-avatar">
                        <img
                          src="https://cdnv2.t3vakfi.org/static/assets/img/user.svg"
                          alt="Avatar"
                          loading="lazy"
                        />
                      </div>
                      <div className="comments--slider-item-text">
                        <p>
                          T3 Vakfı bana birçok katkıda bulundu. Eğitimler ve etkinlikler sayesinde kendimi geliştirdim.
                        </p>
                        <strong>Oğuzhan Altınova</strong>
                      </div>
                    </div>
                  </SwiperSlide>
                  {/* Diğer SwiperSlide öğeleri buraya eklenebilir */}

                  <SwiperSlide>
                    <div className="comments--slider-item redArea">
                      <div className="comments--slider-item-avatar">
                        <img
                          src="https://cdnv2.t3vakfi.org/static/assets/img/user.svg"
                          alt="Avatar"
                          loading="lazy"
                        />
                      </div>
                      <div className="comments--slider-item-text">
                        <p>
                          T3 Vakfı bana birçok katkıda bulundu. Eğitimler ve etkinlikler sayesinde kendimi geliştirdim.
                        </p>
                        <strong>Oğuzhan Altınova</strong>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="comments--slider-item redArea">
                      <div className="comments--slider-item-avatar">
                        <img
                          src="https://cdnv2.t3vakfi.org/static/assets/img/user.svg"
                          alt="Avatar"
                          loading="lazy"
                        />
                      </div>
                      <div className="comments--slider-item-text">
                        <p>
                          T3 Vakfı bana birçok katkıda bulundu. Eğitimler ve etkinlikler sayesinde kendimi geliştirdim.
                        </p>
                        <strong>Oğuzhan Altınova</strong>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="comments--slider-item redArea">
                      <div className="comments--slider-item-avatar">
                        <img
                          src="https://cdnv2.t3vakfi.org/static/assets/img/user.svg"
                          alt="Avatar"
                          loading="lazy"
                        />
                      </div>
                      <div className="comments--slider-item-text">
                        <p>
                          T3 Vakfı bana birçok katkıda bulundu. Eğitimler ve etkinlikler sayesinde kendimi geliştirdim.
                        </p>
                        <strong>Oğuzhan Altınova</strong>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="comments--slider-item redArea">
                      <div className="comments--slider-item-avatar">
                        <img
                          src="https://cdnv2.t3vakfi.org/static/assets/img/user.svg"
                          alt="Avatar"
                          loading="lazy"
                        />
                      </div>
                      <div className="comments--slider-item-text">
                        <p>
                          T3 Vakfı bana birçok katkıda bulundu. Eğitimler ve etkinlikler sayesinde kendimi geliştirdim.
                        </p>
                        <strong>Oğuzhan Altınova</strong>
                      </div>
                    </div>
                  </SwiperSlide>  
                </Swiper>

              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CommentsSection;
