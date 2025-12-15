import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY || 're_123456789');

export const sendOrderConfirmationEmail = async (email: string, orderId: string, amount: number) => {
  if (!process.env.RESEND_API_KEY) {
    console.log(`[MOCK EMAIL] To: ${email}, Subject: Order Confirmation for #${orderId}, Amount: ${amount}`);
    return { success: true, id: 'mock_id' };
  }

  try {
    const data = await resend.emails.send({
      from: 'Zylumine Store <onboarding@resend.dev>',
      to: email,
      subject: `Order Confirmation #${orderId}`,
      html: `
        <h1>Thank you for your order!</h1>
        <p>Your order #${orderId} has been confirmed.</p>
        <p>Total Amount: ₦${amount.toLocaleString()}</p>
        <p>We will notify you when your order ships.</p>
      `,
    });

    return { success: true, data };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error };
  }
};
