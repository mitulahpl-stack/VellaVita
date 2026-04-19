import { NextResponse } from 'next/server';
import dbConnect from '@/src/lib/dbConnect';
import Inquiry from '@/src/models/Inquiry';

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    const body = await request.json();
    const inquiry = await Inquiry.findByIdAndUpdate(id, body, { new: true });
    if (!inquiry) return NextResponse.json({ success: false, error: 'Inquiry not found' }, { status: 404 });
    return NextResponse.json({ success: true, data: inquiry });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    await Inquiry.findByIdAndDelete(id);
    return NextResponse.json({ success: true, data: {} });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
