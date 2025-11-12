// src/pages/Home.jsx
import { useEffect, useState } from "react";
import { getRecommendations } from "../services/recommendationService";
import {
  getSongsByCategory,
  getSongs,
  logFeedback,
  getUserLikes,
} from "../services/songService";
import SongCard from "../components/song/SongCard";
import SongPlayer from "../components/song/SongPlayer";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import SkeletonCard from "../components/ui/SkeletonCard";
import { usePlayer } from "../context/PlayerContext";

const Home = () => {
  const { playSong } = usePlayer();
  const { user, language } = useAuth();
  const [songs, setSongs] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState("recommendations");
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [likedSet, setLikedSet] = useState(new Set());

  const refreshRecommendations = async () => {
    if (!user?.user_id || page !== "recommendations") return;
    try {
      const userId = String(user.user_id || user._id);
      const freshSongs = await getRecommendations(userId, language);
      setSongs(freshSongs);
      // toast.success("Recommendations updated!");
    } catch (err) {
      console.error("Failed to refresh recs:", err);
    }
  };

  useEffect(() => {
    if (!user?.user_id) {
      setLoading(false);
      return;
    }

    let isCancelled = false;

    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);

        let fetchedSongs = [];

        if (page === "recommendations") {
          const userId = String(user.user_id || user._id);
          fetchedSongs = await getRecommendations(userId, language);
        } else if (page === "categories" && selectedCategory) {
          fetchedSongs = await getSongsByCategory(selectedCategory, language);
        } else {
          const all = await getSongs(language);
          fetchedSongs = all;
        }
        const uid = String(user.user_id || user._id);
        const likes = await getUserLikes(uid, language);
        if (!isCancelled) {
          setSongs(fetchedSongs);
          setLikedSet(likes);
          if (fetchedSongs.length > 0 && categories.length === 0) {
            const cats = [
              ...new Set(fetchedSongs.map((s) => s.category)),
            ].sort();
            setCategories(cats);
            if (!selectedCategory) setSelectedCategory(cats[0]);
          }
        }
      } catch (err) {
        if (!isCancelled) {
          setError("Failed to load songs");
          // toast.error("Failed to load songs");
        }
      } finally {
        if (!isCancelled) setLoading(false);
      }
    };

    loadData();

    return () => {
      isCancelled = true;
    };
  }, [user?.user_id, page, selectedCategory, language]); // ← dependencies
  const handleLike = (songId) => {
    const uid = String(user.user_id || user._id);
    logFeedback(uid, songId, "like");
    setLikedSet((prev) => new Set(prev).add(songId));
    toast.success("Liked! We'll show more like this");
  };

  const handleUnlike = (songId) => {
    const uid = String(user.user_id || user._id);
    logFeedback(uid, songId, "dislike"); // you can also add a separate "unlike" if you want
    setLikedSet((prev) => {
      const next = new Set(prev);
      next.delete(songId);
      return next;
    });
  };
  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">
          Welcome to Pragya Geet
        </h2>
        <p className="text-gray-600">Sign in to explore personalized music.</p>
      </div>
    );
  }

  const t = {
    Hindi: {
      recommendations: "अनुशंसाएँ",
      categories: "श्रेणियाँ",
      select_category: "श्रेणी चुनें",
      no_songs: "इस श्रेणी में कोई गीत नहीं",
      for_you: `आपके लिए अनुशंसाएँ (आयु: ${user.age}, लिंग: ${user.gender})`,
    },
    English: {
      recommendations: "Recommendations",
      categories: "Categories",
      select_category: "Select Category",
      no_songs: "No songs in this category",
      for_you: `Recommendations for you (Age: ${user.age}, Gender: ${user.gender})`,
    },
  }[language];

  return (
    <div className="h-full">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
          {page === "recommendations" ? t.recommendations : t.categories}
        </h1>
        {page === "recommendations" && (
          <p className="text-gray-600">{t.for_you}</p>
        )}
      </header>

      {/* Category Dropdown */}
      {page === "categories" && (
        <div className="mb-6 max-w-xs">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full p-3 rounded-lg bg-white border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {/* Error */}
      {error && !loading && (
        <div className="text-center py-16">
          <p className="text-red-600 text-lg mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          >
            Retry
          </button>
        </div>
      )}

      {/* Empty */}
      {!loading && !error && songs.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-700 text-lg mb-2">{t.no_songs}</p>
          <p className="text-sm text-gray-500">
            Play songs to get recommendations!
          </p>
        </div>
      )}

      {/* Songs */}
      {!loading && !error && songs.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {songs.map((song) => {
            const songId = song.song_id || song._id;
            return (
              <SongCard
                key={songId}
                song={song}
                // onPlay={() => setCurrentSong(song)}
                onPlay={() =>
                  playSong(
                    song,
                    songs,
                    songs.findIndex((s) => (s._id || s.song_id) === songId)
                  )
                }
                onLike={() => handleLike(songId)}
                onUnlike={() => handleUnlike(songId)}
                isLiked={likedSet.has(songId)} // ✅ Pass liked status to SongCard
              />
            );
          })}
        </div>
      )}

      {/* Player */}
      {/* {currentSong && (
        <SongPlayer song={currentSong} onClose={() => setCurrentSong(null)} />
      )} */}



      {useEffect(() => {
        window.refreshRecommendations = refreshRecommendations;
        return () => {
          window.refreshRecommendations = null;
        };
      }, [refreshRecommendations])}
    </div>
  );
};

export default Home;
