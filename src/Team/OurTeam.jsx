import React from 'react';
import Header from '../Header/Header';
import Footer from '../Header/Footer';
import './custom.css';

import './style.css';
const TeamPage = () => {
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
                                Ekibimiz
                            </li>
                        </ol>
                    </nav>
                </div>
                <div className="about--header-title">
                    <h1>Hakkımızda</h1>
                    <p></p>
                    <p>
                        Türkiye’nin, daha iyi bir dünya için sözünü ve sesini yükseltebilmesi, ekonomik ve insani açıdan gelişmiş toplumlar arasında yer alması için Milli Teknoloji Hamlesini gerçekleştirmesinin kaçınılmaz olduğuna inanan bir grup genç girişimci ve genç profesyoneliz.
                    </p>
                    <p></p>
                </div>
            </div>
            <div className="container mb-5">
                <div className="row">
                    <div className="col-12 col-md-4 col-xl-3">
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
                                <li className="active">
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
                                <li>
                                    <a href="/tr/hakkimizda/yayinlarimiz/">YAYINLARIMIZ</a>
                                </li>
                                
                            </ul>
                        </aside>
                    </div>
                    <div className="col-12 col-md-8 col-xl-9">
                        <div className="about--content">
                            <h2 className="text-center fw-bold mb-5">Ekibimiz</h2>
                            <ul className="team-list-tab">
                                <li className="active" data-tab="2">
                                    Mütevelli Heyeti
                                </li>
                                <li data-tab="1">Yönetim Kurulu</li>
                            </ul>

                            <ul className="team-list active" data-tab="2">
                                <li className="team-list active team-lead" style={{ marginLeft: 'auto', marginRight: 'auto', width: '100%' }}>
                                    <div className="team-list--item">
                                        <div className="team-list--item-image">
                                            <a href="/tr/hakkimizda/ekibimiz/selcuk-bayraktar/">
                                                <img
                                                    src="https://cdnv2.t3vakfi.org/media/uploaded/yJaKhORHlfgjmhNoVzy8b2oZFSPdp7e9.jpg"
                                                    alt="Selçuk Bayraktar"
                                                    loading="lazy"
                                                />
                                            </a>
                                        </div>
                                        <div className="team-list--item-wrapper">
                                            <div className="team-list--item-name">
                                                <strong>Selçuk Bayraktar</strong>
                                                <span>Mütevelli Heyeti Başkanı</span>
                                                <ul className="team-list--item-social mt-4">
                                                    <li>
                                                        <a href="https://twitter.com/selcuk" target="_blank" rel="noopener noreferrer">
                                                            <img
                                                                src="https://cdnv2.t3vakfi.org/media/uploaded/8qUiH5YxhTFrlGUFpgQgSFP7D2B6Zk3X.svg"
                                                                className="twitter-x"
                                                                alt="Twitter"
                                                            />
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a href="https://www.linkedin.com/in/sel%C3%A7uk-bayraktar-a54bb619" target="_blank" rel="noopener noreferrer">
                                                            <img
                                                                src="https://cdnv2.t3vakfi.org/media/uploaded/wyDIIZuodPQfFHDwm1KwVYh9to2oDqZ0.svg"
                                                                className="twitter-x"
                                                                alt="LinkedIn"
                                                            />
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a href="mailto:selcuk.bayraktar@turkiyeteknolojitakimi.org" target="_blank" rel="noopener noreferrer">
                                                            <img
                                                                src="https://cdnv2.t3vakfi.org/media/uploaded/BL2EFmtxUN6ZAQIni1iU2zuKuv4QEamI.svg"
                                                                className="twitter-x"
                                                                alt="Email"
                                                            />
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a href="https://www.instagram.com/selcuk79/" target="_blank" rel="noopener noreferrer">
                                                            <img
                                                                src="https://cdnv2.t3vakfi.org/media/uploaded/dgRb1jVAeYc5kvEpmov7ULsMf6pW0ZL9.svg"
                                                                className="twitter-x"
                                                                alt="Instagram"
                                                            />
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </li>

                                <li>
                                    <div className="team-list--item">
                                        <div className="team-list--item-image">
                                            <a href="/tr/hakkimizda/ekibimiz/abdullah-demirhan/">
                                                <img
                                                    src="https://cdnv2.t3vakfi.org/media/profile/5new.jpg"
                                                    alt="Abdullah Demirhan"
                                                    loading="lazy"
                                                />
                                            </a>
                                        </div>
                                        <div className="team-list--item-wrapper">
                                            <div className="team-list--item-name">
                                                <strong>Abdullah Demirhan</strong>
                                                <span>Mütevelli Heyeti Üyesi</span>
                                            </div>
                                            <ul className="team-list--item-social">
                                                <li>
                                                    <a href="mailto:abdullah.demirhan@turkiyeteknolojitakimi.org" target="_blank" rel="noopener noreferrer">
                                                        <img
                                                            src="https://cdnv2.t3vakfi.org/media/uploaded/BL2EFmtxUN6ZAQIni1iU2zuKuv4QEamI.svg"
                                                            className="twitter-x"
                                                            alt="Email"
                                                        />
                                                    </a>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

const Team = () => {
    return (
        <div>
            <Header />
            <TeamPage />
            <Footer />

        </div>
    );
};
export default Team