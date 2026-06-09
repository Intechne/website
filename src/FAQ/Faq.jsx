import React, { useState } from "react";
import Header from "../Header/Header";
import Footer from "../Header/Footer";
const FAQ = () => {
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
                                Sıkça Sorulan Sorular
                            </li>
                        </ol>
                    </nav>
                </div>
                <div className="about--header-title">
                    <h1>Sıkça Sorulan Sorular</h1>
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
                                <li className="active">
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
                            <h2 className="text-center fw-bold mb-5">Sıkça Sorulan Sorular</h2>

                            <div className="accordion">
                                <div className="accordion-item">
                                    <h2 className="accordion-header">
                                        <button
                                            className={`accordion-button ${activeIndex === 0 ? "collapsed" : ""}`}
                                            type="button"
                                            onClick={() => toggleAccordion(0)}
                                        >
                                            Türkiye Teknoloji Takımı Vakfı (T3 Vakfı) nedir?
                                        </button>
                                    </h2>
                                    {activeIndex === 0 && (
                                        <div className="accordion-collapse show">
                                            <div className="accordion-body" style={{ textAlign: "justify" }}>
                                                <strong>T3 Vakfı,</strong> "Teknoloji Üreten Bir Türkiye Hedefiyle" çeşitli
                                                faaliyetler gerçekleştiren bir sivil toplum kuruluşudur. Vakfımız, bilim ve
                                                teknolojiyi toplumun her kesimi için ulaşılabilir kılmak, gençlerimizi fırsat
                                                eşitliği gözeterek yetiştirmek ve uzun vadede Milli Teknoloji Hamlesi’ni bir
                                                kültür haline getirmek amacıyla bir grup genç girişimci ve genç profesyonel
                                                tarafından 2016 yılının Aralık ayında kurularak 2017 yılının Ocak ayında
                                                faaliyetlerine başlamıştır.
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="accordion-item">
                                    <h2 className="accordion-header">
                                        <button
                                            className={`accordion-button ${activeIndex === 1 ? "collapsed" : ""}`}
                                            type="button"
                                            onClick={() => toggleAccordion(1)}
                                        >
                                            Türkiye Teknoloji Takımı Vakfı kimler tarafından ve ne zaman kurulmuştur?
                                        </button>
                                    </h2>
                                    {activeIndex === 1 && (
                                        <div className="accordion-collapse show">
                                            <div className="accordion-body" style={{ textAlign: "justify" }}>
                                                Türkiye Teknoloji Takımı Vakfı, Milli Teknoloji Hamlesi'nin Türkiye’nin daha
                                                iyi bir dünya için sesini yükseltebilmesinin ve gerçek anlamda gelişmiş,
                                                tam bağımsız bir toplum olmasının temel unsuru olduğunu düşünen bir grup
                                                genç girişimci ve genç profesyonel tarafından 2016 yılının Aralık ayında
                                                kurularak 2017 yılının Ocak ayında faaliyetlerine başlamıştır.
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="accordion-item">
                                    <h2 className="accordion-header">
                                        <button
                                            className={`accordion-button ${activeIndex === 2 ? "collapsed" : ""}`}
                                            type="button"
                                            onClick={() => toggleAccordion(2)}
                                        >
                                            T3 Vakfı bünyesinde hangi eğitimler veriliyor? Bu eğitimler, hangi yaş
                                            aralıklarına ve nasıl veriliyor?
                                        </button>
                                    </h2>
                                    {activeIndex === 2 && (
                                        <div className="accordion-collapse show">
                                            <div className="accordion-body" style={{ textAlign: "justify" }}>
                                                T3 Vakfı olarak Deneyap Teknoloji Atölyelerinde, Bilim Türkiye, Keşif Kampüsü,
                                                T3 Girişim Merkezi ve T3 Akademi kapsamında bilim merkezlerimizde öğrencilerimize
                                                çeşitli bilim, sanat ve teknoloji eğitimleri veriyoruz.
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="accordion-item">
                                    <h2 className="accordion-header">
                                        <button
                                            className={`accordion-button ${activeIndex === 3 ? "collapsed" : ""}`}
                                            type="button"
                                            onClick={() => toggleAccordion(3)}
                                        >
                                            Milli Teknoloji Hamlesi ifadesini sıklıkla kullanıyorsunuz. Milli Teknoloji
                                            Hamlesi ile neyi kastediyorsunuz?
                                        </button>
                                    </h2>
                                    {activeIndex === 3 && (
                                        <div className="accordion-collapse show">
                                            <div className="accordion-body" style={{ textAlign: "justify" }}>
                                                “Milli Teknoloji Hamlesi”, Türkiye’nin gelişmesi ve her alanda bağımsızlığını
                                                güçlendirmesi ile ilgili hedefleri doğrultusunda milli ve özgün teknolojik ürün
                                                ve sistemler geliştirilmesine yönelik tüm çalışmaları kapsamaktadır.
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="accordion-item">
                                    <h2 className="accordion-header">
                                        <button
                                            className={`accordion-button ${activeIndex === 4 ? "collapsed" : ""}`}
                                            type="button"
                                            onClick={() => toggleAccordion(4)}
                                        >
                                            Çalışmalarınızda ilgileniyorum, nasıl dahil olabilirim?
                                        </button>
                                    </h2>
                                    {activeIndex === 4 && (
                                        <div className="accordion-collapse show">
                                            <div className="accordion-body" style={{ textAlign: "justify" }}>
                                                Vakfımızın bünyesinde her yaş grubuna hitap edecek program ve eğitimlerimiz
                                                mevcut. Sosyal medya hesaplarımızdan ve web sitemizden faaliyetlerimizi takip
                                                ederek ilgili olduğunuz programlara kayıt olabilirsiniz.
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

const Faqs = () => {
    return (
        <div>
            <Header />
            <FAQ />
            <Footer />

        </div>
    );
};
export default Faqs