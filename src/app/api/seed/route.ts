import { NextResponse } from 'next/server';
import dbConnect from '@/src/lib/dbConnect';
import Product from '@/src/models/Product';
import Testimonial from '@/src/models/Testimonial';
import Review from '@/src/models/Review';
import { products, reviews as dummyTestimonials } from '@/src/lib/mockData';

export async function POST() {
  try {
    await dbConnect();
    
    // Clear existing products and testimonials
    await Product.deleteMany({});
    await Testimonial.deleteMany({});
    
    // Seed Products
    const productsToSeed = products.map(({ id, image, ...rest }: any) => ({
      ...rest,
      media: [{ url: image, type: 'image' }],
      rating: rest.rating || 0,
      reviews: rest.reviews || 0,
      isSoldOut: false
    }));

    const seededProducts = await Product.insertMany(productsToSeed);
    
    // Seed Testimonials
    const testimonialsToSeed = dummyTestimonials.map((t: any, idx: number) => ({
      name: t.name,
      role: t.location || 'Connoisseur',
      content: t.quote,
      rating: t.rating,
      image: t.avatar || '',
      order: idx,
      isActive: true
    }));

    const seededTestimonials = await Testimonial.insertMany(testimonialsToSeed);

    // Seed Sample Reviews for Products
    const reviewsToSeed = seededProducts.map((product) => ({
      productId: product._id,
      userName: 'Aroma Connoisseur',
      userEmail: 'connoisseur@vellavita.com',
      rating: 5,
      comment: `The olfactory experience of ${product.name} is truly unparalleled. A masterpiece of scent architecture.`,
      isApproved: true,
      adminReply: 'We are delighted that this scent resonated with you.',
      createdAt: new Date()
    }));

    await Review.deleteMany({});
    const seededReviews = await Review.insertMany(reviewsToSeed);

    // Update Product counts
    for (const product of seededProducts) {
      await Product.findByIdAndUpdate(product._id, {
        rating: 5,
        reviews: 1
      });
    }

    return NextResponse.json({ 
      success: true, 
      message: `Database seeded successfully`,
      summary: {
        products: seededProducts.length,
        testimonials: seededTestimonials.length,
        reviews: seededReviews.length
      }
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
