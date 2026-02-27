import { NextRequest, NextResponse } from 'next/server';
import { getTickets, createTicket } from '@/lib/data';

export async function GET(request: NextRequest) {
  try {
    const params = request.nextUrl.searchParams;
    const result = getTickets({
      page: Number(params.get('page')) || 1,
      per_page: Number(params.get('per_page')) || 10,
      q: params.get('q') || undefined,
      sort_by: params.get('sort_by') || 'created_at',
      order: (params.get('order') as 'asc' | 'desc') || 'desc',
      status: params.get('status') || undefined,
      category: params.get('category') || undefined,
      priority: params.get('priority') || undefined,
    });
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL_ERROR', message: 'チケットの取得に失敗しました' } }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body.subject || !body.customer_id || !body.category || !body.priority) {
      return NextResponse.json({ error: { code: 'VALIDATION_ERROR', message: '必須項目が入力されていません。件名、顧客、カテゴリ、優先度は必須です。' } }, { status: 400 });
    }
    const ticket = createTicket({
      subject: body.subject,
      description: body.description || '',
      status: body.status || '新規',
      priority: body.priority,
      category: body.category,
      customer_id: body.customer_id,
      agent_id: body.agent_id || null,
      csat_score: null,
    });
    return NextResponse.json({ data: ticket }, { status: 201 });
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL_ERROR', message: 'チケットの作成に失敗しました' } }, { status: 500 });
  }
}
