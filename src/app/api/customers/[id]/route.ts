import { NextRequest, NextResponse } from 'next/server';
import { getCustomer, updateCustomer } from '@/lib/data';

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const customer = getCustomer(id);
    if (!customer) {
      return NextResponse.json({ error: { code: 'NOT_FOUND', message: '顧客が見つかりません' } }, { status: 404 });
    }
    return NextResponse.json({ data: customer });
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL_ERROR', message: '顧客の取得に失敗しました' } }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const customer = updateCustomer(id, body);
    if (!customer) {
      return NextResponse.json({ error: { code: 'NOT_FOUND', message: '顧客が見つかりません' } }, { status: 404 });
    }
    return NextResponse.json({ data: customer });
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL_ERROR', message: '顧客の更新に失敗しました' } }, { status: 500 });
  }
}
