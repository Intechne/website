import React, { useEffect, useState } from 'react';
import Header from '../Header/Header';
import Footer from '../Header/Footer';
import './projects.css'
const Statistics = () => {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);

  useEffect(() => {
    const interval1 = setInterval(() => {
      setCount1((prevCount) => (prevCount < 49 ? prevCount + 1 : 49));
    }, 40);

    const interval2 = setInterval(() => {
      setCount2((prevCount) => (prevCount < 6 ? prevCount + 1 : 6));
    }, 100);

    const interval3 = setInterval(() => {
      setCount3((prevCount) => (prevCount < 126 ? prevCount + 1 : 126));
    }, 30);

    return () => {
      clearInterval(interval1);
      clearInterval(interval2);
      clearInterval(interval3);
    };
  }, []);

  return (
    <div className="statistic mb-3">
      <div className="container" style={{ backgroundColor: 'transparent !important' }}>
        <div className="row d-flex justify-content-center">
          <div className="col-lg-4 stats d-flex flex-column align-items-center justify-content-center">
            <p>Yarışma</p>
            <div className="counting">{count1}</div>
          </div>
          <div className="col-lg-4 stats d-flex flex-column align-items-center justify-content-center">
            <p>Yıl</p>
            <div className="counting">{count2}</div>
          </div>
          <div className="col-lg-4 stats d-flex flex-column align-items-center justify-content-center">
            <p>Paydaş Kurum</p>
            <div className="counting">{count3}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProjectsPage = () => {
  return (
    <main className="main projects-page" style={{ background: 'transparent !important' }}>
      <div className="subPageImgContent">
        <div className="subPageImg">
          <div className="container h-100 position-relative" style={{ background: 'transparent !important' }}>
            <div className="pagiHead">
              <div className="breadcrumb">
                <a href="/">Anasayfa</a>
                <span className="slash">/</span>
                <a href="https://www.teknofest.org/tr/">Markalarımız</a>
                <span className="slash">/</span> <a>CEZERİ ROBOT LİGİ</a>
              </div>
              <h3></h3>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-12 col-md-3 col-lg-2">
            <div className="leftSideNew">
              <h3>Markalarımız</h3>
              <a href="/tr/projelerimiz/cezeri-robot-ligi"><p>CEZERİ ROBOT LİGİ</p></a>
              <a href="/tr/projelerimiz/t3-ai"><p>T3 AI</p></a>
              <a href="/tr/projelerimiz/deneyap-turkiye"><p>DENEYAP TÜRKİYE</p></a>
              <a href="/tr/projelerimiz/deneyap"><p>DENEYAP</p></a>
              <a href="/tr/projelerimiz/deneyap-kart"><p>DENEYAP KART</p></a>
              <a href="/tr/projelerimiz/bilim-turkiye"><p>BİLİM TÜRKİYE</p></a>
              <a href="/tr/projelerimiz/kesif-kampusu"><p>KEŞİF KAMPÜSÜ</p></a>
              <a href="/tr/projelerimiz/t3-girisim-merkezi"><p>T3 GiRİŞİM MERKEZİ</p></a>
              <a href="/tr/projelerimiz/t3-akademi"><p>T3 AKADEMİ</p></a>
              <a href="/tr/projelerimiz/ozdemir-bayraktar-milli-teknoloji-burs-programi"><p>ÖZDEMİR BAYRAKTAR MİLLİ TEKNOLOJİ BURS PROGRAMI</p></a>
              <a href="/tr/projelerimiz/teknolojinin-milli-takimlari-destek-programi"><p>TEKNOLOJİNİN MİLLİ TAKIMLARI DESTEK PROGRAMI</p></a>
            </div>
          </div>

          <div className="col-12 col-md-9 col-lg-10">
            <div className="row">
              <div className="col-md-12">
                <div className="news-page--title">
                  <img className="img-fluid mb-1" style={{ marginTop: '15px', objectFit: 'cover', width: '100%', height: '262px', borderRadius: '10px' }} src="https://cdnv2.t3vakfi.org/media/uploaded/n7OsqJyyP7N9dnWDmKKgewnuMKV7jfAe.jpg" alt="" loading="lazy" />
                </div>

                <Statistics />

                <div className="contentNew mt-3">
                  <h2 className="fw-bold mb-5 text-center">HAVACILIK, UZAY VE TEKNOLOJİ FESTİVALİ TEKNOFEST</h2>
                  <div style={{ textAlign: 'justify' }}>
                    <strong>TEKNOFEST, Türkiye’de milli teknolojinin geliştirilmesi konusunda kritik rol oynayan birçok kuruluşun paydaşlığıyla düzenlenen Türkiye'nin ilk ve tek havacılık, uzay ve teknoloji festivalidir.</strong>
                  </div>
                  <p style={{ textAlign: 'justify' }}>
                    <strong>İlki 2018'de gerçekleştirilen TEKNOFEST Havacılık, Uzay ve Teknoloji Festivali;</strong> teknoloji yarışmaları, hava gösterileri, konserler, çeşitli konularda gerçekleştirilen söyleşi ve etkinlikler gibi birçok faaliyete ev sahipliği yaparak toplumda teknolojiye olan ilgiyi artırmayı ve Türkiye’nin teknoloji üreten ve geliştiren bir topluma dönüşmesi konusunda farkındalık oluşturmayı hedeflemektedir.
                  </p>

                  <h2 className="fw-bold mb-5 text-center">Yedinci yıl, onuncu festival...</h2>
                  <p style={{ textAlign: 'justify' }}>
                    <strong>2018</strong> yılında İstanbul Havalimanı'nda gerçekleşen festivalde 14 farklı kategoride düzenlenen teknoloji yarışmalarına toplamda <strong>4.333 takım, 20.000 genç</strong> başvuru yapmışken İstanbul Atatürk Havalimanı'nda düzenlenen TEKNOFEST <strong>2019'da</strong> 19 farklı kategoride gerçekleştirilen teknoloji yarışmalarına 81 il ve 122 ülkeden <strong>17.373 takım ve 50.000 yarışmacı</strong> başvurmuştur.
                  </p>

                  <h2 className="fw-bold mb-5 text-center">TEKNOFEST 2024 ADANA'DA!</h2>
                  <p style={{ textAlign: 'justify' }}>
                    <strong>TEKNOFEST Coşkusu Akdeniz'deydi!</strong><br /><br />
                    Millî Teknoloji Hamlesi ruhunu Akdeniz'e taşıyan TEKNOFEST 2024, 2-6 Ekim 2024 tarihlerinde Adana Şakirpaşa Havalimanı'nda gerçekleşti. Teknoloji tutkunlarına ev sahipliği yapan bu prestijli organizasyon, 1 milyon 100 bin ziyaretçiyi ağırladı.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

const Projects = () => {
  return (
    <div>
      <Header />
      <ProjectsPage />
      <Footer />
    </div>
  );
};

export default Projects;
