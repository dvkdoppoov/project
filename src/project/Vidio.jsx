import React, { useState } from "react";
import "./vidio.css";

const videos = [
  {
    title: "football",
 
    src: "https://www.youtube.com/embed/hzR3qPMTQzQ?si=9-KDY2P7V_oZedoa",
    type: "youtube"
  },
  {
    title: "Прямая трансляция (YouTube Live)",
    
    src: "https://www.youtube.com/embed/mMc6VnLCnXg?si=gvZBUlH_zDa_v9vI",
    type: "youtube"
  },
  {
    title: "Прямая трансляция (YouTube Live)",
    
    src: "https://youtu.be/6j1Oj5N7kwE?si=Eoh7_3Uk8lx25ulW",
    type: "youtube"
  },
  {
    title: "Прямая трансляция (YouTube Live)",
    
    src: "https://youtu.be/FyjNC8mbs5E?si=oBJY3KuWBFFYvH4V",
    type: "youtube"
  },
  {
    title: "Прямая трансляция (YouTube Live)",
 
    src: "https://youtu.be/M9kkXXy3LGc?si=xZhwMzPuJZCUCR8F",
    type: "youtube"
  },
  {
    title: "Прямая трансляция (YouTube Live)",
  
    src: "https://youtu.be/FsjagfXBBxo?si=6RXuJ6kPptM5Bh6k",
    type: "youtube"
  },
  {
    title: "Прямая трансляция (YouTube Live)",
    
    src: "https://youtu.be/D7NO5bfbV0A?si=OZrcEo2y7Dnec-Ji",
    type: "youtube"
  },
  {
    title: "Прямая трансляция (YouTube Live)",
    
    src: "https://youtu.be/0fSBEpkEKB0?si=mpTGR3X6Se8RDQV4",
    type: "youtube"
  },
  {
    title: "Прямая трансляция (YouTube Live)",
    
    src: "https://youtu.be/VMfNgKSGMk4?si=GRSxUELRpWByJsEE",
    type: "youtube"
  },
  {
    title: "Прямая трансляция (YouTube Live)",
    
    src: "https://youtu.be/FyjNC8mbs5E?si=g1rZg0Sxi1ztwNhg",
    type: "youtube"
  },
  {
    title: "Прямая трансляция (YouTube Live)",
    
    src: "https://youtu.be/3etfSpUU12E?si=7uMqvzQ4Z0GdPVEF",
    type: "youtube"
  },
  {
    title: "Прямая трансляция (YouTube Live)",
   
    src: "https://youtu.be/YnZc3SX8aOM?si=nSOHst1Cz_3WVhnU",
    type: "youtube"
  },
  {
    title: "Прямая трансляция (YouTube Live)",
    
    src: "https://youtu.be/awQQGuVaxLs?si=b3xHU9EnhDJnqdiJ",
    type: "youtube"
  },

  {
    title: "Прямая трансляция (YouTube Live)",
   
    src: "https://youtu.be/AvAjEGPx5SY?si=KQwB2he1GRL_2o9m",
    type: "youtube"
  },
  {
    title: "Прямая трансляция (YouTube Live)",
    
    src: "https://youtu.be/dRU7D6zVYH0?si=6N3qaaGiWUYVUb0x",
    type: "youtube"
  },

];

const Vidio = () => {
  const [selectedVideo, setSelectedVideo] = useState(videos[0]);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredVideos = videos.filter((video) =>
    video.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="vidio-container">
      <header className="vidio-header">
        <h1>Vidio</h1>
        <p>Смотри любимые видео онлайн</p>
        <input
          type="text"
          placeholder="Поиск видео..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="vidio-search"
        />
      </header>

      <main className="vidio-main">
        <div className="vidio-player">
          {selectedVideo.type === "youtube" ? (
            <iframe
              className="vidio-iframe"
              src={selectedVideo.src}
              title={selectedVideo.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          ) : (
            <video controls className="vidio-html5">
              <source src={selectedVideo.src} type="video/mp4" />
              Ваш браузер не поддерживает видео.
            </video>
          )}
        </div>

        <section className="vidio-selected-info">
          <h2>{selectedVideo.title}</h2>
          <p>{selectedVideo.description}</p>
        </section>

        <section className="vidio-list">
          <h3>Другие видео:</h3>
          <div className="vidio-grid">
            {filteredVideos.map((video, index) => (
              <div
                key={index}
                className="vidio-card"
                onClick={() => setSelectedVideo(video)}
              >
                <h4>{video.title}</h4>
                <p>{video.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Vidio;
