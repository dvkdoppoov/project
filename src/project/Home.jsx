import React from 'react';
import { Link } from 'react-router-dom';
import './home.css';

export default function Home() {
  return (
    <div>
      <div className="home-container">
        <h1 className="home-title">Қош келдіңіз!</h1>
        <p className="home-description">
          Бұл жүйе арқылы бронь жасай аласыз және өз броньдарыңызды көре аласыз.
          Кіру үшін логин жасаңыз немесе жаңа бронь жасау үшін жүйеге кіріңіз.
        </p>

        <div className="home-buttons">
          <Link to="/bookinglist" className="btn secondary">
            Менің броньдарым
          </Link>
        </div>
      </div>

      <div className="stadium-section">
        <h2 className="section-title">Стадиондар</h2>
        <div className="stadium-grid">
          
          {/* Алматы Арена */}
          <div className="stadium-card">
            <h3>Алматы Арена</h3>
            <p><strong>Орналасуы:</strong> Алматы қаласы, Рысқұлов көшесі 45</p>
            <p>Ірі спорттық және концерттік алаң.</p>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2922.020793908188!2d76.9117553!3d43.2566839!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38836fe8b118d1e7%3A0xe6c582c62f256b85!2z0JBB0LDQvdC00L7RgNC90LDRjyDQkNC80LDRgNC10YDQvdCw!5e0!3m2!1sru!2skz!4v1691234567890"
              width="100%"
              height="200"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
            <Link to="/booking" className="btn stadium-btn">Бронь жасау</Link>
          </div>

          {/* Астана Арена */}
          <div className="stadium-card">
            <h3>Астана Арена</h3>
            <p><strong>Орналасуы:</strong> Астана қаласы, Қабанбай батыр даңғылы 45</p>
            <p>Елордадағы ең ірі футбол стадионы.</p>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2564.237492005275!2d71.4023452!3d51.1156584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4245852709d1f2df%3A0x775fc92b45d7b5d3!2z0JDQstGC0L7RgtC-0LPQviDQkNCy0YLQvtGC0Ysg0JDQvdC10YfQutCw0Y8!5e0!3m2!1sru!2skz!4v1691234567891"
              width="100%"
              height="200"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
            <Link to="/booking" className="btn stadium-btn">Бронь жасау</Link>
          </div>

        </div>
      </div>
    </div>
  );
}
