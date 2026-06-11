import React from 'react';
import Header from '../Header/Header';
import Footer from '../Header/Footer';
const TimelineItem = ({ year, text }) => (
    <div className="timelineContent">
        <div className="contentContainer">
            <div className="contents">
                <div className="year">{year}</div>
                <div className="text">{text}</div>
            </div>
        </div>
    </div>
);

const History = () => {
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
                                Tarihçemiz
                            </li>
                        </ol>
                    </nav>
                </div>
                <div className="about--header-title">
                    <h1>Hakkımızda</h1>
                    <p></p>
                    <p>
                        Biz Intechne'yiz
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
                                <li className="">
                                    <a href="/tr/hakkimizda/biz-kimiz/">BİZ KİMİZ?</a>
                                </li>
                                <li className="active">
                                    <a href="/tr/hakkimizda/hikayemiz/">HİKAYEMİZ</a>
                                </li>
                                <li className="">
                                    <a href="/tr/hakkimizda/ekibimiz/">EKİBİMİZ</a>
                                </li>
                                <li className="">
                                    <a href="/tr/hakkimizda/basin-kiti/">BASIN ODASI</a>
                                </li>
                                <li className="">
                                    <a href="/tr/hakkimizda/kurumsal-kimlik/">KURUMSAL KİMLİK</a>
                                </li>
                                <li className="">
                                    <a href="/tr/hakkimizda/sss/">SIKÇA SORULAN SORULAR</a>
                                </li>
                                <li className="">
                                    <a href="/tr/hakkimizda/yayinlarimiz/">YAYINLARIMIZ</a>
                                </li>
                                
                            </ul>
                        </aside>
                    </div>
                    <div className="col-12 col-md-8">
                        <div className="about--content" id="timelineContentContainer">
                            <div className="mainContainer"></div>
                            <h2 className="text-center fw-bold mb-5">Kuruluş Hikayemiz</h2>
                            <img
                                src="https://cdnv2.t3vakfi.org/media/uploaded/sMzBP2K6NZI2PmQYyZ6Zzy5GGY8hGp7O.jpg"
                                alt=""
                                className="img-fluid rounded-5 mb-5"
                            />
                            <div style={{ textAlign: 'center' }}>
                                <strong>
                                    Intechne olarak yola çıktığımızda gönlümüzde tek bir şey vardı; teknoloji üreterek ve geliştirerek Milli Teknoloji Hamlesi'ni daha da ileri taşıyan güçlü bir Türkiye…
                                </strong>
                            </div>

                            <div style={{ textAlign: 'justify' }}>
                            Intechne olarak yola çıktığımızda vizyonumuz netti: Simülasyonların ötesine geçerek, teorik sınıflara sıkışmış mühendislik potansiyelini sahanın gerçekliğine taşımak ve Milli Teknoloji Hamlesi'nin itici gücü olacak donanımlı, pratik ve yenilmez bir nesil inşa etmek…

Girişimci ruhu ve "Maker" kültürünü harmanlayan bir grup idealist mühendis tarafından kurulan Intechne Teknoloji, ülkesinin yüksek teknoloji vizyonuna inanan gençleri ortak bir arenada buluşturma amacıyla yola çıkmıştır. Kısa sürede kurduğumuz Robocube teknoloji topluluğu ve devasa robotik ligleriyle Türkiye genelinde binlerce gence dokunarak; sadece kod yazan değil, sahada kriz çözen büyük bir aile olmayı başardık. Kendi atölyelerimizden ve sahadan aldığımız ilhamla, geleneksel sistemleri ve ezberleri reddedip, teknolojinin insan potansiyeline hizmet etmesi gereken amacı yapay zeka (AI) ve donanımla adeta yeniden yorumladık.

Milli Teknoloji Hamlesi'nin özünde yatan "kendi potansiyeline inanma" felsefesini bir adım ileriye taşıyoruz. “Yüksek Teknoloji Geliştiren ve İhraç Eden Bir Türkiye” hedefiyle gece gündüz demeden çalışırken; Areno Uç Bilişim (Edge-AI) donanımlarımız ve TechApp algoritmalarımızla büyük bir paradigma kırılımı ortaya koyduk. Kağıt üzerindeki özgeçmişleri (CV) rafa kaldırıp, yeteneği doğrudan sahanın kaosunda, milisaniyelik reflekslerle ve sıfır hatayla ölçen derin teknoloji (Deep-Tech) altyapımız, ülkemizin İK ve mühendislik ekosisteminde yeni bir çağ başlattı.

Geleceğin küresel teknoloji yarışlarında söz sahibi olabilmek adına, ülkemizin en değerli hazinesi olan gençlerimizi "savaş testinden geçmiş" (battle-tested) gerçek mühendisler olarak endüstriyle buluşturmak için var gücümüzle çalışıyoruz. Intechne Teknoloji; otonom sistemler, akıllı donanımlar ve devasa robotik arenalarındaki özgün çalışmalarına, o sarsılmaz takım ruhuyla hız kesmeden devam edecektir.
                            </div>

                            <h4 className="text-center fw-bold my-5">Hikayemiz</h4>
                            <div className="timelineMainContainer">
                                <div className="backLine"></div>
                                <div id="timelineContentArea" className="timelineContentContainer">
                                    <svg className="svgLine">
                                        <line
                                            className="timelineLine"
                                            style={{ stroke: '#CED9E1', strokeWidth: 1 }}
                                            x1="272.5"
                                            y1="73.5"
                                            x2="272.5"
                                            y2="6181.5"
                                        ></line>
                                    </svg>

                                    {/* Timeline Content */}
                                    <div className="timelineContent">
                                        <div className="contentContainer contentEmptyContainer"></div>
                                        <div className="contentLine contentEmptyContentLine"></div>
                                        <div className="dots">
                                            <div className="dotBig">
                                                <div className="dotSmall"></div>
                                            </div>
                                        </div>
                                        <div className="contentLine">
                                            <div className="contentLineBox"></div>
                                        </div>
                                        <div className="contentContainer">
                                            <div className="contents">
                                                <div className="year">2018</div>
                                                <div className="text">
                                                    Intechne Teknoloji, <strong>10 Ekim 2018</strong> tarihinde kuruldu.
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="timelineContent leftSide">
                                        <div className="contentContainer contentEmptyContainer"></div>
                                        <div className="contentLine contentEmptyContentLine"></div>
                                        <div className="dots">
                                            <div className="dotBig">
                                                <div className="dotSmall"></div>
                                            </div>
                                        </div>
                                        <div className="contentLine">
                                            <div className="contentLineBox"></div>
                                        </div>
                                        <div className="contentContainer">
                                            <div className="contents">
                                                <div className="year">2017</div>
                                                <div className="text">
                                                    <ul>
                                                        <li>
                                                            <strong>Türkiye'nin Milli Teknoloji Hamlesine</strong> katkı sağlamayı amaçlayan{' '}
                                                            <strong>Geleceğin Teknoloji Yıldızları Programı</strong> başlatıldı. Bu kapsamda tam bağımsız ve güçlü bir Türkiye için geleceğin mühendislerini, teknoloji girişimcilerini ve teknoloji liderlerini yetiştiren{' '}
                                                            <strong>DENEYAP Teknoloji Atölyeleri</strong> Türkiye Teknoloji Takımı Vakfı bünyesinde hayata geçirildi.
                                                        </li>
                                                        <li>
                                                            Öğrencilere sunduğu girişimcilik eğitim programları ile nitelikli girişimci adayları yetiştirmeyi hedefleyen ve vakfın girişimcilik projelerini yürüten{' '}
                                                            <strong>T3 Girişim Merkezi Projesi</strong> başlatıldı.
                                                        </li>
                                                        <li>
                                                            <strong>Intechne Girişim Kulübü Programı</strong> başlatıldı.
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* More timeline entries can be added here */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};


const OurHistory = () => {
    return (
        <div>
            <Header />
            <History />
            <Footer />

        </div>
    );
};
export default OurHistory
