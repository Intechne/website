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
                                <li className="">
                                    <a href="/tr/hakkimizda/biz-kimiz/">BİZ KİMİZ?</a>
                                </li>
                                <li className="">
                                    <a href="/tr/hakkimizda/vakif-senedimiz/">VAKIF SENEDİMİZ</a>
                                </li>
                                <li className="active">
                                    <a href="/tr/hakkimizda/tarihcemiz/">TARİHÇEMİZ</a>
                                </li>
                                <li className="">
                                    <a href="/tr/hakkimizda/ekibimiz/">EKİBİMİZ</a>
                                </li>
                                <li className="">
                                    <a href="/tr/hakkimizda/basin-kiti/">BASIN ODASI</a>
                                </li>
                                <li className="">
                                    <a href="/tr/hakkimizda/merkezimiz/">MERKEZİMİZ</a>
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
                            <h2 className="text-center fw-bold mb-5">Kuruluş Öykümüz</h2>
                            <img
                                src="https://cdnv2.t3vakfi.org/media/uploaded/sMzBP2K6NZI2PmQYyZ6Zzy5GGY8hGp7O.jpg"
                                alt=""
                                className="img-fluid rounded-5 mb-5"
                            />
                            <div style={{ textAlign: 'center' }}>
                                <strong>
                                    Türkiye Teknoloji Takımı Vakfı olarak yola çıktığımızda gönlümüzde tek bir şey vardı; teknoloji üreterek ve geliştirerek Milli Teknoloji Hamlesi'ni daha da ileri taşıyan güçlü bir Türkiye…
                                </strong>
                            </div>

                            <div style={{ textAlign: 'justify' }}>
                                2016 yılının sonunda sosyal sorumluluk bilinci ve girişim ruhunu harmanlayan bir grup idealist mühendis ve profesyonel tarafından kurulan <strong>Türkiye Teknoloji Takımı Vakfı,</strong> ülkesini yitik sevdası olan yüksek teknolojiyle buluşturmak isteyen herkesi ortak bir paydada bir araya getirme amacıyla yola çıkmıştır. Kısa sürede Türkiye genelindeki binlerce gönüllü, paydaş ve emekçisiyle milyonlarca vatandaşımıza dokunarak büyük bir aile olmayı başarmıştır. Tarihimizden aldığı ilham ve üstün ahlak değerleriyle, bilim ve teknolojinin hizmet etmesi gereken amacı âdeta yeniden yorumlamış, kurulduğu günden bu yana çok sayıda özgün projeye imza atmıştır. <br />
                                Türk tarihindeki <strong>KIZILELMA</strong> ülküsüne benzer bir kavram olan <strong>Milli Teknoloji Hamlesi</strong> vizyonunun temelinde; bir ideal uğrunda birleştiğinde neleri başarabildiğini tüm dünyaya ispatlayan bir milletin kendi ülkesine olan inancı yatmaktadır. <strong>“Yüksek Teknoloji Geliştiren Bir Türkiye”</strong> hedefiyle gece gündüz demeden çalışan ve Türkiye’nin en büyük sivil teknoloji inisiyatifi olan T3 Vakfı, çok sayıda özgün projesiyle bilim ve teknoloji alanında büyük bir toplumsal farkındalık, ekosistem ve paradigma kırılımı ortaya koymuştur. <br />
                                Geleceğin teknoloji yarışlarında söz sahibi olabilmek adına ülkemizin en değerli hazinesi olan gençlerimiz için var gücüyle ve büyük bir özveriyle çalışan Türkiye Teknoloji Takımı Vakfı; özgün ve yenilikçi çalışmalarına takım ruhuyla hareket ederek ve hız kesmeden devam edecektir.
                            </div>

                            <h4 className="text-center fw-bold my-5">Tarihçemiz</h4>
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
                                                <div className="year">2016</div>
                                                <div className="text">
                                                    Türkiye Teknoloji Takımı Vakfı, <strong>12 Aralık 2016</strong> tarihinde kuruldu.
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
                                                            <strong>Teknolojinin Milli Takımları Destek Programı</strong> başlatıldı.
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
