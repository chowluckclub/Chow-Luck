import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  return handleRevalidate(req);
}

export async function GET(req: NextRequest) {
  return handleRevalidate(req);
}

async function handleRevalidate(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get('secret');
  if (secret !== process.env.CONTENTFUL_REVALIDATE_SECRET) {
    return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const fieldSlug = body?.fields?.slug;
    const resolvedFieldSlug =
      typeof fieldSlug === 'string'
        ? fieldSlug
        : fieldSlug && typeof fieldSlug === 'object'
          ? Object.values(fieldSlug)[0]
          : undefined;
    const slug = body?.slug || req.nextUrl.searchParams.get('slug') || resolvedFieldSlug;

    if (slug) {
      revalidatePath(`/${slug}`);
      revalidatePath('/food');
      revalidatePath('/lifestyle');
      revalidatePath('/');
    } else {
      revalidatePath('/');
      revalidatePath('/food');
      revalidatePath('/lifestyle');
    }

    return NextResponse.json({ revalidated: true });
  } catch {
    return new NextResponse('Error revalidating', { status: 500 });
  }
}
