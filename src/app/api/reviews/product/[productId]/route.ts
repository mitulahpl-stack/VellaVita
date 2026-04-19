import { NextResponse } from 'next/server';
import dbConnect from '@/src/lib/dbConnect';
import Review from '@/src/models/Review';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ productId: string }> }
) {
  try {
    await dbConnect();
    const { productId } = await params;
    console.log('API: Fetching reviews for product:', productId);
    const reviews = await Review.find({ productId, isApproved: true })
      .sort({ createdAt: -1 });
    console.log(`API: Found ${reviews.length} approved reviews for ${productId}`);
    return NextResponse.json({ success: true, data: reviews });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
