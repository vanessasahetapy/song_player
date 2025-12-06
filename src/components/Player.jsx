import React, { useRef, useState, useEffect } from "react";

export default function Player({ src, title, onNext, onPrev }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const update = () => {
      setProgress(audio.currentTime);
      setDuration(audio.duration || 0);
    };

    audio.addEventListener("timeupdate", update);
    audio.addEventListener("loadedmetadata", update);

    return () => {
      audio.removeEventListener("timeupdate", update);
      audio.removeEventListener("loadedmetadata", update);
    };
  }, []);

  const playPause = () => {
    const audio = audioRef.current;

    if (isPlaying) audio.pause();
    else audio.play();

    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    audio.currentTime = e.target.value;
    setProgress(e.target.value);
  };

  useEffect(() => {
    setIsPlaying(false);
    setProgress(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.load();
    }
  }, [src]);

  return (
  <div style={styles.card}>
    <h3 style={styles.title}>{title}</h3>

    <audio ref={audioRef} src={src}></audio>

    <input
      type="range"
      min="0"
      max={duration}
      value={progress}
      onChange={handleSeek}
      style={styles.slider}
    />

    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "15px",
        marginTop: "18px",
      }}
    >
      <button style={styles.navButton} onClick={onPrev}>⟨</button>

      <button onClick={playPause} style={styles.button}>
        {isPlaying ? "⏸️" : "▶️"}
      </button>

      <button style={styles.navButton} onClick={onNext}>⟩</button>
    </div>
  </div>
);

}

const styles = {
  card: {
    background: "#fffafc",
    padding: "25px",
    borderRadius: "100px",
    width: "360px",
    textAlign: "center",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
    border: "2px solid #ffd6e9",
  },
  title: {
    fontSize: "18px",
    marginBottom: "15px",
    color: "#ff9bc6",
    fontWeight: "600",
  },
  slider: {
    width: "100%",
    marginBottom: "15px",
    accentColor: "#ff9bc6",
    cursor: "pointer",
  },
  button: {
    padding: "10px 25px",
    background: "#ff9bc6",
    border: "none",
    color: "white",
    borderRadius: "12px",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: "bold",
  },
  navButton: {
    padding: "8px 18px",
    background: "#ff9bc6",
    border: "none",
    color: "white",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "14px",
  },
};
