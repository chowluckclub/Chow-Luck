import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  const { name, email, message } = await req.json();

  const transporter = nodemailer.createTransport({
    host: 'smtp.mailersend.net',
    port: 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER || 'MS_Cx5QIm@trial-x2p0347jq0k4zdrn.mlsender.net',
      pass: process.env.SMTP_PASS || 'IIWSYjXjE6kfIR43',
    },
  });

  const mailOptions = {
    from: process.env.SMTP_FROM || 'MS_Cx5QIm@trial-x2p0347jq0k4zdrn.mlsender.net',
    to: 'info@chowluckclub.com',
    subject: `Contact form submission from ${name}`,
    text: message,
    html: `<p>Name: ${name}</p><p>Email: ${email}</p><p>Message: ${message}</p>`,
  };

  try {
    await transporter.sendMail(mailOptions);
    return NextResponse.json({ message: 'Form submitted successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json({ message: 'Failed to send email' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ message: 'Method not allowed' }, { status: 405, headers: { Allow: 'POST' } });
}
