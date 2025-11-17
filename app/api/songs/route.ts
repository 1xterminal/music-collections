import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// GET all songs
export async function GET() {
  try {
    const songs = await prisma.song.findMany();
    return NextResponse.json(songs);
  } catch (error) {
    console.error("Error fetching songs:", error);
    return NextResponse.json({ error: "Failed to fetch songs" }, { status: 500 });
  }
}

// POST a new song
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, artist, album } = body;

    if (!title || !artist) {
      return NextResponse.json({ error: "Title and Artist are required" }, { status: 400 });
    }

    const newSong = await prisma.song.create({
      data: {
        title,
        artist,
        album,
      },
    });
    return NextResponse.json(newSong, { status: 201 });
  } catch (error) {
    console.error("Error creating song:", error);
    return NextResponse.json({ error: "Failed to create song" }, { status: 500 });
  }
}

// For PUT/PATCH/DELETE by ID, we'll create a separate file: app/api/songs/[id]/route.ts
