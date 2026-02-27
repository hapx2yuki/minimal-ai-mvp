import { NextRequest, NextResponse } from 'next/server';
import { getAgents, createAgent } from '@/lib/data';

export async function GET(request: NextRequest) {
  try {
    const params = request.nextUrl.searchParams;
    const result = getAgents({
      page: Number(params.get('page')) || 1,
      per_page: Number(params.get('per_page')) || 10,
      q: params.get('q') || undefined,
      sort_by: params.get('sort_by') || 'created_at',
      order: (params.get('order') as 'asc' | 'desc') || 'desc',
      status: params.get('status') || undefined,
    });
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL_ERROR', message: 'エージェントの取得に失敗しました' } }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body.name) {
      return NextResponse.json({ error: { code: 'VALIDATION_ERROR', message: 'エージェント名は必須です。' } }, { status: 400 });
    }
    const agent = createAgent({
      name: body.name,
      description: body.description || '',
      status: body.status || '停止',
      automation_rate: 0,
      csat_score: 0,
      total_resolved: 0,
      category_scope: body.category_scope || [],
      keigo_level: body.keigo_level || '丁寧語',
    });
    return NextResponse.json({ data: agent }, { status: 201 });
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL_ERROR', message: 'エージェントの作成に失敗しました' } }, { status: 500 });
  }
}
