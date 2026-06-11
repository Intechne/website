import React, { useState, useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react'; // Swiper'ı doğru şekilde import et
// import Swiper styles
import './Header.css';
import './style.css';
import './custom.css';

import 'glightbox/dist/css/glightbox.min.css';


const Header = () => {
  
  
    return (
      <header className="header">
        <a href="/" className="logo header--logo"></a>
  
        <nav className="header--menu">
          <ul>
            <li className="sub-menu">
              <a href="#">HAKKIMIZDA</a>
              <ul className="header--menu-submenu">
                <li><a href="/tr/hakkimizda/biz-kimiz/">BİZ KİMİZ?</a></li>
                <li><a href="/tr/hakkimizda/tarihcemiz/">HİKAYEMİZ</a></li>
                <li><a href="/tr/hakkimizda/ekibimiz/">EKİBİMİZ</a></li>
                <li><a href="/tr/hakkimizda/basin-kiti/">BASIN ODASI</a></li>
                <li><a href="/tr/hakkimizda/kurumsal-kimlik/">KURUMSAL KİMLİK</a></li>
                <li><a href="/tr/hakkimizda/sss/">SIKÇA SORULAN SORULAR</a></li>
                <li><a href="/tr/hakkimizda/yayinlarimiz/">YAYINLARIMIZ</a></li>
              </ul>
            </li>
            <li className="sub-menu">
              <a href="#">MARKALARIMIZ</a>
              <ul className="header--menu-submenu">
                <li><a href="/tr/projelerimiz/teknofest">CEZERİ ROBOT LİGİ</a></li>
                <li><a href="/tr/projelerimiz/t3-ai">ROBONEX ROBOT LİGİ</a></li>
                <li><a href="/tr/projelerimiz/deneyap">TECH&CHILL FEST</a></li>
                <li><a href="/tr/projelerimiz/deneyap-turkiye">HACK THE FUTURE MARATONLARI (HTF)</a></li>
                <li><a href="/tr/projelerimiz/deneyap-kart">DRONE CUP</a></li>
                <li><a href="/tr/projelerimiz/bilim-turkiye">INTECHNE GAMING HUB</a></li>
                <li><a href="/tr/projelerimiz/t3-girisim-merkezi">INTECHNE GİRİŞİM KULÜBÜ</a></li>
                <li><a href="/tr/projelerimiz/t3-akademi">INTECHNE AKADEMİ</a></li>
              </ul>
            </li>
            <li><a href="/tr/haberler/">HABERLER</a></li>
            <li><a href="/tr/iletisim">İLETİŞİM</a></li>
  
            <li className="button"><a href="/tr/gonullu-ol/" className="volunteer-button">GÖNÜLLÜ OL</a></li>
          </ul>
        </nav>
      </header>
    );
  };
  
export default Header