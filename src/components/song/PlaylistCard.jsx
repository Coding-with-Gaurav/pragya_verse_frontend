// src/components/song/PlaylistCard.jsx
import React, { useState } from "react";
import { Heart, Music } from "lucide-react";

// Image pool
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

const images = [awgp1, awgp2, awgp3, awgp4, awgp5, awgp6, awgp7, awgp8, awgp9, awgp10, awgp];

const PlaylistCard = ({
  playlist,
  onClick,
  onLike,
  onUnlike,
  isLiked = false,
}) => {
  const [isHeartHovered, setIsHeartHovered] = useState(false);
  const songCount = playlist.songs?.length || 0;
  const playlistId = playlist._id || playlist.id;

  const imageIndex = playlistId
    ? playlistId.toString().split("").reduce((a, b) => a + b.charCodeAt(0), 0) % images.length
    : 0;
  const coverImage = images[imageIndex];

  const handleLike = (e) => {
    e.stopPropagation();
    if (isLiked) onUnlike?.(playlistId);
    else onLike?.(playlistId);
  };

  return (
    <div
      onClick={onClick}
      className="group relative w-32 sm:w-36 md:w-38 lg:w-40 cursor-pointer select-none"
    >
      {/* Extreme compact card - ZERO wasted space */}
      <div className="relative overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5 transition-all duration-200 hover:shadow-md hover:ring-black/20 hover:-translate-y-0.5">
        
        {/* Image */}
        <div className="aspect-square">
          <img
            src={coverImage}
            alt={playlist.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Text - ultra tight */}
        <div className="px-2 pb-1.5 pt-1.5">
          <h3 className="font-bold text-gray-900 text-xs leading-4 line-clamp-2">
            {playlist.name}
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            {songCount} {songCount === 1 ? "song" : "songs"}
          </p>
        </div>

        {/* Like button - tiny & hidden until hover */}
        {(onLike || onUnlike) && (
          <button
            onClick={handleLike}
            onMouseEnter={() => setIsHeartHovered(true)}
            onMouseLeave={() => setIsHeartHovered(false)}
            className="absolute top-1 right-1 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm shadow-sm opacity-0 ring-1 ring-black/10 transition-all duration-200 group-hover:opacity-100 hover:scale-110 hover:bg-red-50"
          >
            <Heart
              size={14}
              className={`transition-all duration-200 ${
                isLiked ? "fill-red-600 text-red-600" : "text-gray-600 group-hover:text-red-600"
              }`}
            />
          </button>
        )}

        {/* Micro bottom bar */}
        <div className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-gradient-to-r from-emerald-500 to-cyan-500 transition-transform duration-300 group-hover:scale-x-100" />
      </div>
    </div>
  );
};

export default PlaylistCard;