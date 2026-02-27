import { NextRequest, NextResponse } from 'next/server';
import { getTicket, updateTicket, deleteTicket, getMessages, getCustomer } from '@/lib/data';

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const ticket = getTicket(id);
    if (!ticket) {
      return NextResponse.json({ error: { code: 'NOT_FOUND', message: 'チケットが見つかりません' } }, { status: 404 });
    }
    const ticketMessages = getMessages(id);
    const customer = ticket.customer_id ? getCustomer(ticket.customer_id) : null;
    return NextResponse.json({ data: { ...ticket, messages: ticketMessages, customer } });
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL_ERROR', message: 'チケットの取得に失敗しました' } }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const ticket = updateTicket(id, body);
    if (!ticket) {
      return NextResponse.json({ error: { code: 'NOT_FOUND', message: 'チケットが見つかりません' } }, { status: 404 });
    }
    return NextResponse.json({ data: ticket });
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL_ERROR', message: 'チケットの更新に失敗しました' } }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const deleted = deleteTicket(id);
    if (!deleted) {
      return NextResponse.json({ error: { code: 'NOT_FOUND', message: 'チケットが見つかりません' } }, { status: 404 });
    }
    return NextResponse.json({ data: { success: true } });
  } catch {
    return NextResponse.json({ error: { code: 'INTERNAL_ERROR', message: 'チケットの削除に失敗しました' } }, { status: 500 });
  }
}
