import { NextResponse } from 'next/server';
import dbConnect from '@/src/lib/dbConnect';
import Review from '@/src/models/Review';
import Product from '@/src/models/Product';

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    const body = await request.json();
    
    const review = await Review.findByIdAndUpdate(id, body, { new: true });
    
    if (!review) {
      return NextResponse.json({ success: false, error: 'Review not found' }, { status: 404 });
    }

    // If review was just approved, update product average rating
    if (body.isApproved === true) {
      const allApprovedReviews = await Review.find({ productId: review.productId, isApproved: true });
      const avgRating = allApprovedReviews.reduce((acc, curr) => acc + curr.rating, 0) / allApprovedReviews.length;
      
      await Product.findByIdAndUpdate(review.productId, {
        rating: avgRating,
        reviews: allApprovedReviews.length
      });
    }

    return NextResponse.json({ success: true, data: review });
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
    await Review.findByIdAndDelete(id);
    return NextResponse.json({ success: true, data: {} });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
