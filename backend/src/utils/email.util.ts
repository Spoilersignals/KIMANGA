import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export const sendEmail = async (to: string, subject: string, html: string) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject,
      html,
    });
    console.log(`✅ Email sent to ${to}`);
  } catch (error) {
    console.error('❌ Email error:', error);
  }
};

export const sendOrderConfirmation = async (email: string, orderDetails: any) => {
  const html = `
    <h1>Order Confirmation</h1>
    <p>Thank you for your order!</p>
    <p><strong>Order ID:</strong> ${orderDetails.id}</p>
    <p><strong>Total:</strong> $${orderDetails.totalPrice}</p>
    <p>We'll notify you when your order is ready for production.</p>
  `;
  await sendEmail(email, 'Order Confirmation', html);
};

export const sendVerificationEmail = async (email: string, name: string, code: string) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: #4F46E5;">Welcome to KIMANGA!</h1>
      <p>Hi ${name},</p>
      <p>Thank you for registering with us. Please use the verification code below to activate your account.</p>
      <div style="margin: 30px 0; text-align: center;">
        <div style="background-color: #F3F4F6; padding: 20px; border-radius: 8px; display: inline-block;">
          <span style="font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #4F46E5;">
            ${code}
          </span>
        </div>
      </div>
      <p>Enter this code in the registration page to complete your account setup.</p>
      <p style="color: #6B7280; font-size: 14px; margin-top: 30px;">
        This code will expire in 15 minutes. If you didn't create an account, please ignore this email.
      </p>
    </div>
  `;
  
  await sendEmail(email, 'Your Verification Code', html);
};
