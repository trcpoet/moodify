import { useState } from 'react';

export default function App() {
  const [mood, setMood] = useState('');
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchSongs() {
    if (!mood) return;

    setLoading(true);

    try {
      const res = await fetch(`http://localhost:3000/api/music?mood=${mood}`);
      const data = await res.json();
      setSongs(data);
    } catch (err) {
      console.log("Error fetching songs: ", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Moodify</h1>
      <input
        type="text"
        placeholder="Enter your mood (e.g. happy, sad)"
        value={mood}
        onChange={(e) => setMood(e.target.value)}
        style={{ padding: '10px', width: '300px' }}
      />
      <button onClick={fetchSongs} style={{ padding: '10px', marginLeft: '10px' }}>
        {loading ? "Loading . . ." : "Get Songs"}
      </button>

      {songs.length === 0 ? (
        <p style={{ marginTop: '20px' }}>No songs yet - enter a mood above!</p>
      ) :  (
        songs.map((song, index) => (
          <div key={index} className="song">
            <strong>{song.name}</strong> - {song.artist} 
            <br />
            <a href={song.url} target="_blank" rel="noopener noreferrer">
              Listen on Spotify
            </a>
          </div>
        ))
      )}
      </div>
  );
}

