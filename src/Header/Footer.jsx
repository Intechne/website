import React, { useState, useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react'; // Swiper'ı doğru şekilde import et
// import Swiper styles
import './Header.css';
import './style.css';
import './custom.css';

import 'glightbox/dist/css/glightbox.min.css';


const Footer = () => {
    const [email, setEmail] = useState('');
  
    const handleEmailChange = (e) => {
      setEmail(e.target.value);
    };
  
    const handleSubscriptionSubmit = (e) => {
      e.preventDefault();
      // handle subscription logic
      console.log('Subscribed with email:', email);
    };
  
    return (
      <footer className="footer">
        <div className="container">
          <div className="row">
            <div className="col-12 col-md-6 col-lg-4">
              <div className="footer-logo">
                <img
                  src="https://cdnv2.t3vakfi.org/media/site_setting/footer_logo/logo_white.png"
                  alt="Footer Logo"
                />
              </div>
              <div className="footer--text">
                <p></p>
                <div className="footer--input">
  
                </div>
              </div>
            </div>
  
            <div className="col-12 col-md-6 col-lg-3">
              <div className="footer--contact">
                <h6>İletişim</h6>
                <p>
                  <strong>Vakıf Merkezimiz: </strong>Ortamahalle Gazi Yüzbaşı
                  Ömer Bulu Caddesi Canayakın Sitesi A blok No: 9 34040 Bayrampaşa/
                  İstanbul
                  <br />
                  <br />
                  <strong>Anadolu Yakası Vakıf Merkezimiz:</strong> Ünalan Mahallesi
                  Ayazma Caddesi No:3 34700 Üsküdar/İstanbul
                </p>
                <a href="mailto:iletisim@t3vakfi.org">iletisim@t3vakfi.org</a>
              </div>
            </div>
  
            <div className="col-12 col-md-6 col-lg-2">
              <div className="footer--menu">
                <h6>Hızlı Linkler</h6>
                <ul>
                  <li>
                    <a href="/tr/">Anasayfa</a>
                  </li>
                  <li>
                    <a href="/tr/hakkimizda/biz-kimiz/">Hakkımızda</a>
                  </li>
                  <li>
                    <a href="/tr/haberler/">Haberler</a>
                  </li>
                  <li>
                    <a href="/tr/interaktif/">T3 İnteraktif</a>
                  </li>
                </ul>
              </div>
            </div>
  
            <div className="col-12 col-md-6 col-lg-3">
              <div className="footer--instagram">
                <h6>Instagram</h6>
                <div className="footer--instagram-list">
                  <div className="footer--instagram-item">
                    <a
                      href="https://www.instagram.com/p/DCLdhp3IxrW/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src="https://cdnv2.t3vakfi.org/media/uploaded/EwoBA4fMXXODbWAPtSuN9XmrvXJYKbxQ.png"
                        alt="Instagram 1"
                        loading="lazy"
                      />
                    </a>
                  </div>
                  <div className="footer--instagram-item">
                    <a
                      href="https://www.instagram.com/t3vakfi/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src="https://cdnv2.t3vakfi.org/media/uploaded/mFJ530DWgHyl3RroYs7EU5cTE7wZxOiU.png"
                        alt="Instagram 2"
                        loading="lazy"
                      />
                    </a>
                  </div>
                  <div className="footer--instagram-item">
                    <a
                      href="https://www.instagram.com/p/DCJ2AtUR4I5/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src="https://cdnv2.t3vakfi.org/media/uploaded/AlcE6CMHLClSqANZNn7JqJCiQpWkWSOx.png"
                        alt="Instagram 3"
                        loading="lazy"
                      />
                    </a>
                  </div>
                  <div className="footer--instagram-item">
                    <a
                      href="https://www.instagram.com/p/DCEDUWqBJdh/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src="https://cdnv2.t3vakfi.org/media/uploaded/IMTjo1YOV64LWogLrIRilFV1FM9ojipS.png"
                        alt="Instagram 4"
                        loading="lazy"
                      />
                    </a>
                  </div>
                  <div className="footer--instagram-item">
                    <a
                      href="https://www.instagram.com/p/DCCPkWWxnlz/?img_index=1"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src="https://cdnv2.t3vakfi.org/media/uploaded/6OMZCeJcc7yKF34KImsziq1jxM7OkI23.png"
                        alt="Instagram 5"
                        loading="lazy"
                      />
                    </a>
                  </div>
                  <div className="footer--instagram-item">
                    <a
                      href="https://www.instagram.com/p/DB_f8dzi5o2/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src="https://cdnv2.t3vakfi.org/media/uploaded/GfqhqNhvNtIs3wYZL3ONwlFxzS92npeQ.png"
                        alt="Instagram 6"
                        loading="lazy"
                      />
                    </a>
                  </div>
                </div>
                <ul className="footer--social">
                  <li>
                    <a
                      href="https://t.me/TurkiyeTeknolojiTakimi"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src="https://cdnv2.t3vakfi.org/media/uploaded/Zgkq3mIv8TqSt1P7yucZiEfifpTLG8rt.svg"
                        alt="Telegram"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://whatsapp.com/channel/0029VaQ0jNVATRSlbdG1yY35"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src="https://cdnv2.t3vakfi.org/media/uploaded/TaNM1OEIR2iOWXaSwxEO0NKrRHtBorf7.svg"
                        alt="WhatsApp"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.youtube.com/channel/UCvU7axhvcQsvMVfxN5ovQlQ"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src="https://cdnv2.t3vakfi.org/media/uploaded/Ipb0dHZdwXsUjmFNfIORNS9UMUtj6kwL.svg"
                        alt="YouTube"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.linkedin.com/company/t3-vakfi/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src="https://cdnv2.t3vakfi.org/media/uploaded/FTkVUK3U2EA1gkKUB1HbnUL8jVYBB4dB.svg"
                        alt="LinkedIn"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://twitter.com/t3vakfi"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src="https://cdnv2.t3vakfi.org/media/uploaded/fIPzlIlN2Z3j7ear8tZYUDZWgub1OSIT.svg"
                        alt="Twitter"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.instagram.com/t3vakfi"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src="https://cdnv2.t3vakfi.org/media/uploaded/BbIbS3TttDmnuJRZAlRM2PxKE3A8d52U.svg"
                        alt="Instagram"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.tiktok.com/@t3vakfi"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src="https://cdnv2.t3vakfi.org/media/uploaded/4x3pdnRwl6Yp1AQDAHLKEJIttczHuAjg.svg"
                        alt="TikTok"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="footer--bottom">
          <a href="#">© 2024 TÜRKİYE TEKNOLOJİ TAKIMI</a>
          <a href="https://cdn.t3kys.com/media/uploads/2023/07/12/T3_Vakfi_KVKK_Aydinlatma_Metni.pdf">
            T3 VAKFI KVKK
          </a>
        </div>
      </footer>
    );
  };
  


export default Footer