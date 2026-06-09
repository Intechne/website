
import React, { useState, useEffect, useRef } from 'react';
import Header from '../Header/Header';
import Footer from '../Header/Footer';


const AboutPage = () => {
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
                                Biz Kimiz
                            </li>
                        </ol>
                    </nav>
                </div>
                <div className="about--header-title">
                    <h1>Hakkımızda</h1>
                    <p>
                        Biz Teknotürk'üz
Teknolojiyi eğlenceli hale getiriyor, öğrenmeyi bir maceraya dönüştürüyoruz.
                    </p>
                </div>
            </div>
            <div className="container mb-5">
                <div className="row">
                    <div className="col-12 col-md-4">
                        <aside className="about--sidebar">
                            <ul>
                                <li className="active">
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
                                <li>
                                    <a href="/tr/hakkimizda/yayinlarimiz/">YAYINLARIMIZ</a>
                                </li>
                                <li>
                                    <a href="https://www.t3vakfi.org/tr/hakkimizda/mth/">
                                        MİLLİ TEKNOLOJİ HAMLESİ
                                    </a>
                                </li>
                            </ul>
                        </aside>
                    </div>
                    <div className="col-12 col-md-8">
                        <div className="about--content">
                            <h2 className="fw-bold mb-5 text-center">
                                “Teknoloji Geliştiren Bir Türkiye Hedefliyoruz”
                            </h2>

                            <p style={{ textAlign: 'justify' }}>
                                Yürütmekte olduğumuz proje ve çalışmalarla, Türkiye’nin Milli Teknoloji
                                Hamlesini gerçekleştirmesine yönelik katkı sağlamayı hedefliyoruz.
                            </p>

                            <p style={{ textAlign: 'justify' }}>
                                <strong style={{ fontSize: '22px' }}>Misyonumuz</strong>
                            </p>

                            <p style={{ textAlign: 'justify' }}>
                                Türkiye Teknoloji Takımı Vakfı’nın amacı; yetenekli gençlerin ve her yaş
                                grubundan insanların teknoloji geliştirilmesi süreçlerine katılmalarını
                                sağlamak; stratejik önemi, yüksek katma değeri ya da küresel rekabet
                                koşulları gereğince milli ve özgün olarak üretilmesi öncelikli olan ürün,
                                sistem ve bileşenlerin üretilmesine dönük girişim, araştırma-geliştirme,
                                proje ve faaliyetleri yapmak ve desteklemek; yetenekli gençleri tespit
                                etmek ve eğitmek; teknoloji alanında girişimcilik kültürünün gelişmesine
                                ve bütün bu alanlarda yapılacak bilimsel çalışmalara katkıda bulunmaktır.
                                <br />
                                <br />
                                Türkiye Teknoloji Takımı Vakfı, Türkiye’nin daha iyi bir dünya için
                                sözünü ve sesini yükseltebilmesi, ekonomik ve insani açıdan gelişmiş
                                toplumlar arasında yer alması için milli ve yerli teknoloji hamlesini
                                gerçekleştirmesinin kaçınılmaz olduğuna inanan bir grup genç girişimci ve
                                genç profesyonel tarafından kurulmuştur. Vakıf yürütmekte olduğu proje ve
                                çalışmalarıyla, Türkiye’nin milli teknoloji hamlesini gerçekleştirmesine
                                yönelik katkı sağlamayı hedeflemektedir.
                                <br />
                                <br />
                                Dünyada 1970’lerde başlayan, 1990’lı yıllarda özellikle bilişim alanında
                                hız kazanan ve halen devam eden teknoloji devriminde geç kalınması, sanayi
                                devrimi ile benzer şekilde bu süreci yakalamakta geç kalan ülkeler
                                açısından gelecek on yıllar boyunca kapatılması oldukça güç bir uçurum
                                oluşturacaktır.
                                <br />
                                <br />
                                Teknoloji ithalatı; ekonomiden savunmaya, eğitimden toplumsal gelişmişlik
                                düzeyine bir çok alanda toplumlar için bağımlılık yaratmaktadır. Milli
                                teknoloji hamlesi, içinden geçmekte olduğumuz tarihsel dönemde toplumların
                                gerçek anlamda egemen ve bağımsız olmaları için temel bir koşul olarak
                                ortaya çıkmaktadır.
                                <br />
                                <br />
                                Bir toplum ve ülkenin, teknolojik açıdan kendine yeterliliğinin en temel
                                unsurunu yetişmiş insan kapasitesi oluşturmaktadır. Türkiye Teknoloji Takımı
                                bu inançla yola çıkarak, Türkiye’nin bu alanda yetişmiş insan kapasitesini
                                artırmaya yönelik çalışmalar gerçekleştirmektedir.
                                <br />
                                <br />
                                Vakıf bu hedef doğrultusunda iki ana alanda projeler yürütmektedir. Potansiyel
                                sahibi ortaokul, lise ve üniversite gençlerine yönelik teknik eğitimler ve
                                atölye çalışmaları ile proje yarışmaları ve hekatonlara yönelik takımların
                                kurulması ve desteklenmesi vakfın ana faaliyet alanını teşkil etmektedir.
                                Diğer faaliyet alanını ise, Türkiye’ye katma değer sağlayacak teknoloji
                                girişimlerine kuluçka ve hızlandırma merkezlerinde lojistik, teknik ve
                                danışmanlık destekleri, girişim sermayeleri ve melek yatırım ağları yoluyla
                                sermaye destekleri sağlanmasına yönelik çalışmalar oluşturmaktadır.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};



const Whowe = () => {
    return (
        <div>
            <Header />
            <AboutPage />
            <Footer />

        </div>
    );
};
export default Whowe

