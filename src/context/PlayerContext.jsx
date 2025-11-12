// src/context/PlayerContext.jsx
import { createContext, useContext, useState, useRef } from "react";

const PlayerContext = createContext();

export const usePlayer = () => useContext(PlayerContext);

export const PlayerProvider = ({ children }) => {
  const [song, setSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [queue, setQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showQueue, setShowQueue] = useState(false);
  const [repeatMode, setRepeatMode] = useState("off");
  const [isShuffled, setIsShuffled] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);

  const audioRef = useRef(null);
  const progressRef = useRef(null);

  const playSong = (newSong, newQueue = [], startIndex = 0) => {
    if (!newSong) return;
    setSong(newSong);
    setQueue(newQueue.length > 0 ? newQueue : [newSong]);
    setCurrentIndex(startIndex);
    setIsPlaying(true);
    setIsMinimized(false);
  };

  const playNext = () => {
    if (queue.length === 0) return;
    const nextIdx = isShuffled
      ? Math.floor(Math.random() * queue.length)
      : (currentIndex + 1) % queue.length;
    setCurrentIndex(nextIdx);
    setSong(queue[nextIdx]);
    setIsPlaying(true);
  };

  const playPrev = () => {
    if (queue.length === 0) return;
    const prevIdx = isShuffled
      ? Math.floor(Math.random() * queue.length)
      : currentIndex > 0
      ? currentIndex - 1
      : queue.length - 1;
    setCurrentIndex(prevIdx);
    setSong(queue[prevIdx]);
    setIsPlaying(true);
  };

  const onClose = () => {
    setSong(null);
    setQueue([]);
    setCurrentIndex(0);
    setIsPlaying(false);
    audioRef.current?.pause();
  };

  const value = {
    song,
    queue,
    currentIndex,
    isPlaying,
    setIsPlaying,
    isMinimized,
    setIsMinimized,
    showQueue,
    setShowQueue,
    repeatMode,
    setRepeatMode,
    isShuffled,
    setIsShuffled,
    volume,
    setVolume,
    isMuted,
    setIsMuted,
    audioRef,
    progressRef,
    playSong,
    playNext,
    playPrev,
    onClose,
  };

  return (
    <PlayerContext.Provider value={value}>
      {children}
    </PlayerContext.Provider>
  );
};