import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// GET a single song by ID
export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    const song = await prisma.song.findUnique({
      where: { id },
    });

    if (!song) {
      return NextResponse.json({ error: "Song not found" }, { status: 404 });
    }

    return NextResponse.json(song);
  } catch (error) {
    console.error(`Error fetching song with ID ${params.id}:`, error);
    return NextResponse.json({ error: "Failed to fetch song" }, { status: 500 });
  }
}

// PUT (Update) a song by ID
export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const body = await request.json();
    const { title, artist, album } = body;

    if (!title || !artist) {
      return NextResponse.json({ error: "Title and Artist are required" }, { status: 400 });
    }

    const updatedSong = await prisma.song.update({
      where: { id },
      data: {
        title,
        artist,
        album,
      },
    });

    return NextResponse.json(updatedSong);
  } catch (error) {
    console.error(`Error updating song with ID ${params.id}:`, error);
    return NextResponse.json({ error: "Failed to update song" }, { status: 500 });
  }
}

// DELETE a song by ID
export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    await prisma.song.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Song deleted successfully" }, { status: 200 });
  } catch (error) {
    console.error(`Error deleting song with ID ${params.id}:`, error);
    return NextResponse.json({ error: "Failed to delete song" }, { status: 500 });
  }
}
