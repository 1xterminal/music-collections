  "use client";

  import { useState, useEffect } from "react";
  import Link from "next/link";
  // import { useRouter } from "next/navigation"; 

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

  export default function MusicCollection() {
    const [collection, setCollection] = useState<MusicItem[]>([]);
    const [artist, setArtist] = useState("");
    const [album, setAlbum] = useState("");
    const [genre, setGenre] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    

    const fetchSongs = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch("/api/songs");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: MusicItem[] = await response.json();
        setCollection(data);
      } catch (err: unknown) {
        console.error("Failed to fetch songs:", err);
        setError("Failed to load music collection.");
      } finally {
        setLoading(false);
      }
    };

    useEffect(() => {
      fetchSongs();
    }, []);

    const handleAddMusic = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!artist || !album || !genre) {
        alert("All fields are required!");
        return;
      }

      try {
        const response = await fetch("/api/songs", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ artist, album, genre }),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Re-fetch songs to update the list
        fetchSongs();
        setArtist("");
        setAlbum("");
        setGenre("");
      } catch (err: unknown) {
        console.error("Failed to add song:", err);
        alert("Failed to add song. Please try again.");
      }
    };

    const handleDeleteMusic = async (id: string) => {
      if (window.confirm("Are you sure you want to delete this item?")) {
        try {
          const response = await fetch(`/api/songs/${id}`, {
            method: "DELETE",
          });

          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }

          // Re-fetch songs to update the list
          fetchSongs();
        } catch (err: unknown) {
          console.error("Failed to delete song:", err);
          alert("Failed to delete song. Please try again.");
        }
      }
    };

    return (
      <div style={{ padding: '2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {/* Header */}
          <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
            <h1 style={{ fontSize: '3.5rem', fontWeight: 'bold', ...textGlow }}>
              535240066 - Music Collections
            </h1>
          </header>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
            {/* Form Panel */}
            <div style={glassPanelStyle}>
              <h3 style={{ ...textGlow, marginBottom: '1.5rem', fontSize: '1.5rem' }}>Add New Album</h3>
              <form onSubmit={handleAddMusic} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input type="text" placeholder="Artist" value={artist} onChange={(e) => setArtist(e.target.value)} style={inputStyle} required />
                <input type="text" placeholder="Album" value={album} onChange={(e) => setAlbum(e.target.value)} style={inputStyle} required />
                <input type="text" placeholder="Genre" value={genre} onChange={(e) => setGenre(e.target.value)} style={inputStyle} required />
                <button type="submit" style={{
                  ...inputStyle,
                  background: 'rgba(90, 100, 255, 0.7)',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  borderColor: 'rgba(90, 100, 255, 0.9)',
                }}>
                  Add to Collection
                </button>
              </form>
            </div>

            {/* Collection Panel */}
            <div style={{ ...glassPanelStyle, padding: 0 }}>
              <div style={{ padding: '1.5rem', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
                <h3 style={{ ...textGlow, fontSize: '1.5rem' }}>My Collection - Gian Kenar Javier</h3>
              </div>
              
              <div style={{ padding: '1.5rem', maxHeight: '60vh', overflowY: 'auto' }}>
                {loading ? (
                  <p>Loading collection...</p>
                ) : error ? (
                  <p className="text-red-500">{error}</p>
                ) : collection.length === 0 ? (
                  <p>Your collection is empty.</p>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem' }}>
                    {collection.map((item) => (
                      <div key={item.id} style={{
                        ...glassPanelStyle,
                        background: 'rgba(40, 40, 60, 0.75)',
                        padding: '1rem',
                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                      }}>
                        <h5 style={{ fontWeight: 'bold', ...textGlow }}>{item.album}</h5>
                        <p style={{ color: '#bbb', marginBottom: '0.5rem' }}>{item.artist}</p>
                        <span style={{
                          background: 'rgba(255, 255, 255, 0.1)',
                          padding: '0.25rem 0.5rem',
                          borderRadius: '6px',
                          fontSize: '0.8rem',
                          color: '#ddd'
                        }}>{item.genre}</span>
                        <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                          <Link href={`/album/${item.id}`} style={{ ...inputStyle, padding: '0.5rem', fontSize: '0.9rem', textAlign: 'center' }}>
                            Details
                          </Link>
                          <Link href={`/edit/${item.id}`} style={{ ...inputStyle, padding: '0.5rem', fontSize: '0.9rem', textAlign: 'center', background: 'rgba(80, 200, 255, 0.6)' }}>
                            Edit
                          </Link>
                          <button onClick={() => handleDeleteMusic(item.id)} style={{ ...inputStyle, padding: '0.5rem', fontSize: '0.9rem', background: 'rgba(255, 80, 80, 0.6)' }}>
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }