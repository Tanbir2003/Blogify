import { NextRequest, NextResponse } from 'next/server';
import { store, generateId } from '@/lib/store';

export async function POST(request: NextRequest, { params }: { params: Promise<{ streamId: string }> }) {
  const { streamId } = await params;
  const { content, authorId, authorUsername } = await request.json();
  if (!content || !authorId) return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  const user = store.users.get(authorId);
  const id = generateId();
  const message = { id, streamId, content, authorId, authorUsername: authorUsername || user?.username || 'anonymous', createdAt: new Date().toISOString() };
  store.chatMessages.set(id, message);
  return NextResponse.json({ ...message, author: { id: authorId, username: message.authorUsername } }, { status: 201 });
}
