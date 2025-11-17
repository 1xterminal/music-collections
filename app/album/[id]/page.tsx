"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

type MusicItem = {
  id: string;
  artist: string;
  album: string;
  genre: string;
};

// Helper for glowing text style
const textGlow = { textShadow: '0 0 8px rgba(255, 255, 255, 0.6)' };

// Glass panel style
const glassPanelStyle: React.CSSProperties = {
  background: 'rgba(20, 20, 40, 0.65)',
  backdropFilter: 'blur(12px)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '16px',
  padding: '2rem',
  textAlign: 'center',
};

export default function AlbumDetail() {
  const params = useParams();
  const id = params.id as string;
  const [item, setItem] = useState<MusicItem | null>(null);
  const [isClient, setIsClient] = useState(false);

    useEffect(() => {
    if (typeof window !== "undefined") {
        try {
        const storedCollection = localStorage.getItem("musicCollection");
        if (storedCollection) {
            const collection = JSON.parse(storedCollection);

            queueMicrotask(() => {
            setItem(collection.find((music: MusicItem) => music.id === id) || null);
            });
        }
        } catch (error) {
        console.error("Error parsing localStorage data:", error);
        }
    }

    queueMicrotask(() => setIsClient(true));
    }, [id]);


  const renderContent = () => {
    if (!isClient) {
      return <h2 style={{ ...textGlow, textAlign: 'center' }}>Loading Album...</h2>;
    }

    if (!item) {
      return (
        <div style={glassPanelStyle}>
          <h2 style={{ ...textGlow, marginBottom: '1rem' }}>Album Not Found</h2>
          <p style={{ color: '#aaa', marginBottom: '1.5rem' }}>This album does not exist in your collection.</p>
          <Link href="/" style={{
            background: 'rgba(0, 0, 0, 0.3)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '8px',
            padding: '0.75rem 1.5rem',
            color: '#fff',
            fontWeight: 'bold',
          }}>
            &larr; Back to Collection
          </Link>
        </div>
      );
    }

    return (
      <div style={glassPanelStyle}>
        <h1 style={{ fontSize: '3rem', fontWeight: 'bold', ...textGlow }}>{item.album}</h1>
        <p style={{ fontSize: '1.5rem', color: '#ccc', marginBottom: '2rem' }}>{item.artist}</p>
        
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          padding: '0.5rem 1rem',
          borderRadius: '8px',
          fontSize: '1.2rem',
          color: '#eee',
          display: 'inline-block',
          marginBottom: '1.5rem'
        }}>
          Genre: {item.genre}
        </div>

        <p style={{ color: '#888', fontSize: '0.9rem' }}>ID: {item.id}</p>

        <Link href="/" style={{
          background: 'rgba(0, 0, 0, 0.3)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '8px',
          padding: '0.75rem 1.5rem',
          color: '#fff',
          fontWeight: 'bold',
          marginTop: '2rem',
          display: 'inline-block'
        }}>
          &larr; Back to Collection
        </Link>
      </div>
    );
  };

  return (
    <div style={{ padding: '4rem 2rem' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        {renderContent()}
      </div>
    </div>
  );
}
