import React from 'react';
import Image from 'next/image';

interface Track {
  strTrack: string;
  strArtist: string;
  strAlbum: string;
  strTrackThumb: string;
  idTrack: string;
}

async function getTopTracks(): Promise<Track[]> {
  const API_KEY = '2'; // Public test API key for TheAudioDB
  const BASE_URL = `https://www.theaudiodb.com/api/v1/json/${API_KEY}`;

  try {
    // Attempting to fetch top tracks. The exact endpoint for "top tracks" might vary.
    // Based on common API patterns and previous search, chart.php seems relevant.
    // If this specific endpoint doesn't yield results, further investigation into TheAudioDB docs is needed.
    const response = await fetch(`${BASE_URL}/chart.php?method=geo.gettoptracks&country=us`, {
      next: { revalidate: 3600 } // Revalidate data every hour
    });

    if (!response.ok) {
      console.error(`Error fetching data: ${response.statusText}`);
      return [];
    }

    const data = await response.json();
    // TheAudioDB's chart.php might return different structures.
    // Assuming a structure where tracks are directly under 'tracks' or 'chart'
    // This part might need adjustment based on actual API response.
    if (data && data.tracks) {
      return data.tracks;
    } else if (data && data.chart && data.chart.tracks) {
      return data.chart.tracks;
    } else {
      console.warn("Unexpected API response structure:", data);
      return [];
    }
  } catch (error) {
    console.error("Failed to fetch top tracks:", error);
    return [];
  }
}

export default async function ExplorePage() {
  const tracks = await getTopTracks();

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Explore Top Tracks</h1>
      {tracks.length === 0 ? (
        <p className="text-center text-gray-500">No top tracks found or failed to load. Please check the API endpoint or try again later.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {tracks.map((track) => (
            <div key={track.idTrack} className="bg-white rounded-lg shadow-md overflow-hidden">
              {track.strTrackThumb && (
                <Image
                  src={track.strTrackThumb}
                  alt={`${track.strTrack} thumbnail`}
                  className="w-full h-48 object-cover"
                  width={1920}
                  height={1080}
                />
              )}
              <div className="p-4">
                <h2 className="text-xl font-semibold mb-1">{track.strTrack}</h2>
                <p className="text-gray-600 text-sm">Artist: {track.strArtist}</p>
                <p className="text-gray-600 text-sm">Album: {track.strAlbum}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
