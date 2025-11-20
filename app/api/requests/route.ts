import { NextResponse } from 'next/server';
import crypto from 'node:crypto';

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }
  const required = ['creatorId', 'toName', 'fromName', 'occasion', 'instructions', 'deliveryEmail'];
  for (const key of required) {
    if (!body[key] || typeof body[key] !== 'string') {
      return NextResponse.json({ error: `Missing field: ${key}` }, { status: 400 });
    }
  }
  // Generate a short friendly ID
  const id = crypto.randomBytes(4).toString('hex');
  // In a real app, persist to a database here.
  return NextResponse.json({ id });
}

