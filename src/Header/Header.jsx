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
                <li><a href="/tr/hakkimizda/vakif-senedimiz/">VAKIF SENEDİMİZ</a></li>
                <li><a href="/tr/hakkimizda/tarihcemiz/">TARİHÇEMİZ</a></li>
                <li><a href="/tr/hakkimizda/ekibimiz/">EKİBİMİZ</a></li>
                <li><a href="/tr/hakkimizda/merkezimiz/">MERKEZİMİZ</a></li>
                <li><a href="/tr/hakkimizda/basin-kiti/">BASIN ODASI</a></li>
                <li><a href="/tr/hakkimizda/kurumsal-kimlik/">KURUMSAL KİMLİK</a></li>
                <li><a href="/tr/hakkimizda/sss/">SIKÇA SORULAN SORULAR</a></li>
                <li><a href="/tr/hakkimizda/yayinlarimiz/">YAYINLARIMIZ</a></li>
                <li><a href="https://www.t3vakfi.org/tr/hakkimizda/mth/">MİLLİ TEKNOLOJİ HAMLESİ</a></li>
              </ul>
            </li>
            <li className="sub-menu">
              <a href="#">MARKALARIMIZ</a>
              <ul className="header--menu-submenu">
                <li><a href="/tr/projelerimiz/teknofest">TEKNOFEST</a></li>
                <li><a href="/tr/projelerimiz/t3-ai">T3 AI</a></li>
                <li><a href="/tr/projelerimiz/deneyap">DENEYAP</a></li>
                <li><a href="/tr/projelerimiz/deneyap-turkiye">DENEYAP TÜRKİYE</a></li>
                <li><a href="/tr/projelerimiz/deneyap-kart">DENEYAP KART</a></li>
                <li><a href="/tr/projelerimiz/bilim-turkiye">BİLİM TÜRKİYE</a></li>
                <li><a href="/tr/projelerimiz/kesif-kampusu">KEŞİF KAMPÜSÜ</a></li>
                <li><a href="/tr/projelerimiz/t3-girisim-merkezi">T3 GİRİŞİM MERKEZİ</a></li>
                <li><a href="/tr/projelerimiz/take-off-girisim-zirvesi">TAKE OFF GİRİŞİM ZİRVESİ</a></li>
                <li><a href="/tr/projelerimiz/t3-akademi">T3 AKADEMİ</a></li>
                <li><a href="/tr/projelerimiz/ozdemir-bayraktar-milli-teknoloji-burs-programi">ÖZDEMİR BAYRAKTAR BURS PROGRAMI</a></li>
                <li><a href="/tr/projelerimiz/teknolojinin-milli-takimlari-destek-programi">TEKNOLOJİNİN MİLLİ TAKIMLARI</a></li>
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