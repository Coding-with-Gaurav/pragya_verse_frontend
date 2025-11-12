import axios from 'axios';

const apiBaseUrl = 'http://localhost:5000/api';

// 🔹 Helper function to build correct audio URL
const getAudioUrl = (audioPath) => {
  if (!audioPath) return '';
  // Extract only the filename (e.g. 'he_jagdamba_hanswahini.mp3')
  const filename = audioPath.split('/').pop();
  return `http://localhost:5000/api/songs/audio/${filename}`;
};

// 🔹 Fetch all songs
export const getSongs = async (language = 'English') => {
  const token = localStorage.getItem('token');
  if (!token) {
    console.warn("No token found in localStorage");
    throw new Error("User not authenticated");
  }

  const res = await fetch(`${apiBaseUrl}/songs?language=${language}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Server error: ${res.status} - ${errorText}`);
  }

  const data = await res.json();

  // ✅ Ensure proper audio URL
  return data.songs.map(song => ({
    ...song,
    audio_url: getAudioUrl(song.audio_path),
  }));
};


// GET ALL CATEGORIES (like Streamlit: sorted unique categories)
export const getCategories = async (language = 'English') => {
  const token = localStorage.getItem('token');
  const res = await fetch(`${apiBaseUrl}/songs/categories?language=${language}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  return data.categories || [];
};

// GET SONGS BY CATEGORY (EXACT same as Streamlit filter)
export const getSongsByCategory = async (category, language = 'English') => {
  const token = localStorage.getItem('token');
  const res = await fetch(`${apiBaseUrl}/songs/category/${encodeURIComponent(category)}?language=${language}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();

  return data.songs.map(song => ({
    ...song,
    audio_url: getAudioUrl(song.audio_path),
  }));
};

// songService.js
export const searchSongs = async (query, language = 'English') => {
  const token = localStorage.getItem('token');
  
  if (!token) {
    throw new Error("User not authenticated");
  }

  const res = await fetch(
    `${apiBaseUrl}/songs/search?query=${encodeURIComponent(query)}&language=${language}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Search failed: ${res.status} - ${errorText}`);
  }

  const data = await res.json();

  // NOW it's safe!
  console.log('Raw search response:', data);
  console.log('Songs returned:', data.songs);

  if (!data.songs || !Array.isArray(data.songs)) {
    console.warn('No songs in response:', data);
    return [];
  }

  return data.songs.map(song => ({
    ...song,
    _id: song._id || song.song_id,
    audio_url: getAudioUrl(song.audio_path || song.audioPath),
  }));
};

// 🔹 Log song play
export const logPlay = async (userId, songId, language = 'English') => {
  try {
    await axios.post(
      `${apiBaseUrl}/songs/play?language=${language}`,
      { user_id: userId, song_id: songId },
      { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
    );
  } catch (error) {
    console.error('Play log failed:', error.response?.data?.error);
  }
};

// 🔹 Log feedback (like/dislike)
export const logFeedback = async (userId, songId, feedback, language = 'English') => {
  try {
    await axios.post(
      `${apiBaseUrl}/songs/feedback?language=${language}`,
      { user_id: userId, song_id: songId, feedback },
      { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
    );
  } catch (error) {
    console.error('Feedback log failed:', error.response?.data?.error);
  }
};


export const getUserLikes = async (userId, language = 'English') => {
  const token = localStorage.getItem('token');
  const res = await fetch(`${apiBaseUrl}/songs/likes?user_id=${userId}&language=${language}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error('Failed to fetch likes');
  const data = await res.json();
  // data.likedSongIds = array of song_id strings
  return new Set(data.likedSongIds);
};