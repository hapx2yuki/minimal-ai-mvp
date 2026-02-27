import { NextRequest, NextResponse } from 'next/server';
import { createTrainingSession, getAgent } from '@/lib/data';

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const agent = getAgent(id);
    if (!agent) {
      return NextResponse.json({ error: { code: 'NOT_FOUND', message: 'エージェントが見つかりません' } }, { status: 404 });
    }
    const body = await request.json();
    if (!body.user_input) {
      return NextResponse.json({ error: { code: 'VALIDATION_ERROR', message: 'トレーニング指示は必須です。' } }, { status: 400 });
    }
    const session = createTrainingSession({
      agent_id: id,
      user_input: body.user_input,
      ai_response: `承知いたしました。${agent.name}のルールを以下のように更新いたします。\n\n指示内容: ${body.user_input}\n\nこの変更を適用してもよろしいでしょうか。`,
      status: '保留',
      trainer_name: body.trainer_name || '管理者',
    });
    return NextResponse.json({ data: session }, { status: 201 });
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL_ERROR', message: 'トレーニングセッションの作成に失敗しました' } }, { status: 500 });
  }
}
