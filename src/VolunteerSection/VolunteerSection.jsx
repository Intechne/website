import React from 'react';
import Header from '../Header/Header';
import Footer from '../Header/Footer';
const VolunteerSection = () => {
  return (
    <div className="volunteer_container">
      <div className="container volunteer_content_container">
        <div className="row volunteer-header_container">
          <div className="col-12 col-lg-6 mx-auto">
            <div className="row left_section_header">TÜRKİYE'NİN TEKNOLOJİ TAKIMIYIZ</div>
            <div className="row left_section_description">
              51 binden fazla takım arkadaşımız ve 13.162 bursiyerimiz ile dünya çapında kocaman bir aileyiz.
            </div>
            <div className="row left_section_text">
              Kuruluşumuzdan bu yana Teknoloji Üreten Bir Türkiye Hedefi doğrultusunda ülkemizin müreffeh bir geleceğe
              ulaşabilmesi ve küresel adaletin sağlanabilmesi amacıyla çalışmalarımızı ilk günkü heyecanla sürdürüyoruz. Milli
              Teknoloji Hamlesi’ni bir kültür haline getirmeyi kendimize görev biliyor, yürütmekte olduğumuz proje ve
              çalışmalarla, genç nesillerin gelişimine yönelik katkı sağlamayı hedefliyoruz.
            </div>
            <div className="row">
              <button
                className="color-button mx-auto mx-lg-0"
                onClick={() => window.location.href = 'https://mth.tc/GonulluBasvuruFormu'}
              >
                Gönüllü Ol
              </button>
            </div>
          </div>

          <div className="col-12 col-md-6 right_section_animation">
            <canvas id="scene" width="670" height="575"></canvas>
          </div>
        </div>

        <div className="row volunteer_card_container grid">
          <div className="col-md card_content_container">
            <div className="row card_upper_text">12</div>
            <div className="row card_lower_text">Farklı Proje</div>
          </div>

          <div className="col-md card_content_container">
            <div className="row card_upper_text">51.893</div>
            <div className="row card_lower_text">Gönüllü</div>
          </div>

          <div className="col-md card_content_container">
            <div className="row card_upper_text">4</div>
            <div className="row card_lower_text">Farklı Burs Programı</div>
          </div>

          <div className="col-md card_content_container">
            <div className="row card_upper_text">13.162</div>
            <div className="row card_lower_text">Kişiye Eğitim Bursu</div>
          </div>
        </div>

        <div className="image_divider_container">
          <div className="image_content">
            <a href="https://teknofest.org/tr/">
              <img className="image_content_img" src="https://cdnv2.t3vakfi.org/media/uploaded/Rnr2OCikWMabWf18Uw8iyIpnRxjzHorb.svg" alt="TEKNOFEST" />
            </a>
          </div>

          <div className="image_content">
            <a href="https://t3kys.com/tr/program/t3-aile-apply/">
              <img className="image_content_img" src="https://cdnv2.t3vakfi.org/media/uploaded/xhIdd7KOkHtF9x6R5WhhfxPzCxmLfnrQ.svg" alt="T3 Aile" />
            </a>
          </div>

          <div className="image_content">
            <a href="https://deneyap.org/tr/">
              <img className="image_content_img" src="https://cdnv2.t3vakfi.org/media/uploaded/dIByhx2rDcIPKRZDpuMZMOJ99qqVirtE.svg" alt="DENEYAP" />
            </a>
          </div>

          <div className="image_content">
            <a href="https://www.deneyap.org/tr/">
              <img className="image_content_img" src="https://cdnv2.t3vakfi.org/media/uploaded/aQb2v5hJ5g81HZQFv1bcdI2XsSpiqGNL.svg" alt="DENEYAP" />
            </a>
          </div>

          <div className="image_content">
            <a href="https://deneyapkart.org/">
              <img className="image_content_img" src="https://cdnv2.t3vakfi.org/media/uploaded/NMPnXD4LUeI7vFzOCBuGIRJ6Lp0bEaIb.svg" alt="DENEYAP KART" />
            </a>
          </div>

          <div className="image_content">
            <a href="https://t3bilimturkiye.org/tr/">
              <img className="image_content_img" src="https://cdnv2.t3vakfi.org/media/uploaded/e2PUMZDAx3QzvsBAu6OgyE4GQOvc7D0M.svg" alt="BİLİM TÜRKİYE" />
            </a>
          </div>

          <div className="image_content">
            <a href="https://kesifkampusu.org/tr/">
              <img className="image_content_img" src="https://cdnv2.t3vakfi.org/media/uploaded/vvammJ0hFFVGgvRvR5XO6xUUwiBYoh4F.svg" alt="KEŞİF KAMPÜSÜ" />
            </a>
          </div>

          <div className="image_content">
            <a href="https://t3gm.t3vakfi.org/tr/">
              <img className="image_content_img" src="https://cdnv2.t3vakfi.org/media/uploaded/eA3QZ85XLynBHebkeRrbLGS1SOMdOPq7.svg" alt="T3 GiRİŞİM MERKEZİ" />
            </a>
          </div>

          <div className="image_content">
            <a href="https://takeoffistanbul.com/tr/">
              <img className="image_content_img" src="https://cdnv2.t3vakfi.org/media/uploaded/dPuaxiV10TQoP0ArOmGjvtAYJMBfsCVx.svg" alt="TAKEOFF" />
            </a>
          </div>

          <div className="image_content">
            <a href="https://t3akademi.org/">
              <img className="image_content_img" src="https://cdnv2.t3vakfi.org/media/uploaded/9iZgiC0KPgvx317yXYGzIsX6jBZ2Tf7G.svg" alt="T3 AKADEMİ" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
const VolunteerSections = () => {
    return (
        <div>
            <Header />
            <VolunteerSection />
            <Footer />

        </div>
    );
};
export default VolunteerSections