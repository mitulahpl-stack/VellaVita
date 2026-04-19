import { NextResponse } from 'next/server';
import dbConnect from '@/src/lib/dbConnect';
import Product from '@/src/models/Product';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    
    // Get the current product to find its category
    const currentProduct = await Product.findById(id);
    if (!currentProduct) {
      return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
    }

    // Find related products in the same category, excluding the current one
    const relatedProducts = await Product.find({
      category: currentProduct.category,
      _id: { $ne: id },
      isSoldOut: false // Optionally only show available products
    })
    .limit(4)
    .sort({ createdAt: -1 });

    // If categories don't yield enough results, fill with others
    if (relatedProducts.length < 4) {
      const moreProducts = await Product.find({
        _id: { $ne: id, $nin: relatedProducts.map(p => p._id) },
        isSoldOut: false
      })
      .limit(4 - relatedProducts.length);
      relatedProducts.push(...moreProducts);
    }

    return NextResponse.json({ success: true, data: relatedProducts });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
