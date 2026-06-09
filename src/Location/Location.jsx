import React from 'react';
import Header from '../Header/Header';
import Footer from '../Header/Footer';
const Location = () => {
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
                                Merkezimiz
                            </li>
                        </ol>
                    </nav>
                </div>
                <div className="about--header-title">
                    <h1>Hakkımızda</h1>
                    <p></p>
                    <p>
                        Türkiye’nin, daha iyi bir dünya için sözünü ve sesini
                        yükseltebilmesi, ekonomik ve insani açıdan gelişmiş toplumlar
                        arasında yer alması için Milli Teknoloji Hamlesini gerçekleştirmesinin
                        kaçınılmaz olduğuna inanan bir grup genç girişimci ve genç
                        profesyoneliz.
                    </p>
                    <p></p>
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
                                <li className="active">
                                    <a href="/tr/hakkimizda/merkezimiz/">MERKEZİMİZ</a>
                                </li>
                                <li>
                                    <a href="/tr/hakkimizda/kurumsal-kimlik/">KURUMSAL KİMLİK</a>
                                </li>
                                <li>
                                    <a href="/tr/hakkimizda/sss/">SIKÇA SORULAN SORULAR</a>
                                </li>
                                <li>
                                    <a href="/tr/hakkimizda/yayinlarimiz/">YAYINLARIMIZ</a>
                                </li>
                             
                            </ul>
                        </aside>
                    </div>
                    <div className="col-12 col-md-8">
                        <div className="about--content">
                            <h2 className="text-center fw-bold mb-5">Merkezimiz</h2>
                            <div>
                                <img
                                    src="https://cdnv2.t3vakfi.org/media/images/about-cover_1.png"
                                    alt=""
                                    loading="lazy"
                                    className="img-fluid rounded-5 mb-5"
                                />
                            </div>
                            <div className="row">
                                <div className="col-12">
                                    <div className="cta-banner--buttons">
                                        <a
                                            href="mailto:iletisim@t3vakfi.org"
                                            target="_blank"
                                            className="mesaj"
                                        >
                                            <i></i>
                                            <span>iletisim@t3vakfi.org</span>
                                        </a>
                                        <a
                                            href="tel:0 212 501 94 34"
                                            target="_blank"
                                            className="telefon"
                                        >
                                            <i></i>
                                            <span>0 212 501 94 34</span>
                                        </a>
                                    </div>
                                </div>
                                <div className="col-12 col-lg-5">
                                    <div className="contact--text">
                                        <h6>İletişim</h6>
                                        <p>
                                            <strong>Vakıf Merkezimiz: </strong>
                                            Ortamahalle Gazi Yüzbaşı Ömer Bulu Caddesi Canayakın Sitesi
                                            A blok No: 9 34040 Bayrampaşa/İstanbul
                                            <br />
                                            <br />
                                            <strong>Anadolu Yakası Vakıf Merkezimiz:</strong>Ünalan
                                            Mahallesi Ayazma Caddesi No:3 34700 Üsküdar/İstanbul
                                        </p>
                                        <a href="mailto:iletisim@t3vakfi.org">
                                            iletisim@t3vakfi.org
                                        </a>
                                    </div>
                                </div>
                                <div className="col-12 col-lg-7">
                                    <div className="ratio ratio-16x9">
                                        <iframe
                                            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d6019.739268211858!2d28.918195!3d41.028108!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x18703ba6c777f307!2zVMO8cmtpeWUgVGVrbm9sb2ppIFRha8SxbcSx!5e0!3m2!1str!2str!4v1664611607242!5m2!1str!2str"
                                            width="600"
                                            height="450"
                                            style={{ border: 0 }}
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
            </div>
        </main>
    );
};
const Locations = () => {
    return (
        <div>
            <Header />
            <Location />
            <Footer />


        </div>
    );
};
export default Locations
