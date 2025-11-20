import { NextResponse } from 'next/server';
import { creators } from '@/lib/data';

export async function GET() {
  return NextResponse.json(creators);
}

