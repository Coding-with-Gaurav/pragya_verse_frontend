// src/pages/Search.jsx
import { useEffect, useState } from "react";
import { searchSongs } from "../services/songService";
import SongCard from "../components/song/SongCard";
import Navbar from "../components/layout/Navbar";
import { useAuth } from "../context/AuthContext";
import { usePlayer } from "../context/PlayerContext";
import { toast } from "react-toastify";
import { logPlay, logFeedback } from "../services/songService";

const Search = () => {
  const { user, language } = useAuth();
  const { playSong } = usePlayer();

  const [query, setQuery] = useState("");
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const translations = {
    Hindi: {
      search_songs: "गीत खोजें",
      search_placeholder: "गीत, श्रेणी या कीवर्ड डालें",
      no_songs_found: "कोई गीत नहीं मिला",
      searching: "खोज रहे हैं...",
    },
    English: {
      search_songs: "Search Songs",
      search_placeholder: "Search by song, category or keyword",
      no_songs_found: "No songs found",
      searching: "Searching...",
    },
  };

  const t = translations[language];

  const handleSearch = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setSongs([]);

    try {
      const results = await searchSongs(query.trim(), language);
      console.log("Final results in component:", results); // ← Add this
      setSongs(results || []);
    } catch (err) {
      console.error("Search error:", err);
      setError(err.message || "Search failed. Check console.");
      toast.error("Search failed");
    } finally {
      setLoading(false);
    }
  };

  const handlePlay = (song, index) => {
    logPlay(user.user_id, song._id, language); // ← use song._id
    playSong(song, songs, index);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
            Welcome to Pragya Geet
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Please sign in to search songs.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <Navbar page="search" />

      <main className="max-w-7xl mx-auto px-4 py-8 pb-32">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
          {t.search_songs}
        </h1>

        <div className="max-w-2xl mx-auto mb-10">
          <div className="flex gap-3">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
              placeholder={t.search_placeholder}
              className="flex-1 px-5 py-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              onClick={handleSearch}
              disabled={loading}
              className="px-8 py-4 bg-green-600 text-white rounded-xl hover:bg-green-700 disabled:opacity-50 transition font-medium"
            >
              {loading ? t.searching : "Search"}
            </button>
          </div>
        </div>

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-800 rounded-xl p-4 animate-pulse"
              >
                <div className="w-full h-48 bg-gray-200 dark:bg-gray-700 rounded-lg mb-4"></div>
                <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="text-center py-16">
            <p className="text-red-500 text-lg mb-4">{error}</p>
            <button
              onClick={handleSearch}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && songs.length === 0 && (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-500 dark:text-gray-400">
              {t.no_songs_found}
            </p>
            <p className="text-gray-400 mt-2">
              Try searching for "om", "shiv", "hanuman", etc.
            </p>
          </div>
        )}

        {!loading && !error && songs.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {songs.map((song, index) => {
              // const songId = song._id || song.song_id;
              const songId = song._id;
              return (
                <SongCard
                  key={songId}
                  song={song}
                  onPlay={() => handlePlay(song, index)}
                  onLike={() =>
                    logFeedback(user.user_id, song._id, "like", language)
                  }
                  onUnlike={() =>
                    logFeedback(user.user_id, song._id, "dislike", language)
                  }
                  isLiked={false} // You can add likedSet later
                />
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default Search;
