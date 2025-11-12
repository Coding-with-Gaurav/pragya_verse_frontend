// src/services/playlistService.js
const apiBaseUrl = 'http://localhost:5000/api';

export const getPlaylists = async (userId, language = 'English') => {
  const token = localStorage.getItem('token');
  const res = await fetch(`${apiBaseUrl}/recommendations/playlists/${userId}?language=${language}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  if (res.status === 403) {
    console.error('Access forbidden: Invalid or missing token.');
    throw new Error('Unauthorized access');
  }

  if (!res.ok) {
    const text = await res.text();
    console.error('Playlist fetch failed:', text);
    throw new Error(`Error: ${res.status}`);
  }

  const data = await res.json();
  return data.playlists || [];
};


export const createPlaylist = async (userId, name, theme, language = 'English') => {
  const token = localStorage.getItem('token');  // ← get token
  const res = await fetch(`${apiBaseUrl}/recommendations/playlist`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`  // ← send token
    },
    body: JSON.stringify({ user_id: userId, name, theme, language })
  });
  if (!res.ok) throw new Error('Failed to create playlist');
  return res.json();
};