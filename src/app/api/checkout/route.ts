import { NextResponse } from "next/server";
import { sendOrderConfirmationEmail } from "@/lib/mail";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, items, total, paymentReference } = body;

    // Here you would normally save the order to the database (Prisma)
    // const order = await prisma.order.create(...)
    
    // Send confirmation email
    const emailResult = await sendOrderConfirmationEmail(email, paymentReference, total);

    return NextResponse.json({ 
        success: true, 
        orderId: paymentReference,
        emailSent: emailResult.success 
    });
  } catch (error) {
    console.error("Order creation error:", error);
    return NextResponse.json({ success: false, error: "Failed to create order" }, { status: 500 });
  }
}
