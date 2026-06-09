import React from 'react';
import Header from '../Header/Header';
import Footer from '../Header/Footer';
const ContactPage = () => {
  return (
    <main className="main contact-page">
      <div className="contact--title">
        <h1>İletişim</h1>
        <p>İletişim</p>
      </div>
      <div className="contact--form-wrapper">
        <div className="container d-flex">
          <div className="contact--form-image">
            <img
              src="https://cdnv2.t3vakfi.org/media/uploaded/ItlxfjekxSl60ltVK4BSjZMYPX3YAF36.jpg"
              alt="contact form"
            />
          </div>
          <div className="contact--form">
            <i className="contact--form-icon"></i>
            <h2></h2>
            <p>Bizimle İletişime Geçin</p>
            <form className="contact-form" method="post">
              <input
                type="hidden"
                name="csrfmiddlewaretoken"
                value="JwRVwW1EWtoKAgbPYSXRbw4MMu8Wkk9Z4oRHkmBwQsTqewqsefwVBJ28CXrwCOGd"
              />
              <input
                className="contact--form-input"
                type="text"
                id="isim"
                placeholder="İsim Soyisim"
                required
                name="name"
              />
              <input
                className="contact--form-input"
                type="email"
                id="eposta"
                name="mail"
                placeholder="Email"
                required
              />
              <input
                className="contact--form-input"
                type="text"
                id="konu"
                placeholder="Konu"
                name="subject"
                required
              />
              <textarea
                className="contact--form-input"
                id="mesajiniz"
                placeholder="Mesajınız"
                required
                name="message"
              ></textarea>
              <div className="col-lg-12 mt-4">
                <input id="kvkk-checkbox" type="checkbox" required />
                &nbsp;&nbsp;
                <label htmlFor="kvkk-checkbox">
                  <a
                    href="https://cdn.t3kys.com/media/uploads/2023/07/12/T3_Vakfi_KVKK_Aydinlatma_Metni.pdf"
                    style={{ color: 'white', fontSize: '14px' }}
                  >
                    KVKK Aydınlatma Metnini Okudum ve Onaylıyorum.
                  </a>
                </label>
           
              </div>
              <button className="contact--form-button" type="submit">
                Gönder
              </button>
            </form>
          </div>
        </div>
        <div className="contact--form-buttons">
          <a href="tel:0 212 501 94 34">
            <i className="iletisim-icon"></i>
            <strong>0 212 501 94 34</strong>
          </a>

          <a href="mailto:iletisim@t3vakfi.org" style={{ backgroundColor: '#ED721B' }}>
            <i className="randevu-icon"></i>
            <strong>
              <span style={{ fontSize: '16px' }}>Şikayet ve önerileriniz için</span>
            </strong>
            <strong>
              <span style={{ fontSize: '16px' }}>iletisim@t3vakfi.org</span>
            </strong>
          </a>

          <a href="mailto:bursiyer@turkiyeteknolojitakimi.org" style={{ backgroundColor: '#3DADFF' }}>
            <i className="randevu-icon"></i>
            <strong>
              <span style={{ fontSize: '16px' }}>Burs Süreçleri İçin</span>
            </strong>
            <strong>
              <span style={{ fontSize: '14px' }}>bursiyer@turkiyeteknolojitakimi.org</span>
            </strong>
          </a>
        </div>
      </div>
      <div className="container pb-5">
        <div className="row">
          <div className="col-12 col-lg-5">
            <div className="contact--text">
              <h6>
                <a>İletişim</a>
              </h6>
              <p>
                <strong>Vakıf Merkezimiz:</strong> Ortamahalle Gazi Yüzbaşı Ömer Bulu Caddesi Canayakın
                Sitesi A blok No: 9 34040 Bayrampaşa/İstanbul
                <br />
                <br />
                <br />
                <br />
                <strong>Anadolu Yakası Vakıf Merkezimiz:</strong> Ünalan Mahallesi Ayazma Caddesi No:3 34700
                Üsküdar/İstanbul
              </p>
              <p></p>
              <a href="mailto:iletisim@t3vakfi.org">iletisim@t3vakfi.org</a>
            </div>
          </div>
          <div className="col-12 col-lg-7">
            <div className="row h-100">
              <div className="col-lg-6">
                <div className="ratio ratio-16x9 h-100">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d6019.739268211858!2d28.918195!3d41.028108!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x18703ba6c777f307!2zVMO8cmtpeWUgVGVrbm9sb2ppIFRha8SxbcSx!5e0!3m2!1str!2str!4v1664611607242!5m2!1str!2str"
                    width="600"
                    height="450"
                    style={{ border: '0' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="ratio ratio-16x9 h-100">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d532.3217589345596!2d29.062478765982977!3d40.997541630075226!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cac71205aeb483%3A0xb74df873144a5d47!2zVMO8cmtpeWUgVGVrbm9sb2ppIFRha8SxbcSxIFZha2bEsQ!5e0!3m2!1str!2str!4v1699943172123!5m2!1str!2str"
                    width="600"
                    height="450"
                    style={{ border: '0' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
const ContactPages = () => {
    return (
        <div>
            <Header />
            <ContactPage />
            <Footer />

        </div>
    );
};
export default ContactPages