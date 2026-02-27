import { NextRequest, NextResponse } from 'next/server';
import { getDashboardKPIs, getTicketStats } from '@/lib/data';

export async function GET(request: NextRequest) {
  try {
    const params = request.nextUrl.searchParams;
    const days = Number(params.get('days')) || 30;
    const kpis = getDashboardKPIs(days);
    const ticketStats = getTicketStats();
    return NextResponse.json({
      data: {
        kpis,
        ticket_stats: ticketStats,
      },
    });
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL_ERROR', message: 'ダッシュボードデータの取得に失敗しました' } }, { status: 500 });
  }
}
