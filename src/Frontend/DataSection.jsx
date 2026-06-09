import React from 'react';

const DataSection = () => {
    return (
        <section className="datas">
            <div className="container">
                <div className="row align-items-end">
                    <div className="col-12 col-md-6 col-lg-5 col-xl-4">
                        <div className="datas--text">
                            <h6>Sayılarla T3 Vakfı</h6>
                            <p>
                                T3 Vakfı; Bilim Türkiye, Keşif Kampüsü, DENEYAP, DENEYAP, Türkiye, DENEYAP Kart, Özdemir Bayraktar Milli Teknoloji Burs Programı, Teknolojinin Milli Takımları Destek Programı, T3 Girişim Merkezi, Take Off Girişim Zirvesi, T3 Akademi, T3 AI ve TEKNOFEST dahil olmak üzere yürüttüğü 12 projeyle Türkiye'nin 81 ilinde ve dünyanın dört bir yanında, tüm yaş gruplarından milyonlarca kişiye temas etmektedir.
                            </p>
                            <img
                                src="https://cdnv2.t3vakfi.org/media/uploaded/xlt7YdVzq9mjGHYsYOUJzjjQJcfzQaTJ.jpg"
                                alt=""
                                loading="lazy"
                            />
                        </div>
                    </div>
                    <div className="col-12 col-md-6 col-lg-7 col-xl-8">
                        <ul className="datas--list">
                            <li>
                                <span>12</span>
                                <div className="datas--list-text">
                                    <strong>Projeler</strong>
                                    <p>
                                        Milli Teknoloji Hamlesi'ne katkı sağlamak için T3 Vakfı tarafından aktif olarak yürütülen 13 proje vardır.
                                    </p>
                                </div>
                            </li>
                            <li>
                                <span>56.893</span>
                                <div className="datas--list-text">
                                    <strong>Gönüllü &amp; Bursiyerler</strong>
                                    <p>
                                        T3 Vakfı olarak toplam 51.893 gönüllümüz bulunmaktadır. Özdemir Bayraktar Milli Teknoloji Burs Programı kapsamında 2024 yılında toplam 5.000 öğrenciye burs imkanı sağlıyoruz.
                                    </p>
                                </div>
                            </li>
                            <li>
                                <span>164</span>
                                <div className="datas--list-text">
                                    <strong>Eğitim Merkezleri</strong>
                                    <p>
                                        T3 Vakfı'nın yürütücülüğünü yaptığı ve paydaşı olduğu 142 DENEYAP Teknoloji Atölyesi, 19 Bilim Merkezi ve 3 Keşif Kampüsü aktif olarak eğitim vermektedir.
                                    </p>
                                </div>
                            </li>
                            <li>
                                <span>1.650.000+</span>
                                <div className="datas--list-text">
                                    <strong>Yarışmacı Başvurusu</strong>
                                    <p>
                                        T3 Vakfı'nın yürütücülüğünü yaptığı TEKNOFEST Teknoloji Yarışmalarına 2024 yılı kapsamında 1.650.000'dan fazla kişi başvurmuştur.
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DataSection;
