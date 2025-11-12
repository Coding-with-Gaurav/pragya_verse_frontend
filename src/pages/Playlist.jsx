// // src/pages/Playlist.jsx
// import { useEffect, useState } from "react";
// import { getPlaylists, createPlaylist } from "../services/playlistService";
// import PlaylistCard from "../components/song/PlaylistCard";
// import SongCard from "../components/song/SongCard";
// import SongPlayer from "../components/song/SongPlayer"; // ✅ Import player
// import { useAuth } from "../context/AuthContext";
// import { Plus, Music, ArrowLeft } from "lucide-react";
// import { toast } from "react-toastify";

// const Playlist = () => {
//   const { user } = useAuth();
//   const [playlists, setPlaylists] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showCreate, setShowCreate] = useState(false);
//   const [name, setName] = useState("");
//   const [theme, setTheme] = useState("");
//   const [selectedPlaylist, setSelectedPlaylist] = useState(null);
//   const [currentSong, setCurrentSong] = useState(null); // ✅ NEW

//   useEffect(() => {
//     if (!user) return;
//     getPlaylists(user.user_id)
//       .then(setPlaylists)
//       .finally(() => setLoading(false));
//   }, [user]);

//   const handleCreate = async () => {
//     if (!name.trim()) return toast.error("Playlist name required");
//     const res = await createPlaylist(user.user_id, name, theme);
//     if (res.playlist_id) {
//       toast.success("Playlist created!");
//       setPlaylists([
//         ...playlists,
//         { playlist_id: res.playlist_id, name, songs: [] },
//       ]);
//       setShowCreate(false);
//       setName("");
//       setTheme("");
//     }
//   };

//   const handleBack = () => {
//     setSelectedPlaylist(null);
//     setCurrentSong(null); // close player when going back
//   };

//   if (!user) {
//     return (
//       <div className="flex flex-col items-center justify-center h-full p-8 text-center">
//         <h2 className="text-3xl font-bold text-gray-900 mb-3">My Playlists</h2>
//         <p className="text-gray-600">Sign in to view your playlists.</p>
//       </div>
//     );
//   }

//   // 🎵 Playlist Songs View
//   if (selectedPlaylist) {
//     return (
//       <div className="p-4">
//         <button
//           onClick={handleBack}
//           className="flex items-center gap-2 mb-6 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition"
//         >
//           <ArrowLeft size={18} /> Back to Playlists
//         </button>

//         <h1 className="text-3xl font-bold text-gray-900 mb-2">
//           {selectedPlaylist.name}
//         </h1>
//         <p className="text-gray-600 mb-6">
//           {selectedPlaylist.song_count || selectedPlaylist.songs?.length || 0}{" "}
//           songs
//         </p>

//         {selectedPlaylist.songs?.length > 0 ? (
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//             {selectedPlaylist.songs.map((item) => {
//               const s = item.song || item; // unwrap
//               const normalizedSong = s; // just pass the original song object as-is

//               // const normalizedSong = { ...s, audio_url: audioUrl };

//               return (
//                 <SongCard
//                   key={s._id || s.song_id}
//                   song={normalizedSong}
//                   onPlay={() => setCurrentSong(normalizedSong)}
//                 />
//               );
//             })}
//           </div>
//         ) : (
//           <div className="text-center py-16">
//             <Music className="w-16 h-16 text-gray-400 mx-auto mb-4" />
//             <p className="text-gray-600 text-lg">No songs in this playlist</p>
//             <p className="text-sm text-gray-500">
//               Try creating a themed playlist!
//             </p>
//           </div>
//         )}

//         {/* ✅ Song Player Modal */}
//         {currentSong && (
//           <SongPlayer song={currentSong} onClose={() => setCurrentSong(null)} />
//         )}
//       </div>
//     );
//   }

//   // 🎶 Playlist Grid View (same as before)
//   return (
//     <div className="h-full">
//       <div className="flex justify-between items-center mb-8">
//         <h1 className="text-3xl font-bold text-gray-900">Your Playlists</h1>
//         <button
//           onClick={() => setShowCreate(true)}
//           className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
//         >
//           <Plus size={20} /> New Playlist
//         </button>
//       </div>

//       {loading && (
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//           {[...Array(4)].map((_, i) => (
//             <div key={i} className="bg-white rounded-lg p-4 animate-pulse">
//               <div className="aspect-square bg-gray-200 rounded mb-3"></div>
//               <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
//               <div className="h-4 bg-gray-200 rounded w-1/2"></div>
//             </div>
//           ))}
//         </div>
//       )}

