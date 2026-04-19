import dbConnect from './src/lib/dbConnect';
import Review from './src/models/Review';
import Product from './src/models/Product';
import mongoose from 'mongoose';

async function seedReviews() {
  await dbConnect();
  
  const products = await Product.find({});
  console.log(`Found ${products.length} products to review.`);

  for (const product of products) {
    // Check if it already has approved reviews
    const existing = await Review.findOne({ productId: product._id, isApproved: true });
    if (!existing) {
      await Review.create({
        productId: product._id,
        userName: 'Aroma Connoisseur',
        userEmail: 'connoisseur@vellavita.com',
        rating: 5,
        comment: `The olfactory experience of ${product.name} is truly unparalleled. A masterpiece of scent architecture.`,
        isApproved: true,
        adminReply: 'We are delighted that this scent resonated with you.'
      });
      console.log(`Created review for ${product.name}`);
      
      // Update product rating
      await Product.findByIdAndUpdate(product._id, {
        rating: 5,
        reviews: 1
      });
    }
  }
  
  console.log('Seeding completed.');
  process.exit(0);
}

seedReviews();
