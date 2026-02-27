import { NextRequest, NextResponse } from 'next/server';
import { getAgent, updateAgent } from '@/lib/data';

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const agent = getAgent(id);
    if (!agent) {
      return NextResponse.json({ error: { code: 'NOT_FOUND', message: 'エージェントが見つかりません' } }, { status: 404 });
    }
    return NextResponse.json({ data: agent });
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL_ERROR', message: 'エージェントの取得に失敗しました' } }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const agent = updateAgent(id, body);
    if (!agent) {
      return NextResponse.json({ error: { code: 'NOT_FOUND', message: 'エージェントが見つかりません' } }, { status: 404 });
    }
    return NextResponse.json({ data: agent });
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL_ERROR', message: 'エージェントの更新に失敗しました' } }, { status: 500 });
  }
}
