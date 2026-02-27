import { NextRequest, NextResponse } from 'next/server';
import { getArticles, createArticle } from '@/lib/data';

export async function GET(request: NextRequest) {
  try {
    const params = request.nextUrl.searchParams;
    const result = getArticles({
      page: Number(params.get('page')) || 1,
      per_page: Number(params.get('per_page')) || 10,
      q: params.get('q') || undefined,
      sort_by: params.get('sort_by') || 'created_at',
      order: (params.get('order') as 'asc' | 'desc') || 'desc',
      status: params.get('status') || undefined,
      category: params.get('category') || undefined,
    });
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL_ERROR', message: '記事の取得に失敗しました' } }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body.title || !body.content || !body.category) {
      return NextResponse.json({ error: { code: 'VALIDATION_ERROR', message: 'タイトル、内容、カテゴリは必須です。' } }, { status: 400 });
    }
    const article = createArticle({
      title: body.title,
      content: body.content,
      category: body.category,
      status: body.status || '下書き',
    });
    return NextResponse.json({ data: article }, { status: 201 });
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL_ERROR', message: '記事の作成に失敗しました' } }, { status: 500 });
  }
}
