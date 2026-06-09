import React, { useState } from 'react';
import Header from '../Header/Header';
import Footer from '../Header/Footer';
const Publications = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <main className="main about-page">
      <div className="about--header">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item home">
                <a href="/tr/">Anasayfa</a>
              </li>
              <li className="breadcrumb-item">
                <a href="#">Hakkımızda</a>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Yayınlarımız
              </li>
            </ol>
          </nav>
        </div>
        <div className="about--header-title">
          <h1>Hakkımızda</h1>
          <p>
            Türkiye’nin, daha iyi bir dünya için sözünü ve sesini yükseltebilmesi, ekonomik
            ve insani açıdan gelişmiş toplumlar arasında yer alması için Milli Teknoloji
            Hamlesini gerçekleştirmesinin kaçınılmaz olduğuna inanan bir grup genç girişimci
            ve genç profesyoneliz.
          </p>
        </div>
      </div>

      <div className="container mb-5">
        <div className="row">
          <div className="col-12 col-md-4">
            <aside className="about--sidebar">
              <ul>
                <li>
                  <a href="/tr/hakkimizda/biz-kimiz/">BİZ KİMİZ?</a>
                </li>
                <li>
                  <a href="/tr/hakkimizda/vakif-senedimiz/">VAKIF SENEDİMİZ</a>
                </li>
                <li>
                  <a href="/tr/hakkimizda/tarihcemiz/">TARİHÇEMİZ</a>
                </li>
                <li>
                  <a href="/tr/hakkimizda/ekibimiz/">EKİBİMİZ</a>
                </li>
                <li>
                  <a href="/tr/hakkimizda/basin-kiti/">BASIN ODASI</a>
                </li>
                <li>
                  <a href="/tr/hakkimizda/merkezimiz/">MERKEZİMİZ</a>
                </li>
                <li>
                  <a href="/tr/hakkimizda/kurumsal-kimlik/">KURUMSAL KİMLİK</a>
                </li>
                <li>
                  <a href="/tr/hakkimizda/sss/">SIKÇA SORULAN SORULAR</a>
                </li>
                <li className="active">
                  <a href="/tr/hakkimizda/yayinlarimiz/">YAYINLARIMIZ</a>
                </li>
               
              </ul>
            </aside>
          </div>

          <div className="col-12 col-md-8">
            <div className="about--content">
              <h2 className="text-center fw-bold mb-5">Yayınlarımız</h2>

              <div className="accordion">
                {/* Accordion Item 1 */}
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className={`accordion-button ${activeIndex === 0 ? '' : 'collapsed'}`}
                      type="button"
                      onClick={() => toggleAccordion(0)}
                    >
                      Vakıf Bülteni
                    </button>
                  </h2>
                  {activeIndex === 0 && (
                    <div className="accordion-collapse show">
                      <div className="accordion-body">
                        <ul className="download-list">
                          <li>
                            <div className="download-list--item" style={{ minHeight: '300px' }}>
                              <div className="download-list--item-image">
                                <img
                                  src="https://cdnv2.t3vakfi.org/media/images/book-1.png"
                                  alt="Vakıf Bülteni"
                                  loading="lazy"
                                />
                              </div>
                              <div className="download-list--item-title">Vakıf Bülteni Sayı 1</div>
                              <a href="https://cdn.turkiyeteknolojitakimi.org/media/upload/userFormUpload/F84ptKN37DemMN5pDrgMTFkDAidDTBXa.pdf">İndir</a>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                {/* Accordion Item 2 */}
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className={`accordion-button ${activeIndex === 1 ? '' : 'collapsed'}`}
                      type="button"
                      onClick={() => toggleAccordion(1)}
                    >
                      Raporlar
                    </button>
                  </h2>
                  {activeIndex === 1 && (
                    <div className="accordion-collapse show">
                      <div className="accordion-body">
                        <ul className="download-list">
                          <li>
                            <div className="download-list--item" style={{ minHeight: '300px' }}>
                              <div className="download-list--item-image">
                                <img
                                  src="https://cdnv2.t3vakfi.org/media/uploaded/rcvma4obma0woLR7r0mB4Gj3kidMA2Ve.png"
                                  alt="Rapor"
                                  loading="lazy"
                                />
                              </div>
                              <div className="download-list--item-title">
                                Türkiye Yüzyılı Maarif Modeli 2024 Değerlendirme Raporu
                              </div>
                              <a href="https://cdn.t3kys.com/media/uploads/2024/08/27/eWPBXAHmRGXRcza7D1EFImxnmL7sjg8v.pdf">İndir</a>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                {/* Accordion Item 3 */}
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className={`accordion-button ${activeIndex === 2 ? '' : 'collapsed'}`}
                      type="button"
                      onClick={() => toggleAccordion(2)}
                    >
                      Bilim Türkiye Çocuk Bülteni
                    </button>
                  </h2>
                  {activeIndex === 2 && (
                    <div className="accordion-collapse show">
                      <div className="accordion-body">
                        <ul className="download-list">
                          <li>
                            <div className="download-list--item" style={{ minHeight: '300px' }}>
                              <div className="download-list--item-image">
                                <img
                                  src="https://cdnv2.t3vakfi.org/media/images/book-1.png"
                                  alt="Bilim Türkiye Çocuk Bülteni"
                                  loading="lazy"
                                />
                              </div>
                              <div className="download-list--item-title">
                                Bilim Türkiye Çocuk Bülteni Sayı 1
                              </div>
                              <a href="https://cdn.turkiyeteknolojitakimi.org/media/upload/userFormUpload/Ixk53oiwWEHHWPxCCydglkltXGWF6EzC.pdf">
                                İndir
                              </a>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                {/* Accordion Item 4 */}
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className={`accordion-button ${activeIndex === 3 ? '' : 'collapsed'}`}
                      type="button"
                      onClick={() => toggleAccordion(3)}
                    >
                      Bilim Takvimleri
                    </button>
                  </h2>
                  {activeIndex === 3 && (
                    <div className="accordion-collapse show">
                      <div className="accordion-body">
                        <ul className="download-list">
                          {/* Add download items here if any */}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
const Publication = () => {
    return (
        <div>
            <Header />
            <Publications />
            <Footer />

        </div>
    );
};
export default Publication