//       {!loading && playlists.length === 0 && (
//         <div className="text-center py-16">
//           <Music className="w-16 h-16 text-gray-400 mx-auto mb-4" />
//           <p className="text-gray-600 text-lg">No playlists yet</p>
//           <p className="text-sm text-gray-500">
//             Create one to organize your favorite songs!
//           </p>
//         </div>
//       )}

//       {!loading && playlists.length > 0 && (
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//           {playlists.map((pl) => (
//             <PlaylistCard
//               key={pl.playlist_id || pl._id}
//               playlist={pl}
//               onClick={() => setSelectedPlaylist(pl)}
//             />
//           ))}
//         </div>
//       )}

//       {/* Create Modal (same as before) */}
//       {showCreate && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
//             <h3 className="text-xl font-semibold mb-4">Create Playlist</h3>
//             <input
//               type="text"
//               placeholder="Playlist name"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-3"
//             />
//             <input
//               type="text"
//               placeholder="Theme (optional)"
//               value={theme}
//               onChange={(e) => setTheme(e.target.value)}
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4"
//             />
//             <div className="flex gap-3">
//               <button
//                 onClick={handleCreate}
//                 className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
//               >
//                 Create
//               </button>
//               <button
//                 onClick={() => setShowCreate(false)}
//                 className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Playlist;

// src/pages/Playlist.jsx
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getPlaylists, createPlaylist } from "../services/playlistService";
import PlaylistCard from "../components/song/PlaylistCard";
import SongCard from "../components/song/SongCard";
import SongPlayer from "../components/song/SongPlayer";
import { useAuth } from "../context/AuthContext";
import { Plus, Music, ArrowLeft } from "lucide-react";
import { toast } from "react-toastify";
import { getUserLikes, logFeedback } from "../services/songService";
import { usePlayer } from "../context/PlayerContext";

