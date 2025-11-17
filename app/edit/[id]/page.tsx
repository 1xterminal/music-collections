"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type MusicItem = {
  id: string;
  artist: string;
  album: string;
  genre: string;
};

const textGlow = { textShadow: '0 0 8px rgba(255, 255, 255, 0.6)' };

const glassPanelStyle: React.CSSProperties = {
  background: 'rgba(20, 20, 40, 0.65)',
  backdropFilter: 'blur(12px)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '16px',
  padding: '1.5rem',
  maxWidth: '600px',
  margin: '2rem auto',
};

const inputStyle: React.CSSProperties = {
  background: 'rgba(0, 0, 0, 0.3)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  borderRadius: '8px',
  padding: '0.75rem 1rem',
  color: '#fff',
  fontSize: '1rem',
  outline: 'none',
  width: '100%',
  transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
};

export default function EditSongPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const router = useRouter();
  const [song, setSong] = useState<MusicItem | null>(null);
  const [artist, setArtist] = useState("");
  const [album, setAlbum] = useState("");
  const [genre, setGenre] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSong = async () => {
      try {
        const response = await fetch(`/api/songs/${id}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: MusicItem = await response.json();
        setSong(data);
        setArtist(data.artist);
        setAlbum(data.album);
        setGenre(data.genre);
      } catch (err: unknown) {
        console.error("Failed to fetch song for editing:", err);
        setError("Failed to load song for editing.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchSong();
    }
  }, [id]);

  const handleUpdateSong = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!artist || !album || !genre) {
      alert("All fields are required!");
      return;
    }

    try {
      const response = await fetch(`/api/songs/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ artist, album, genre }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      alert("Song updated successfully!");
      router.push("/"); // Redirect to home page after update
    } catch (err: unknown) {
      console.error("Failed to update song:", err);
      alert("Failed to update song. Please try again.");
    }
  };

  if (loading) {
    return <div style={glassPanelStyle}><p>Loading song details...</p></div>;
  }

  if (error) {
    return <div style={glassPanelStyle}><p className="text-red-500">{error}</p></div>;
  }

  if (!song) {
    return <div style={glassPanelStyle}><p>Song not found.</p></div>;
  }

  return (
    <div style={glassPanelStyle}>
      <h3 style={{ ...textGlow, marginBottom: '1.5rem', fontSize: '1.5rem', textAlign: 'center' }}>Edit Album</h3>
      <form onSubmit={handleUpdateSong} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input type="text" placeholder="Artist" value={artist} onChange={(e) => setArtist(e.target.value)} style={inputStyle} required />
        <input type="text" placeholder="Album" value={album} onChange={(e) => setAlbum(e.target.value)} style={inputStyle} required />
        <input type="text" placeholder="Genre" value={genre} onChange={(e) => setGenre(e.target.value)} style={inputStyle} required />
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <button type="submit" style={{
            ...inputStyle,
            background: 'rgba(90, 100, 255, 0.7)',
            cursor: 'pointer',
            fontWeight: 'bold',
            borderColor: 'rgba(90, 100, 255, 0.9)',
          }}>
            Update Song
          </button>
          <Link href="/" style={{
            ...inputStyle,
            background: 'rgba(150, 150, 150, 0.7)',
            cursor: 'pointer',
            fontWeight: 'bold',
            borderColor: 'rgba(150, 150, 150, 0.9)',
            textAlign: 'center',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
