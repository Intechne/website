import React from 'react';
import Header from '../Header/Header';
import Footer from '../Header/Footer';
import './NewsPage.css'
import 'swiper/swiper-bundle.css';


function NewsPage() {
  return (
    <div className="container">
      {/* Sub Page Image Section */}
      <div className="subPageImg">
        <div className="container h-100 position-relative" >
          <div className="pagiHead">
            <div className="breadcrumb">
              <a href="/">Anasayfa</a>
              <span className="slash">/</span> <a>Haberler</a>
            </div>
            <h3>Haberler</h3>
          </div>
          <div className="socialContainer">
            <div className="socialItem">
              {/* Sosyal medya ikonlarını buraya ekleyebilirsiniz */}
            </div>
          </div>
        </div>
      </div>

      {/* Category Selection */}
      <div className="row">
        <div className="col-md-12 d-flex justify-content-end">
          <div className="categoryNew">
            <div className="catSearch inputArea d-block d-lg-none">
              <select name="category" onChange={(e) => (window.location.href = e.target.value)}>
                <option value="/tr/haberler/">Tüm Kategoriler</option>
                <option value="/tr/haberler/category/6/">TEKNOFEST</option>
                <option value="/tr/haberler/category/5/">Duyurular</option>
                <option value="/tr/haberler/category/2/">Etkinlikler</option>
                <option value="/tr/haberler/category/1/">Bizden Haberler</option>
              </select>
            </div>
          </div>
        </div>

        {/* Featured News Card */}
        <div className="col-md-12 mt-2">
          <div
            className="mainCard"
            style={{
              background: 'linear-gradient(0deg, rgba(0,98,179,1) 5%, rgba(255,255,255,0.1) 63%), url(https://cdnv2.t3vakfi.org/media/uploaded/bTdfPmm7rIarfxBuq3MPDzaUoz0YvFzO.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          >
            <div style={{ width: '100%', height: '100%', borderRadius: '20px', padding: '15px' }} className="headlineContent">
              <div className="d-flex">
                <div className="catNew" style={{ marginRight: '5px' }}>
                  <p>Duyurular</p>
                </div>
                <div className="catNew" style={{ marginRight: '5px' }}>
                  <p>Etkinlikler</p>
                </div>
                <div className="catNew" style={{ marginRight: '5px' }}>
                  <p>Bizden Haberler</p>
                </div>
              </div>

              <div className="blackCardNew">
                <a href="/tr/haberler/t3-su-alti-sistemleri-egitimleri-basvurulari-uzatildi">
                  <p>T3 Su Altı Sistemleri Eğitimleri Başvuruları Uzatıldı!</p>
                </a>
                <a href="/tr/haberler/t3-su-alti-sistemleri-egitimleri-basvurulari-uzatildi">
                  <i className="fa-regular fa-circle-right"></i>
                </a>
              </div>

              <div className="mainCardDate my-3 d-flex">
                <i className="fa-regular fa-clock"></i>
                <p>27.11.2024</p>
              </div>
            </div>
          </div>
        </div>

        {/* News Cards */}
        {[{
          date: '22.11.2024',
          title: 'Bilim Türkiye Eğitmen Eğitimi Programı Gerçekleşitirildi',
          image: 'https://cdnv2.t3vakfi.org/media/uploaded/fmBoc06xVNFb2HWUXWrGJjW2LFXz7uke.jpg',
          link: '/tr/haberler/bilim-turkiye-egitmen-egitimi-programi-gerceklesitirildi',
        },
        {
          date: '06.11.2024',
          title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
          image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
          link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
        },
        {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },

          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },
          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },

          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },
          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },

          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },
          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },
          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },
          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },

          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },
          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },
          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },
          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },
          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },

          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },
          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },
          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },
          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },
          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },

          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },
          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },
          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },
          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },
          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },

          {
            date: '06.11.2024',
            title: 'Kırgızistan\'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı',
            image: 'https://cdnv2.t3vakfi.org/media/uploaded/2bJWRqzaK2uYKqPspcqsxcv1kZdx5MDC.jpg',
            link: '/tr/haberler/kirgizistanin-gelecegine-isik-tutacak-bilim-biskek-emine-erdoganin-katilimiyla-kapilarini-acti',
          },
        ].map((news, index) => (
          <div key={index} className="col-12 col-md-4 mb-4">
            <article className="news--article">
              <figure>
                <img src={news.image} alt="" loading="lazy" />
              </figure>
              <div className="news--article-date">{news.date}</div>
              <h5 className="news--article-title">{news.title}</h5>
              <a href={news.link} className="news--article-more">
                <span>Devamını Gör</span>
              </a>
            </article>
          </div>
        ))}
      </div>
    </div>
  );
}

const NewsH = () => (
  <div>
    <Header />
    <NewsPage />
    <Footer />
  </div>
);

export default NewsH;
