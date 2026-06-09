import React from 'react';
import Header from '../Header/Header';
import Footer from '../Header/Footer';
import './custom.css';

import './style.css';
const PressReleaseCard = ({ link, imageSrc, title, date }) => (
    <div className="col-lg-4 press-card">
        <div className="card">
            <img style={{ aspectRatio: '16/9' }} src={imageSrc} className="card-img-top" alt="" loading="lazy" />
            <div className="card-body">
                <a href={link}>
                    <h3>{title}</h3>
                </a>
                <a href={link}>
                    <p className="card-text">{date}</p>
                </a>
            </div>
        </div>
    </div>
);

const PressPage = () => {
    return (
        <main className="main about-page">
            <div className="about--header">
                <div className="container">
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb">
                            <li className="breadcrumb-item home">
                                <a href="/tr/">Anasayfa</a>
                            </li>
                            <li className="breadcrumb-item"><a href="#">Hakkımızda</a></li>
                            <li className="breadcrumb-item active" aria-current="page"></li>
                        </ol>
                    </nav>
                </div>
                <div className="about--header-title">
                    <h1>Hakkımızda</h1>
                    <p></p>
                    <p>
                        Biz Teknotürk'üz
Teknolojiyi eğlenceli hale getiriyor, öğrenmeyi bir maceraya dönüştürüyoruz.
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
                                <li className="active">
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
                                <li>
                                    <a href="/tr/hakkimizda/yayinlarimiz/">YAYINLARIMIZ</a>
                                </li>
                              
                            </ul>
                        </aside>
                    </div>
                    <div className="col-12 col-md-8">
                        <div className="about--content">
                            <div className="accordion">
                                <div className="accordion-item">
                                    <h2 className="accordion-header">
                                        <button className="accordion-button" type="button">
                                            2024 BASIN BÜLTENLERİ
                                        </button>
                                    </h2>
                                    <div className="accordion-collapse collapse show">
                                        <div className="accordion-body">
                                            <div className="row press">
                                                <PressReleaseCard
                                                    link="https://cdnv2.t3vakfi.org/media/uploaded/mQHdn5CTtojy8QdxBv5kNNOdWe1ZTOkK.docx"
                                                    imageSrc="https://cdnv2.t3vakfi.org/media/uploaded/oJPLe60ZUPUvGXeeZFXAWMM1UJFqnE5L.jpg"
                                                    title="Teknoloji Yıldızlarını Yetiştirecek Eğitmenler Erzurum’da Bir Araya Geldi"
                                                    date="26.11.2024"
                                                />
                                                <PressReleaseCard
                                                    link="https://cdnv2.t3vakfi.org/media/uploaded/zMKx1dEnlXnVurAfNq82nIrW1h6g7gxG.docx"
                                                    imageSrc="https://cdnv2.t3vakfi.org/media/uploaded/Pv9X2oKSZE9MK0MvntSHC0Sybujq913c.jpg"
                                                    title="Kırgızistan'ın Geleceğine Işık Tutacak “Bilim Bişkek” Emine Erdoğan’ın Katılımıyla Kapılarını Açtı"
                                                    date="08.11.2024"
                                                />
                                                <PressReleaseCard
                                                    link="https://cdnv2.t3vakfi.org/media/uploaded/teJh0rZBY49qbLveS23yX8MBSf1jiw60.docx"
                                                    imageSrc="https://cdnv2.t3vakfi.org/media/uploaded/leLMvigNsYCbJ6fPWY1qUvFxnLnC4lgq.JPG"
                                                    title="T3 Vakfı Uluslararası Astronomi Kongresinde, Uluslararası Uzay Federasyonuna Üye Oldu"
                                                    date="15.10.2024"
                                                />
                                                <PressReleaseCard
                                                    link="https://cdnv2.t3vakfi.org/media/uploaded/2N6yllx4q6qCdbLAIld4ZGdkOQvJYaiF.docx"
                                                    imageSrc="https://cdnv2.t3vakfi.org/media/uploaded/nyFez1GOy0mPJGZ8NLDkww2gEssSYB9N.jpg"
                                                    title="TEKNOFEST Adana Muhteşem Bir Törenle Sona Erdi"
                                                    date="06.10.2024"
                                                />
                                                <PressReleaseCard
                                                    link="https://cdnv2.t3vakfi.org/media/uploaded/76KbQ5aeabJHVUx9L8TBNDxRBlTuPmBE.docx"
                                                    imageSrc="https://cdnv2.t3vakfi.org/media/uploaded/k1Oy8yXkCP9fB4coHN4NHdPiYtQyfHva.jpg"
                                                    title="TEKNOFEST Adana’nın 4. Gününde Yüzbinlerce Ziyaretçi Teknolojiyle Buluştu!"
                                                    date="05.10.2024"
                                                />
                                            </div>
                                        </div>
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

const PressPages = () => {
    return (
        <div>
            <Header />
            <PressPage />
            <Footer />

        </div>
    );
};
export default PressPages

