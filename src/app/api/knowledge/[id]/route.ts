import { NextRequest, NextResponse } from 'next/server';
import { getArticle, updateArticle, deleteArticle } from '@/lib/data';

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const article = getArticle(id);
    if (!article) {
      return NextResponse.json({ error: { code: 'NOT_FOUND', message: '記事が見つかりません' } }, { status: 404 });
    }
    return NextResponse.json({ data: article });
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL_ERROR', message: '記事の取得に失敗しました' } }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const article = updateArticle(id, body);
    if (!article) {
      return NextResponse.json({ error: { code: 'NOT_FOUND', message: '記事が見つかりません' } }, { status: 404 });
    }
    return NextResponse.json({ data: article });
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL_ERROR', message: '記事の更新に失敗しました' } }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const deleted = deleteArticle(id);
    if (!deleted) {
      return NextResponse.json({ error: { code: 'NOT_FOUND', message: '記事が見つかりません' } }, { status: 404 });
    }
    return NextResponse.json({ data: { success: true } });
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL_ERROR', message: '記事の削除に失敗しました' } }, { status: 500 });
  }
}
