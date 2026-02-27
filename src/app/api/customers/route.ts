import { NextRequest, NextResponse } from 'next/server';
import { getCustomers, createCustomer } from '@/lib/data';

export async function GET(request: NextRequest) {
  try {
    const params = request.nextUrl.searchParams;
    const result = getCustomers({
      page: Number(params.get('page')) || 1,
      per_page: Number(params.get('per_page')) || 10,
      q: params.get('q') || undefined,
      sort_by: params.get('sort_by') || 'created_at',
      order: (params.get('order') as 'asc' | 'desc') || 'desc',
    });
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL_ERROR', message: '顧客の取得に失敗しました' } }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body.name || !body.email || !body.phone) {
      return NextResponse.json({ error: { code: 'VALIDATION_ERROR', message: '氏名、メールアドレス、電話番号は必須です。' } }, { status: 400 });
    }
    const customer = createCustomer({
      name: body.name,
      email: body.email,
      company: body.company || null,
      phone: body.phone,
      total_tickets: 0,
      avg_csat: 0,
    });
    return NextResponse.json({ data: customer }, { status: 201 });
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL_ERROR', message: '顧客の作成に失敗しました' } }, { status: 500 });
  }
}