const Playlist = () => {
  const { playSong } = usePlayer();
  const { user, language } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  const [playlists, setPlaylists] = useState([]);
  const [loadingPlaylists, setLoadingPlaylists] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [name, setName] = useState("");
  const [theme, setTheme] = useState("");
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);
  const [currentSong, setCurrentSong] = useState(null);

  // Critical: Track like loading state
  const [likedSet, setLikedSet] = useState(new Set());
  const [loadingLikes, setLoadingLikes] = useState(true);

  const playlistIdFromUrl = searchParams.get("id");

  // Load playlists + auto-open from URL
  useEffect(() => {
    if (!user) return;

    getPlaylists(user.user_id)
      .then((data) => {
        setPlaylists(data);
        if (playlistIdFromUrl) {
          const pl = data.find(
            (p) => String(p.playlist_id || p._id) === playlistIdFromUrl
          );
          if (pl) setSelectedPlaylist(pl);
        }
      })
      .finally(() => setLoadingPlaylists(false));
  }, [user, playlistIdFromUrl]);

  // Load likes ONCE per user (and refresh when needed)
  useEffect(() => {
    if (!user) {
      setLikedSet(new Set());
      setLoadingLikes(false);
      return;
    }

    setLoadingLikes(true);
    const uid = String(user.user_id || user._id);

    getUserLikes(uid, language || "Hindi")
      .then((likes) => {
        setLikedSet(likes);
      })
      .catch((err) => {
        console.error("Failed to load likes:", err);
        toast.error("Failed to sync likes");
      })
      .finally(() => {
        setLoadingLikes(false);
      });
  }, [user, language]);

  // Re-fetch likes when entering a playlist (extra safety)
  useEffect(() => {
    if (!selectedPlaylist || !user || loadingLikes) return;

    const uid = String(user.user_id || user._id);
    getUserLikes(uid, language || "Hindi")
      .then(setLikedSet)
      .catch(() => {});
  }, [selectedPlaylist, user, language]);

  const openPlaylist = (pl) => {
    const id = pl.playlist_id || pl._id;
    setSelectedPlaylist(pl);
    setSearchParams({ id });
    localStorage.setItem("lastPlaylistId", id);
  };

  const handleBack = () => {
    setSelectedPlaylist(null);
    setCurrentSong(null);
    setSearchParams({});
    localStorage.removeItem("lastPlaylistId");
  };

  const handleCreate = async () => {
    if (!name.trim()) return toast.error("Playlist name required");
    const res = await createPlaylist(user.user_id, name, theme);
    if (res.playlist_id) {
      toast.success("Playlist created!");
      const newPl = { playlist_id: res.playlist_id, name, theme, songs: [] };
      setPlaylists((prev) => [...prev, newPl]);
      setShowCreate(false);
      setName("");
      setTheme("");
      openPlaylist(newPl);
    }
  };

  const handleLike = async (songId) => {
    const uid = String(user.user_id || user._id);
    try {
      await logFeedback(uid, songId, "like", language || "Hindi");
      setLikedSet((prev) => new Set(prev).add(songId));
      toast.success("Liked!");
    } catch (err) {
      toast.error("Like failed");
    }
  };

  const handleUnlike = async (songId) => {
    const uid = String(user.user_id || user._id);
    try {
      await logFeedback(uid, songId, "dislike", language || "Hindi");
      setLikedSet((prev) => {
        const next = new Set(prev);
        next.delete(songId);
        return next;
      });
      toast.success("Like removed");
    } catch (err) {
      toast.error("Unlike failed");
    }
  };

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">My Playlists</h2>
        <p className="text-gray-600">Sign in to view your playlists.</p>
      </div>
    );
  }

  // Playlist View — Show loading until likes are ready
  if (selectedPlaylist) {
    if (loadingLikes) {
      return (
        <div className="p-8 text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
          <p className="mt-4 text-gray-600">Loading your likes...</p>
        </div>
      );
    }

    return (
      <div className="p-4">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 mb-6 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition"
        >
          <ArrowLeft size={18} /> Back to Playlists
        </button>

        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {selectedPlaylist.name}
        </h1>
        {selectedPlaylist.theme && (
          <p className="text-sm text-indigo-600 mb-2">
            Theme: {selectedPlaylist.theme}
          </p>
        )}
        <p className="text-gray-600 mb-6">
          {selectedPlaylist.songs?.length || 0} songs
        </p>

        {selectedPlaylist.songs?.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {selectedPlaylist.songs.map((item, index) => {
              const rawSong = item.song || item;
              const songId = String(rawSong._id || rawSong.song_id);

              // FORCE CORRECT audio_path — this is the REAL fix
              const safeSong = {
                ...rawSong,
                _id: rawSong._id || rawSong.song_id,
                title: rawSong.title || "Unknown Song",
                category: rawSong.category || "Unknown",
                audio_path: rawSong.audio_path
                  ? rawSong.audio_path
                  : rawSong.song?.audio_path
                  ? rawSong.song.audio_path
                  : rawSong.audio_url
                  ? new URL(rawSong.audio_url).pathname.replace(
                      "/api/songs/audio/",
                      ""
                    )
                  : `fallback-${songId}`, // will fail gracefully
              };

              return (
                <SongCard
                  key={songId}
                  song={safeSong}
                  onPlay={() => {
                    const cleanQueue = selectedPlaylist.songs.map((i) => {
                      const s = i.song || i;
                      return {
                        ...s,
                        _id: s._id || s.song_id,
                        title: s.title || "Unknown",
                        category: s.category || "Unknown",
                        audio_path:
                          s.audio_path ||
                          s.song?.audio_path ||
                          `fallback-${s._id || s.song_id}`,
                      };
                    });

                    console.log("PLAYING FROM PLAYLIST →", safeSong);
                    playSong(safeSong, cleanQueue, index);
                  }}
                  onLike={() => handleLike(songId)}
                  onUnlike={() => handleUnlike(songId)}
                  isLiked={likedSet.has(songId)}
                />
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <Music className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No songs in this playlist</p>
          </div>
        )}

        {/* {currentSong && (
          <SongPlayer song={currentSong} onClose={() => setCurrentSong(null)} />
        )} */}
      </div>
    );
  }

  // Main Playlist Grid
  return (
    <div className="h-full p-4">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Your Playlists</h1>
        <button
          onClick={() => setShowCreate(true)}
          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          <Plus size={20} /> New Playlist
        </button>
      </div>

      {loadingPlaylists && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg p-4 animate-pulse">
              <div className="aspect-square bg-gray-200 rounded mb-3"></div>
              <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      )}

      {!loadingPlaylists && playlists.length === 0 && (
        <div className="text-center py-16">
          <Music className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 text-lg">No playlists yet</p>
          <p className="text-sm text-gray-500">
            Create one to organize your favorite songs!
          </p>
        </div>
      )}

      {!loadingPlaylists && playlists.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {playlists.map((pl) => (
            <PlaylistCard
              key={pl.playlist_id || pl._id}
              playlist={pl}
              onClick={() => openPlaylist(pl)}
            />
          ))}
        </div>
      )}

      {/* Create Modal */}
      {showCreate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <h3 className="text-xl font-semibold mb-4">Create Playlist</h3>
            <input
              type="text"
              placeholder="Playlist name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="text"
              placeholder="Theme (optional)"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <div className="flex gap-3">
              <button
                onClick={handleCreate}
                className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
              >
                Create
              </button>
              <button
                onClick={() => {
                  setShowCreate(false);
                  setName("");
                  setTheme("");
                }}
                className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Playlist;
