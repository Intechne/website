import React from "react";
import Header from "../Header/Header";
import Footer from "../Header/Footer";
const VakifSenedi = () => {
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
                                Vakıf Senedimiz
                            </li>
                        </ol>
                    </nav>
                </div>
                <div className="about--header-title">
                    <h1>Hakkımızda</h1>
                    <p>
                        Türkiye’nin, daha iyi bir dünya için sözünü ve sesini yükseltebilmesi,
                        ekonomik ve insani açıdan gelişmiş toplumlar arasında yer alması için
                        Milli Teknoloji Hamlesini gerçekleştirmesinin kaçınılmaz olduğuna inanan
                        bir grup genç girişimci ve genç profesyoneliz.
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
                                <li className="active">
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
                               
                            </ul>
                        </aside>
                    </div>
                    <div className="col-12 col-md-8">
                        <div className="about--content">
                            <p>
                                <strong>VAKIF</strong>
                                <br />
                                <strong>Madde 1</strong>: Vakfın adı Türkiye Teknoloji Takımı Vakfı'dır.
                                Vakıf kısaltılmış isim olarak “T3”, “T küp”, veya “Türkiye Teknoloji
                                Takımı” ibarelerini kullanır.
                                <br />
                                İşbu resmi senette sadece vakıf denilecektir.
                            </p>

                            <p>
                                <strong>VAKFIN MERKEZİ</strong>
                                <br />
                                <strong>Madde 2</strong>: Vakfın merkezi İstanbul İli, Bayrampaşa
                                İlçesinde olup, adresi Orta Mah. Şehit Yüzbaşı Ömer Bulu Cad. Canayakın
                                San. Sitesi A Blok No.7 Bayrampaşa-İstanbul'dur. Vakıf yönetim kurulu,
                                Vakıflar Genel Müdürlüğüne bilgi vermek şartıyla Vakıf merkezini yeni
                                adresine taşıyabilir.
                                <br />
                                İlgili mevzuat çerçevesinde vakıf yönetim kurulu kararı ile yurt içinde
                                veya dışında şube ve temsilcilikler açılabilir.
                            </p>

                            <p>
                                <strong>VAKFIN AMACI</strong>
                                <br />
                                <strong>Madde 3</strong>: Türkiye Teknoloji Takımı Vakfı'nın amacı;
                                yetenekli gençlerin ve her yaş grubundan insanların teknoloji geliştirilmesi
                                süreçlerine katılmalarını sağlamak; stratejik önemi, yüksek katma değeri
                                ya da küresel rekabet koşulları gereğince milli ve özgün olarak üretilmesi
                                öncelikli olan ürün, sistem ve bileşenlerin üretilmesine dönük girişim,
                                araştırma-geliştirme, proje ve faaliyetleri yapmak ve desteklemek; yetenekli
                                gençleri tespit etmek ve eğitmek; teknoloji alanında girişimcilik kültürünün
                                gelişmesine ve bütün bu alanlarda yapılacak bilimsel çalışmalara katkıda
                                bulunmaktır.
                            </p>

                            <p>
                                <strong>VAKFIN FAALİYETLERİ</strong>
                                <br />
                                <strong>Madde 4</strong>
                                <br />
                                <strong>a.</strong> Teknoloji geliştirme alanında yetenekli öğrencilerden
                                ve gençlerden oluşan teknoloji takımları kurmak, bu takımları eğitmek,
                                bu takımlara yönelik yarışmalar ve turnuvalar düzenlemek, bu takımların
                                ulusal ve uluslararası yarışmalara katılımlarını sağlamak.
                                <br />
                                <strong>b.</strong> Ülkemizde veya başka ülkelerde eğitim kurumlarında
                                öğrenim gören, araştırma geliştirme yapan, yetenekli çocuklara ve gençlere
                                yurt içinde veya dışında burslar sağlamak.
                                <br />
                                <strong>c.</strong> Her derece ve türde eğitim kurumları kurmak, inşa etmek,
                                yönetmek, işletmek, eğitim materyalleri geliştirilmek veya tedarik etmek,
                                eğitim kurumlarına eğitmen ve öğretmen sağlamak veya eğitim kurumlarına
                                bütün bu alanlarda destek olmak.
                                <br />
                                <strong>d.</strong> Vakfın amacına katkıda bulunacak her türlü faaliyette
                                bulunmak, panel, seminer, fuar, konferans ve söyleşiler, yarışmalar düzenlemek,
                                yayın yapmak.
                            </p>

                            <p>
                                <strong>VAKFIN GAYESİNİ GERÇEKLEŞTİRMEK İÇİN YAPABİLECEĞİ İŞ VE İŞLEMLER</strong>
                                <br />
                                <strong>Madde 5</strong>: Vakıf gayesine ulaşmak için taşınır ve taşınmaz
                                mallara bağış, vasiyet, satın alma ve kiralama suretiyle sahip olmaya ve
                                kullanmaya, vakıflara ilişkin yasa hükümleri uyarınca sahip olduklarını
                                satmaya, devir ve ferağ etmeye, gelirlerini almaya ve harcamaya, vakıf mal
                                varlığına giren bir ya da birden çok taşınmaz mal veya gelirlerini bir ya
                                da bir çok kez yatırımda kullanmaya, vakıf amaç ve hizmet konularına aykırı
                                olmamak koşulu ile yapılacak bağış ve vasiyet, satın alma ve diğer yollarla
                                mal ettiği taşınır ve taşınmaz malları ve paraları yönetim ve tasarrufa,
                                menkul değerleri almaya ve vakfın amacı doğrultusunda bunları değerlendirip
                                satmaya, bilimsel, teknolojik, kalkınma, kültürel ve sosyal yardım amaçlarıyla
                                kurulmuş veya kurulacak fonları kabul etmeye ve yönetmeye...
                            </p>

                            <p>
                                <strong>VAKFIN KURULUŞ MAL VARLIĞI</strong>
                                <br />
                                <strong>Madde 6</strong>: Vakfın kuruluş mal varlığı kurucular tarafından vakfa
                                tahsis edilmiş olan 60.000 TL'dir. Kuruluş mal varlığı, vakfın kurulmasını
                                müteakip, mal varlığına yapılacak ilavelerle arttırılabilir.
                            </p>

                            <p>
                                <strong>VAKFIN ORGANLARI</strong>
                                <br />
                                <strong>Madde 7</strong>: Vakfın organları aşağıda gösterilmiştir:
                                <br />
                                <strong>a.</strong> Mütevelli Heyet
                                <br />
                                <strong>b.</strong> Yönetim Kurulu
                                <br />
                                <strong>c.</strong> Denetim Kurulu
                                <br />
                                <strong>d.</strong> Danışma Kurulu
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};
const Foundation = () => {
    return (
        <div>
            <Header />
            <VakifSenedi />
            <Footer />

        </div>
    );
};
export default Foundation




