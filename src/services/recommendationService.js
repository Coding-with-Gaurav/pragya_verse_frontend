// // src/services/recommendationService.js
// import axios from "axios";

// const apiBaseUrl = "http://localhost:5000/api";

// export const getRecommendations = async (userId, language = "English") => {
//   const token = localStorage.getItem("token");
//   if (!token) return [];

//   try {
//     const response = await axios.get(
//       `${apiBaseUrl}/recommendations/${userId}?language=${language}`,
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           "Content-Type": "application/json",
//         },
//       }
//     );

//     let songs = [];
//     const data = response.data;
//     console.log("----------------**********------------------Fetched data: ", response.data);

//     if (Array.isArray(data)) {
//       songs = data;
//     } else if (data && typeof data === "object") {
//       songs = data.songs || data.recommendations || data.data || [];
//     }

//     if (!Array.isArray(songs)) {
//       console.warn("Invalid format:", data);
//       return [];
//     }

//     console.log("SONGS LOADED:", songs.length, "songs");
//     return songs.map(s => ({
//       ...s,
//       _id: String(s._id || s.song_id || Date.now()),
//       song_id: String(s.song_id || s._id),
//       audio_url: s.audio_path
//         ? `${apiBaseUrl}/songs/audio/${s.audio_path.split("/").pop()}`
//         : ""
//     }));

//   } catch (error) {
//     // Ignore fake 403 from chext
//     if (error.message?.includes("403") && !error.response) {
//       console.warn("Fake 403 from malicious extension. Ignored.");
//       return [];
//     }
//     if (error.response?.status === 401) {
//       localStorage.removeItem("token");
//       window.location.href = "/login";
//     }
//     console.error("Real error:", error);
//     return [];
//   }
// };

// export const createPlaylist = async (
//   userId,
//   theme,
//   name,
//   language = "English"
// ) => {
//   const token = localStorage.getItem("token");
//   try {
//     const response = await axios.post(
//       `${apiBaseUrl}/recommendations/playlist`,
//       { user_id: userId, theme, name, language },
//       { headers: { Authorization: `Bearer ${token}` } }
//     );
//     return response.data;
//   } catch (error) {
//     console.error("Playlist creation failed:", error);
//     throw error.response?.data || error;
//   }
// };

// export const getUserPlaylists = async (userId, language = "English") => {
//   const token = localStorage.getItem("token");
//   try {
//     const response = await axios.get(
//       `${apiBaseUrl}/recommendations/playlists/${userId}?language=${language}`,
//       { headers: { Authorization: `Bearer ${token}` } }
//     );
//     return response.data.playlists || [];
//   } catch (error) {
//     console.error("Failed to fetch playlists:", error);
//     return [];
//   }
// };

// src/services/recommendationService.js
import axios from "axios";

const apiBaseUrl = "http://localhost:5000/api";

export const getRecommendations = async (userId, language = "English") => {
  const token = localStorage.getItem("token");
  if (!token) return [];

  try {
    const response = await axios.get(
      `${apiBaseUrl}/recommendations/${userId}?language=${language}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = response.data;
    let parsedData = data;
    if (typeof parsedData === "string") {
      try {
        parsedData = JSON.parse(parsedData);
      } catch (err) {
        console.warn("Response was stringified JSON but parsing failed");
      }
    }

    // ✅ PRETTY PRINT RAW RESPONSE
    // console.log("----------- RAW API RESPONSE -----------");
    // console.log(JSON.stringify(data, null, 2));

    // ✅ Extract songs safely
    let songs = [];

    if (Array.isArray(data)) {
      songs = data;
    } else if (data && typeof data === "object") {
      songs = data.songs || data.recommendations || data.data || [];
    }

    // ✅ Log parsed song array
    // console.log("----------- PARSED SONG ARRAY -----------");
    // console.log("Total Songs:", Array.isArray(songs) ? songs.length : 0);
    // console.log(JSON.stringify(songs, null, 2));

    if (!Array.isArray(songs)) {
      console.warn("Invalid API format. Expected array but got:", typeof songs);
      return [];
    }

    // ✅ Final mapped songs
    const finalSongs = songs.map((s) => ({
      ...s,
      _id: String(s._id || s.song_id || Date.now()),
      song_id: String(s.song_id || s._id),
      audio_url: s.audio_path
        ? `${apiBaseUrl}/songs/audio/${s.audio_path.split("/").pop()}`
        : "",
    }));

    // console.log("----------- FINAL SONG OBJECTS (Frontend Ready) -----------");
    // console.log(JSON.stringify(finalSongs, null, 2));

    return finalSongs;
  } catch (error) {
    // Handle extension-generated fake errors
    if (error.message?.includes("403") && !error.response) {
      console.warn("Fake 403 from malicious extension. Ignored.");
      return [];
    }

    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }

    console.error("Real error while fetching recommendations:", error);
    return [];
  }
};

// ✅ CREATE PLAYLIST
export const createPlaylist = async (
  userId,
  theme,
  name,
  language = "English"
) => {
  const token = localStorage.getItem("token");
  try {
    const response = await axios.post(
      `${apiBaseUrl}/recommendations/playlist`,
      { user_id: userId, theme, name, language },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    console.log("Playlist created:", response.data);
    return response.data;
  } catch (error) {
    console.error("Playlist creation failed:", error);
    throw error.response?.data || error;
  }
};

// ✅ GET USER PLAYLISTS
export const getUserPlaylists = async (userId, language = "English") => {
  const token = localStorage.getItem("token");

  try {
    const response = await axios.get(
      `${apiBaseUrl}/recommendations/playlists/${userId}?language=${language}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    console.log("Fetched playlists:", response.data);

    return response.data.playlists || [];
  } catch (error) {
    console.error("Failed to fetch playlists:", error);
    return [];
  }
};
