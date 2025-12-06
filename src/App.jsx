import { useState } from "react";
import Player from "./components/Player";
import cover1 from "./assets/cover1.jpeg";
import cover2 from "./assets/cover2.jpeg";

import music1 from "./assets/Magnetic.mp3";
import music2 from "./assets/NotCuteAnymore.mp3";

function App() {
  const songs = [
    { title: "Magnetic ♡", src: music1, cover: cover1 },
    { title: "Not Cute Anymore ♡", src: music2, cover: cover2 },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const currentSong = songs[currentIndex];

  // NEXT SONG
  const nextSong = () => {
    setCurrentIndex((prev) => (prev + 1) % songs.length);
  };

  // PREVIOUS SONG
  const prevSong = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? songs.length - 1 : prev - 1
    );
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1 style={{ marginBottom: "20px" }}>🎀 illit 🎀</h1>

     
      <img
        src={currentSong.cover}
        alt="cover"
        style={{
          width: "400px",
          height: "400px",
          objectFit: "cover",
          borderRadius: "5px",
          border: "4px solid #ffbcd6",
          marginBottom: "20px",
        }}
      />

    

      {/* PLAYER */}
      <Player 
        src={currentSong.src} 
        title={currentSong.title}
        onNext={nextSong}
        onPrev={prevSong} />
    </div>
  );
}

const navButton = {
  padding: "8px 18px",
  fontSize: "15px",
  background: "#ff9bc6",
  border: "none",
  color: "white",
  borderRadius: "12px",
  cursor: "pointer",
  fontWeight: "bold",
};

export default App;
