// src/components/song/GlobalPlayerUI.jsx
import { useState, useEffect } from "react";
import { usePlayer } from "../../context/PlayerContext";
import { motion, AnimatePresence } from "framer-motion";
import { logPlay } from "../../services/songService";
import { useAuth } from "../../context/AuthContext";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Repeat,
  Repeat1,
  Shuffle,
  X,
  Maximize2,
  ListMusic,
} from "lucide-react";

const GlobalPlayerUI = () => {
  const {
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
    playNext,
    playPrev,
    onClose,
  } = usePlayer();
  const { user } = useAuth(); // Get user
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioUrl =
    song?.audio_url ||
    (song?.audio_path
      ? song.audio_path.includes("api/songs/audio/")
        ? `http://localhost:5000/${song.audio_path}`
        : song.audio_path.includes("api/songs/")
        ? `http://localhost:5000/${song.audio_path.replace(
            "api/songs/",
            "api/songs/audio/"
          )}`
        : song.audio_path.startsWith("audio/")
        ? `http://localhost:5000/api/songs/${song.audio_path}`
        : `http://localhost:5000/api/songs/audio/${song.audio_path}`
      : "");
  useEffect(() => {
    console.log("GlobalPlayer → Song:", song);
    console.log("GlobalPlayer → Audio URL:", audioUrl);
  }, [song, audioUrl]);
  const formatTime = (t) => {
    if (!t) return "0:00";
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };
  useEffect(() => {
    if (!song || !user?.user_id || !audioUrl) return;

    let hasLogged = false;

    const audio = audioRef.current;

    const handlePlay = () => {
      if (hasLogged) return;
      hasLogged = true;

      // Log play after 2 seconds of actual playback
      setTimeout(() => {
        if (audio && !audio.paused && audio.currentTime > 0) {
          logPlay(user.user_id, song.song_id);
          console.log("PLAY LOGGED:", user.user_id, song.song_id);
        }
      }, 2000);
    };

    const handlePause = () => {
      hasLogged = false; // Allow re-log on next play
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handlePause);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handlePause);
    };
  }, [song, audioUrl, user]);
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !audioUrl) return;

    // SAFELY set volume — THIS IS THE FIX
    const safeVolume =
      typeof volume === "number" && !isNaN(volume) ? volume : 0.7;
    audio.volume = isMuted ? 0 : safeVolume;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration || 0);
    const onEnd = () => {
      if (repeatMode === "one") {
        audio.currentTime = 0;
        audio.play();
      } else {
        playNext();
      }
    };

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("ended", onEnd);

    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    }

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("ended", onEnd);
    };
  }, [audioUrl, isPlaying, volume, isMuted, repeatMode, playNext]);

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };
  const togglePlay = () => {
    if (isPlaying) audioRef.current?.pause();
    else audioRef.current?.play();
    setIsPlaying(!isPlaying);
  };

  const seek = (e) => {
    if (!progressRef.current || !duration) return;
    const { left, width } = progressRef.current.getBoundingClientRect();
    const percent = (e.clientX - left) / width;
    audioRef.current.currentTime = percent * duration;
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  if (!song) return null;

  return (
    <>
      <audio ref={audioRef} src={audioUrl} preload="metadata" />

      {/* Your EXACT BEAUTIFUL UI — unchanged */}
      <AnimatePresence>
        {isMinimized && (
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <div
              onClick={() => setIsMinimized(false)}
              className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 p-3 flex items-center gap-3 cursor-pointer hover:scale-105 transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-white font-bold text-lg">
                {song?.title?.[0] ?? "?"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-800 truncate text-sm">
                  {song?.title ?? "Unknown"}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {song?.category ?? ""}
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlay();
                }}
                className="bg-emerald-600 text-white p-2.5 rounded-full hover:bg-emerald-700"
              >
                {isPlaying ? (
                  <Pause size={16} />
                ) : (
                  <Play size={16} className="ml-0.5" />
                )}
              </button>
              <Maximize2 size={16} className="text-gray-600" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Player */}
      <AnimatePresence>
        {!isMinimized && (
          <motion.div
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            exit={{ y: 120 }}
            className="fixed inset-x-0 bottom-0 left-64 z-50 bg-gradient-to-t from-gray-950 via-gray-900 to-gray-900/90 backdrop-blur-2xl border-t border-white/10 shadow-2xl"
          >
            <div className="flex items-center h-24 px-4 sm:px-6 text-white">
              {/* LEFT: Song Info */}
              <div className="flex-1 flex items-center gap-3 min-w-0">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-2xl font-bold text-white shadow-lg">
                  {song?.title?.[0] ?? "?"}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-base sm:text-lg truncate">
                    {song?.title ?? "Unknown"}
                  </p>
                  <p className="text-xs sm:text-sm text-white/70">
                    {song?.category ?? ""}
                  </p>
                </div>
              </div>

              {/* CENTER: Controls + Waveform */}
              <div className="flex-none w-80 sm:w-96 mx-auto flex flex-col items-center gap-0.4">
                {/* Control Icons */}
                <div className="flex items-center gap-3 sm:gap-5">
                  <button
                    onClick={() => setIsShuffled((s) => !s)}
                    className={`${
                      isShuffled ? "text-emerald-400" : "text-white/60"
                    } hover:text-emerald-400 transition`}
                  >
                    <Shuffle size={18} />
                  </button>
                  <button
                    onClick={playPrev}
                    className="hover:text-white transition"
                  >
                    <SkipBack size={22} />
                  </button>
                  <button
                    onClick={togglePlay}
                    className="bg-white text-gray-900 p-3 rounded-full shadow-xl hover:scale-110 active:scale-95 transition"
                  >
                    {isPlaying ? (
                      <Pause size={26} />
                    ) : (
                      <Play size={26} className="ml-0.5" />
                    )}
                  </button>
                  <button
                    onClick={playNext}
                    className="hover:text-white transition"
                  >
                    <SkipForward size={22} />
                  </button>
                  <button
                    onClick={() =>
                      setRepeatMode((m) =>
                        m === "off" ? "all" : m === "all" ? "one" : "off"
                      )
                    }
                    className={`${
                      repeatMode !== "off"
                        ? "text-emerald-400"
                        : "text-white/60"
                    } hover:text-emerald-400 transition`}
                  >
                    {repeatMode === "one" ? (
                      <Repeat1 size={18} />
                    ) : (
                      <Repeat size={18} />
                    )}
                  </button>
                </div>
                {/* Duration + Current Time */}
                <div className="flex justify-between w-full text-xs font-medium text-white/80 ">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
                {/* Waveform + Seek */}
                <div
                  ref={progressRef}
                  onClick={seek}
                  className="relative w-full h-5 bg-white/10 rounded-full overflow-hidden cursor-pointer group"
                >
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-500 to-teal-400"
                    style={{ width: `${progress}%` }}
                  />

                  {/* Smaller, Attractive Wave Bars */}
                  <div className="absolute inset-0 flex items-center justify-center px-2">
                    {Array.from({ length: 28 }).map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-0.5 bg-white/70 rounded-full mx-0.5"
                        animate={{ height: isPlaying ? [2, 16, 2] : 2 }}
                        transition={{
                          duration: 1.2,
                          repeat: Infinity,
                          delay: i * 0.04,
                        }}
                      />
                    ))}
                  </div>

                  <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition" />
                </div>
              </div>

              {/* RIGHT: Actions */}
              <div className="flex-1 flex justify-end items-center gap-3">
                <button
                  onClick={() => setShowQueue((q) => !q)}
                  className="relative hover:text-white transition"
                >
                  <ListMusic size={18} />
                  {showQueue && (
                    <motion.div
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-emerald-400 rounded-full"
                    />
                  )}
                </button>
                <button
                  onClick={toggleMute}
                  className="hover:text-white transition"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX size={18} />
                  ) : (
                    <Volume2 size={18} />
                  )}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    setVolume(v);
                    setIsMuted(v === 0);
                    if (audioRef.current) audioRef.current.volume = v;
                  }}
                  className="w-16 sm:w-20 accent-emerald-500"
                />
                <button
                  onClick={() => setIsMinimized(true)}
                  className="hover:text-white transition"
                >
                  <Maximize2 size={18} />
                </button>
                <button
                  onClick={onClose}
                  className="hover:text-white transition"
                >
                  <X size={22} />
                </button>
              </div>
            </div>

            {/* Queue Panel */}
            <AnimatePresence>
              {showQueue && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="absolute inset-x-0 bottom-full left-64 mb-2 bg-white/10 backdrop-blur-3xl border border-white/20 rounded-t-2xl shadow-2xl overflow-hidden"
                >
                  <div className="p-4 max-h-64 overflow-y-auto">
                    {queue.length === 0 ? (
                      <p className="text-center text-white/60 text-sm">
                        Queue is empty
                      </p>
                    ) : (
                      queue.map((s, i) => (
                        <div
                          key={i}
                          className={`flex items-center gap-3 py-2.5 px-3 rounded-lg transition-all ${
                            i === currentIndex
                              ? "bg-emerald-500/30 text-emerald-200 font-medium"
                              : "text-white/80 hover:bg-white/10"
                          }`}
                        >
                          <span className="w-6 text-xs text-right">
                            {i + 1}
                          </span>
                          <div className="w-8 h-8 rounded bg-white/20 flex items-center justify-center text-xs">
                            {s.title?.[0] ?? "?"}
                          </div>
                          <span className="flex-1 truncate text-sm">
                            {s.title}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .flex-center {
          @apply flex items-center justify-center;
        }
      `}</style>
    </>
  );
};

export default GlobalPlayerUI;
