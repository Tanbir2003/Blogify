import { NextRequest, NextResponse } from 'next/server';
import { store, generateId } from '@/lib/store';

export async function GET() {
  const streams = Array.from(store.streams.values())
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .map(s => ({ ...s, author: { id: s.authorId, username: s.authorUsername } }));
  return NextResponse.json({ streams, total: streams.length });
}

export async function POST(request: NextRequest) {
  const { title, description, authorId, authorUsername } = await request.json();
  if (!title || !authorId) return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  const user = store.users.get(authorId);
  const id = generateId();
  const stream = {
    id, title, description: description || '',
    authorId, authorUsername: authorUsername || user?.username || 'anonymous',
    status: 'scheduled', viewerCount: 0, createdAt: new Date().toISOString(),
  };
  store.streams.set(id, stream);
  return NextResponse.json({ ...stream, author: { id: authorId, username: stream.authorUsername } }, { status: 201 });
}
