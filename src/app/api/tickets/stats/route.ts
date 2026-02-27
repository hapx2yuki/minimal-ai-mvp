import { NextResponse } from 'next/server';
import { getTicketStats } from '@/lib/data';

export async function GET() {
  try {
    const stats = getTicketStats();
    return NextResponse.json({ data: stats });
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL_ERROR', message: '統計の取得に失敗しました' } }, { status: 500 });
  }
}
