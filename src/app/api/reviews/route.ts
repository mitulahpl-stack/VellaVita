import { NextResponse } from 'next/server';
import dbConnect from '@/src/lib/dbConnect';
import Review from '@/src/models/Review';
import Product from '@/src/models/Product';

// Get all reviews for admin
export async function GET() {
  try {
    await dbConnect();
    const reviews = await Review.find({})
      .populate('productId', 'name')
      .sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: reviews });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// Submit a new review
export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    const review = await Review.create(body);

    // Optional: Recalculate product rating asynchronously here if needed
    
    return NextResponse.json({ success: true, data: review }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
