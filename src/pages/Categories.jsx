// src/pages/Categories.jsx
import { useEffect, useState } from "react";
import {
  getCategories,
  getSongsByCategory,
  logFeedback,
  getUserLikes,
} from "../services/songService";
import SongCard from "../components/song/SongCard";
import SkeletonCard from "../components/ui/SkeletonCard";
import SongLyricsModal from "../components/song/SongLyricsModal"; // ← IMPORT
import { useAuth } from "../context/AuthContext";
import { usePlayer } from "../context/PlayerContext";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import { Music, Sparkles, RefreshCw } from "lucide-react";

const CATEGORY_KEY = (uid) => `pragya_category_${uid}`;

const Categories = () => {
  const { playSong } = usePlayer();
  const { user, language } = useAuth();

  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [likedSet, setLikedSet] = useState(new Set());
  const [loadingLikes, setLoadingLikes] = useState(true);

  // === LYRICS MODAL STATE ===
  const [showLyricsModal, setShowLyricsModal] = useState(false);
  const [selectedSongForLyrics, setSelectedSongForLyrics] = useState(null);

  const uid = String(user?.user_id || user?._id || "");

  // === 1. Restore selected category ===
  useEffect(() => {
    if (!uid) return;
    const saved = localStorage.getItem(CATEGORY_KEY(uid));
    if (saved) setSelectedCategory(saved);
  }, [uid]);

  // === 2. Load categories + likes ===
  useEffect(() => {
    if (!uid) {
      setLoading(false);
      setLoadingLikes(false);
      return;
    }

    const load = async () => {
      try {
        setLoading(true);
        setLoadingLikes(true);

        const [cats, likes] = await Promise.all([
          getCategories(language),
          getUserLikes(uid, language),
        ]);

        setCategories(cats);
        const stringLikes = Array.from(likes).map(String);
        setLikedSet(new Set(stringLikes));

        const savedCat = localStorage.getItem(CATEGORY_KEY(uid));
        const initCat = savedCat && cats.includes(savedCat) ? savedCat : cats[0];
        if (initCat) {
          setSelectedCategory(initCat);
          localStorage.setItem(CATEGORY_KEY(uid), initCat);
        }
      } catch (e) {
        setError("Failed to load");
        toast.error("Retry");
      } finally {
        setLoading(false);
        setLoadingLikes(false);
      }
    };
    load();
  }, [uid, language]);

  // === 3. Re-fetch likes ===
  useEffect(() => {
    if (!selectedCategory || !uid || loadingLikes) return;

    getUserLikes(uid, language)
      .then(likes => {
        const stringLikes = Array.from(likes).map(String);
        setLikedSet(new Set(stringLikes));
      })
      .catch(() => {});
  }, [selectedCategory, uid, language]);

  // === 4. Load songs ===
  useEffect(() => {
    if (!selectedCategory) return;

    let cancel = false;
    const loadSongs = async () => {
      try {
        setLoading(true);
        const data = await getSongsByCategory(selectedCategory, language);
        if (!cancel) setSongs(data);
      } catch (e) {
        if (!cancel) {
          // setError("Failed to load songs");
          // toast.error("Retry");
        }
      } finally {
        if (!cancel) setLoading(false);
      }
    };
    loadSongs();
    return () => { cancel = true; };
  }, [selectedCategory, language]);

  // === 5. Like / Unlike ===
  const handleLike = async (songId) => {
    const songIdStr = String(songId);
    try {
      await logFeedback(uid, songIdStr, "like", language);
      setLikedSet(prev => new Set(prev).add(songIdStr));
      toast.success("Liked!");
    } catch {
      toast.error("Like failed");
    }
  };

  const handleUnlike = async (songId) => {
    const songIdStr = String(songId);
    try {
      await logFeedback(uid, songIdStr, "dislike", language);
      setLikedSet(prev => {
        const next = new Set(prev);
        next.delete(songIdStr);
        return next;
      });
      toast.success("Like removed");
    } catch {
      toast.error("Unlike failed");
    }
  };

  const selectCategory = (cat) => {
    setSelectedCategory(cat);
    localStorage.setItem(CATEGORY_KEY(uid), cat);
  };

  // === 6. OPEN LYRICS MODAL ===
  const openLyrics = (song) => {
    setSelectedSongForLyrics(song);
    setShowLyricsModal(true);
  };

  const closeLyrics = () => {
    setShowLyricsModal(false);
    setSelectedSongForLyrics(null);
  };

  const t = {
    Hindi: { title: "श्रेणियाँ", no_songs: "कोई गीत नहीं", retry: "फिर से कोशिश करें" },
    English: { title: "Categories", no_songs: "No songs yet", retry: "Retry" },
  }[language];

  // === Guest View ===
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50 p-6">
        <div className="text-center">
          <Sparkles className="w-16 h-16 mx-auto mb-4 text-green-600" />
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Pragya Geet</h2>
          <p className="text-gray-600">Sign in to continue</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.header initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-green-100 rounded-full mb-4">
            <Music className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900">{t.title}</h1>
        </motion.header>

        {/* Category Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-10 px-2 overflow-x-auto scrollbar-hide">
          <AnimatePresence>
            {categories.map((cat, i) => (
              <motion.button
                key={cat}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => selectCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all whitespace-nowrap
                  ${selectedCategory === cat
                    ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-md"
                    : "bg-white text-gray-700 border border-gray-300 hover:border-green-500 hover:shadow-sm"
                  }`}
              >
                {cat}
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        {/* Loading States */}
        {loadingLikes && (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
            <p className="mt-2 text-gray-600">Syncing your likes...</p>
          </div>
        )}

        {loading && !loadingLikes && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {[...Array(8)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="text-center py-16">
            <p className="text-red-600 mb-4">{error}</p>
            <button onClick={() => window.location.reload()} className="px-5 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition flex items-center gap-2 mx-auto">
              <RefreshCw className="w-4 h-4" /> {t.retry}
            </button>
          </div>
        )}

        {/* No Songs */}
        {!loading && !error && songs.length === 0 && selectedCategory && (
          <div className="text-center py-16 text-gray-500">
            <Music className="w-12 h-12 mx-auto mb-3 text-gray-400" />
            <p>{t.no_songs}</p>
          </div>
        )}

        {/* Songs Grid */}
        <AnimatePresence mode="wait">
          {!loading && !error && songs.length > 0 && !loadingLikes && (
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
            >
              {songs.map((song, i) => {
                const songId = song.song_id || song._id;
                const songIdStr = String(songId);
                const index = songs.findIndex(s => String(s._id || s.song_id) === songIdStr);

                return (
                  <motion.div
                    key={songIdStr}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <SongCard
                      song={song}
                      onPlay={() => playSong(song, songs, index)}
                      onLike={() => handleLike(songId)}
                      onUnlike={() => handleUnlike(songId)}
                      isLiked={likedSet.has(songIdStr)}
                      onLyrics={() => openLyrics(song)} // ← PASS TO MODAL
                    />
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* === YOUR SONG LYRICS MODAL === */}
      <SongLyricsModal
        isOpen={showLyricsModal}
        onClose={closeLyrics}
        song={selectedSongForLyrics}
      />
    </div>
  );
};

export default Categories;