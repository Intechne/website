import React from 'react';
import Header from '../Header/Header';
import Footer from '../Header/Footer';
// Sidebar component
const Sidebar = () => {
  const sidebarLinks = [
    { label: "BİZ KİMİZ?", url: "/tr/hakkimizda/biz-kimiz/" },
    { label: "VAKIF SENEDİMİZ", url: "/tr/hakkimizda/vakif-senedimiz/" },
    { label: "TARİHÇEMİZ", url: "/tr/hakkimizda/tarihcemiz/" },
    { label: "EKİBİMİZ", url: "/tr/hakkimizda/ekibimiz/" },
    { label: "BASIN ODASI", url: "/tr/hakkimizda/basin-kiti/" },
    { label: "MERKEZİMİZ", url: "/tr/hakkimizda/merkezimiz/" },
    { label: "KURUMSAL KİMLİK", url: "/tr/hakkimizda/kurumsal-kimlik/", active: true },
    { label: "SIKÇA SORULAN SORULAR", url: "/tr/hakkimizda/sss/" },
    { label: "YAYINLARIMIZ", url: "/tr/hakkimizda/yayinlarimiz/" },
  
  ];

  return (
    <aside className="about--sidebar">
      <ul>
        {sidebarLinks.map((link, index) => (
          <li key={index} className={link.active ? 'active' : ''}>
            <a href={link.url}>{link.label}</a>
          </li>
        ))}
      </ul>
    </aside>
  );
};

// Download List Component
const DownloadList = () => {
  const downloads = [
    { title: "T3 Vakfı Logo", imageUrl: "https://cdnv2.t3vakfi.org/media/images/xAFCNkxxqTeAip7zkpqSBOa8D9HkzVPR.png", downloadUrl: "https://cdnv2.t3vakfi.org/media/uploads/T3_Vakf%C4%B1_Logolar.zip" },
    { title: "T3 Vakfı Kurumsal Kimlik", imageUrl: "https://cdnv2.t3vakfi.org/media/images/0fKWgrYBnmTH6PyDamGUfj27HgxBZh21.png", downloadUrl: "https://cdn.turkiyeteknolojitakimi.org/media/upload/userFormUpload/kbaBen1cCC1PRH1StpYA170BjMJcEMgN.pdf" },
    { title: "Milli Teknoloji Hamlesi Logo", imageUrl: "https://cdnv2.t3vakfi.org/media/uploaded/zWWZrX6SgVPBUwgnmUo2Lm1tMbekdp2Q.png", downloadUrl: "https://cdn.turkiyeteknolojitakimi.org/media/upload/userFormUpload/4Ya5gCyoJT6eVedm4Viw9o1Qcw6jwOdi.zip" },
    { title: "TEKNOFEST Logo", imageUrl: "https://cdnv2.t3vakfi.org/media/uploaded/yQHOdBgidbXRLDCdpgNMkLLcyVwgy1ak.png", downloadUrl: "https://cdn.turkiyeteknolojitakimi.org/media/upload/userFormUpload/GHEW44J8Cj9LepsJJJiovGVk0SpjtthX.zip" },
    { title: "TEKNOFEST Kurumsal Kimlik", imageUrl: "https://cdnv2.t3vakfi.org/media/uploaded/FZ4JTplgTqVa8QjUinVdpiXFi9aaMmnr.png", downloadUrl: "https://cdnv2.t3vakfi.org/media/uploads/TEKNOFEST_Kurumsal_Kimlik_K%C4%B1lavuzu.pdf" },
    // Add other items as needed
  ];

  return (
    <ul className="download-list">
      {downloads.map((item, index) => (
        <li key={index}>
          <div className="download-list--item">
            <div className="download-list--item-image">
              <img src={item.imageUrl} alt={item.title} loading="lazy" />
            </div>
            <div className="download-list--item-title">{item.title}</div>
            <a href={item.downloadUrl}>İndir</a>
          </div>
        </li>
      ))}
    </ul>
  );
};

// Main about page component
const Corporates = () => {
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
              <li className="breadcrumb-item active" aria-current="page">
                Kurumsal Kimlik
              </li>
            </ol>
          </nav>
        </div>
        <div className="about--header-title">
          <h1>Hakkımızda</h1>
          <p>Türkiye’nin, daha iyi bir dünya için sözünü ve sesini yükseltebilmesi, ekonomik ve insani açıdan gelişmiş toplumlar arasında yer alması için Milli Teknoloji Hamlesini gerçekleştirmesinin kaçınılmaz olduğuna inanan bir grup genç girişimci ve genç profesyoneliz.</p>
        </div>
      </div>
      <div className="container mb-5">
        <div className="row">
          <div className="col-12 col-md-4">
            <Sidebar />
          </div>
          <div className="col-12 col-md-8">
            <div className="about--content">
              <h2 className="text-center fw-bold mb-5">Kurumsal Kimlik</h2>
              <DownloadList />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};



const Corporate = () => {
    return (
        <div>
            <Header />
            <Corporates />
            <Footer />

        </div>
    );
};
export default Corporate