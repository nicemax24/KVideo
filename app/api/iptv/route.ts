import { NextResponse } from 'next/server';

export const runtime = 'edge';

// Playlists are fetched by the browser. Old clients cannot relay external URLs.
export async function GET() {
  return NextResponse.json({ error: 'Playlist relay is disabled' }, { status: 403 });
}
