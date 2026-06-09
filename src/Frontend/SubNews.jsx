import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

import './Header.css';
import './style.css';
import './custom.css';
import './Subnews.css';
import 'glightbox/dist/css/glightbox.min.css';

const SubNews = () => {
  // State to store the selected category
  const [selectedCategory, setSelectedCategory] = useState(0);
  
  // State to store the articles based on selected category
  const [articles, setArticles] = useState([]);

  // Sample data for different categories (can be fetched from an API or database)
  const allArticles = {
    1: [
      { id: 1, title: "Podcast 1", category: "Podcast", date: "23/10/2024", imageUrl: "https://cdnv2.t3vakfi.org/media/uploaded/OtNPWtMJSOClI2Of2LxIR1hZhU2wqyv8.jpg" },
      { id: 2, title: "Podcast 2", category: "Podcast", date: "24/10/2024", imageUrl: "https://cdnv2.t3vakfi.org/media/uploaded/OtNPWtMJSOClI2Of2LxIR1hZhU2wqyv8.jpg" },
    ],
    2: [
      { id: 3, title: "Teknoloji 1", category: "Teknoloji", date: "25/10/2024", imageUrl: "https://cdnv2.t3vakfi.org/media/uploaded/OtNPWtMJSOClI2Of2LxIR1hZhU2wqyv8.jpg" },
    ],
    3: [
      { id: 4, title: "İnsan 1", category: "İnsan", date: "26/10/2024", imageUrl: "https://cdnv2.t3vakfi.org/media/uploaded/OtNPWtMJSOClI2Of2LxIR1hZhU2wqyv8.jpg" },
    ],
    5: [
      { id: 5, title: "Projeler 1", category: "Projeler", date: "27/10/2024", imageUrl: "https://cdnv2.t3vakfi.org/media/uploaded/OtNPWtMJSOClI2Of2LxIR1hZhU2wqyv8.jpg" },
    ],
    34: [
      { id: 6, title: "TEKNOFEST 1", category: "TEKNOFEST", date: "28/10/2024", imageUrl: "https://cdnv2.t3vakfi.org/media/uploaded/OtNPWtMJSOClI2Of2LxIR1hZhU2wqyv8.jpg" },
    ],
    0: [
      { id: 1, title: "Podcast 1", category: "Podcast", date: "23/10/2024", imageUrl: "https://cdnv2.t3vakfi.org/media/uploaded/OtNPWtMJSOClI2Of2LxIR1hZhU2wqyv8.jpg" },
      { id: 3, title: "Teknoloji 1", category: "Teknoloji", date: "25/10/2024", imageUrl: "https://cdnv2.t3vakfi.org/media/uploaded/OtNPWtMJSOClI2Of2LxIR1hZhU2wqyv8.jpg" },
      { id: 4, title: "İnsan 1", category: "İnsan", date: "26/10/2024", imageUrl: "https://cdnv2.t3vakfi.org/media/uploaded/OtNPWtMJSOClI2Of2LxIR1hZhU2wqyv8.jpg" },
      { id: 5, title: "Projeler 1", category: "Projeler", date: "27/10/2024", imageUrl: "https://cdnv2.t3vakfi.org/media/uploaded/OtNPWtMJSOClI2Of2LxIR1hZhU2wqyv8.jpg" },
      { id: 6, title: "TEKNOFEST 1", category: "TEKNOFEST", date: "28/10/2024", imageUrl: "https://cdnv2.t3vakfi.org/media/uploaded/OtNPWtMJSOClI2Of2LxIR1hZhU2wqyv8.jpg" },
    ],
  };

  // Handle category change
  const updateId = (event, id) => {
    setSelectedCategory(id);
  };

  // Effect to update articles when category changes
  useEffect(() => {
    setArticles(allArticles[selectedCategory]);
  }, [selectedCategory]);

  return (
    <section className="sub-news">
      <div className="container">
        <div className="sub-news--title">
          <h2>T3 İnteraktif</h2>
        </div>
        <div className="sub-news--pagination">
          <ul className="active">
            <li onClick={(e) => updateId(e, 1)}>Podcast</li>
            <li onClick={(e) => updateId(e, 2)}>Teknoloji</li>
            <li onClick={(e) => updateId(e, 3)}>İnsan</li>
            <li onClick={(e) => updateId(e, 5)}>Projeler</li>
            <li onClick={(e) => updateId(e, 34)}>TEKNOFEST</li>
            <li onClick={(e) => updateId(e, 0)}>Tümü</li>
          </ul>
        </div>

        {/* Swiper.js Kaydırma Yapısı */}
        <Swiper
          spaceBetween={10} // Slaytlar arasında boşluk
          slidesPerView={1} // Her sayfada kaç slayt görünecek
          navigation={true} // Sağ ve sol okları aktif hale getirir
          loop={true} // Kaydırma başladığında sona geldiğinde başa döner
          breakpoints={{
            640: {
              slidesPerView: 2, // Ekran genişliği 640px'den büyükse 2 slayt gösterilecek
            },
            768: {
              slidesPerView: 3, // Ekran genişliği 768px'den büyükse 3 slayt gösterilecek
            },
          }}
        >
          {articles.map((article) => (
            <SwiperSlide key={article.id}>
              <article className="sub-news--article" data-type={article.category.toLowerCase()}>
                <a href={`/tr/interaktif/${article.title.replace(/\s+/g, '-').toLowerCase()}`}>
                  <figure>
                    <img src={article.imageUrl} alt="image" loading="lazy" />
                  </figure>
                </a>
                <div className="sub-news--article-details">
                  <div className="sub-news--article-details-top">
                    <span className="sub-news--article-date">{article.date}</span>
                    <span className="sub-news--article-category">{article.category}</span>
                  </div>
                  <h5 className="sub-news--article-title">{article.title}</h5>
                  <div className="sub-news--article-details-bottom">
                    <span className="sub-news--article-details-type">{article.category.toLowerCase()}</span>
                    <div className="sub-news--article-details-time">{article.title}</div>
                    <a href={`/tr/interaktif/${article.title.replace(/\s+/g, '-').toLowerCase()}`} className="sub-news--article-more-icon"></a>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default SubNews;
