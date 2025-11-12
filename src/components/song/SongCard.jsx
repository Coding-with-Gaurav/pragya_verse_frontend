// src/components/song/SongCard.jsx
import React, { useState } from "react";
import { Play, Heart } from "lucide-react";
import SongLyricsModal from "./SongLyricsModal";
import awgp1 from "../../assets/awgp1.jpeg";
import awgp2 from "../../assets/awgp2.jpeg";
import awgp3 from "../../assets/awgp3.jpeg";
import awgp4 from "../../assets/awgp4.jpeg";
import awgp5 from "../../assets/awgp5.jpeg";
import awgp6 from "../../assets/awgp6.jpeg";
import awgp7 from "../../assets/awgp7.jpeg";
import awgp8 from "../../assets/awgp8.jpeg";
import awgp9 from "../../assets/awgp9.jpeg";
import awgp10 from "../../assets/awgp10.jpeg";
import awgp from "../../assets/awgp.jpeg";

const images = [
  awgp1,
  awgp2,
  awgp3,
  awgp4,
  awgp5,
  awgp6,
  awgp7,
  awgp8,
  awgp9,
  awgp10,
  awgp,
];

const SongCard = ({ song, onPlay, onLike, onUnlike, isLiked }) => {
  const imageIndex = song.song_id ? song.song_id % images.length : 0;
  const coverImage = images[imageIndex];
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const songId = song.song_id || song._id;

  const handleLike = (e) => {
    e.stopPropagation();
    if (isLiked) {
      onUnlike?.(songId);
    } else {
      onLike?.(songId);
    }
  };

  return (
    <>
      <div className="group relative bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-200 hover:-translate-y-1">
        {/* Image */}
        <div className="relative">
          <img
            src={coverImage}
            alt={song.title}
            className="w-full h-32 object-contain bg-gray-50"
            loading="lazy"
          />
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPlay(song);
              // REFRESH RECOMMENDATIONS AFTER 1.5 SEC
              setTimeout(() => {
                if (window.refreshRecommendations) {
                  window.refreshRecommendations();
                }
              }, 1500);
            }}
            className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-all duration-200"
          >
            <Play
              className="w-8 h-8 text-white drop-shadow-md"
              fill="currentColor"
            />
          </button>
        </div>

        {/* Content */}
        <div className="p-3">
          <div className="flex justify-between items-start mb-1.5">
            <h3 className="text-sm font-semibold text-gray-900 leading-tight line-clamp-1 pr-2">
              {song.title}
            </h3>

            {/* ✅ Updated Like Button - Always Visible */}
            <button
              onClick={handleLike}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="p-1 transition-all duration-200"
              title={
                isLiked
                  ? isHovered
                    ? "Liked"
                    : "Unlike"
                  : isHovered
                  ? "Like"
                  : ""
              }
            >
              <Heart
                size={18}
                className={`
    ${
      isLiked
        ? "text-red-800 fill-red-600 scale-110"
        : "text-gray-400 hover:text-red-500"
    }
    transition-transform duration-200
  `}
              />
            </button>
          </div>

          <p className="text-xs text-gray-500 leading-tight line-clamp-1 mb-2">
            {song.category}
          </p>

          {/* ✅ View Lyrics Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsModalOpen(true);
            }}
            className="w-full bg-indigo-50 text-indigo-600 text-xs font-medium py-1.5 rounded-md hover:bg-indigo-100 transition"
          >
            View Full Lyrics
          </button>
        </div>
      </div>

      {/* Modal Component */}
      <SongLyricsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        song={song}
      />
    </>
  );
};

export default SongCard;
