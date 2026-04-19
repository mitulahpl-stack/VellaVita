import { NextResponse } from 'next/server';
import dbConnect from '@/src/lib/dbConnect';
import Order from '@/src/models/Order';
import Coupon from '@/src/models/Coupon';

// Get all orders for admin
export async function GET() {
  try {
    await dbConnect();
    const orders = await Order.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: orders });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// Place a new order
export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    
    // Generate order number (VITA-timestamp-rand)
    const orderNumber = `VITA-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    
    const orderData = {
      ...body,
      orderNumber,
      status: 'pending',
      paymentStatus: 'pending',
    };

    const order = await Order.create(orderData);

    // If a coupon was used, increment usage count
    if (body.couponCode) {
      await Coupon.findOneAndUpdate(
        { code: body.couponCode.toUpperCase() },
        { $inc: { usageCount: 1 } }
      );
    }

    return NextResponse.json({ success: true, data: order }, { status: 201 });
  } catch (error: any) {
    console.error('Order creation failed:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
