import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({ message: 'Subscription is handled by the Mailchimp embed form.' }, { status: 501 });
}

export async function GET() {
  return NextResponse.json({ message: 'Method not allowed' }, { status: 405 });
}
