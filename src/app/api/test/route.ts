import { NextResponse } from 'next/server';
import dbConnect from '@/src/lib/dbConnect';
import Test from '@/src/models/Test';

export async function GET() {
  try {
    await dbConnect();
    const tests = await Test.find({});
    return NextResponse.json({ success: true, data: tests });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    const test = await Test.create(body);
    return NextResponse.json({ success: true, data: test }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
