import { NextRequest, NextResponse } from 'next/server';
import { getAnalyticsSnapshots } from '@/lib/data';

export async function GET(request: NextRequest) {
  try {
    const params = request.nextUrl.searchParams;
    const days = Number(params.get('days')) || 30;
    const snapshots = getAnalyticsSnapshots(days);
    return NextResponse.json({ data: snapshots });
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL_ERROR', message: 'トレンドデータの取得に失敗しました' } }, { status: 500 });
  }
}
