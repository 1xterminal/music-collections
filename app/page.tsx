// File: /app/page.tsx

// 1. Import komponen yang baru dibuat
import MusicCollection from "./MusicCollection";

export default function Home() {
  return (
    <main className="container mt-5 mb-5">
      <MusicCollection />
    </main>
  );
}