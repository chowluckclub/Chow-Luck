import { draftMode } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

import { previewClient } from '@src/lib/client';

export async function GET(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get('secret');
  const slug = req.nextUrl.searchParams.get('slug');
  const locale = req.nextUrl.searchParams.get('locale') || 'en-US';

  if (secret !== process.env.CONTENTFUL_PREVIEW_SECRET) {
    return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
  }

  const draft = await draftMode();

  if (slug) {
    try {
      const blogPageData = await previewClient.pageBlogPost({
        slug,
        locale,
        preview: true,
      });
      const blogPost = blogPageData.pageBlogPostCollection?.items[0];
      if (!blogPost) {
        throw Error();
      }
      draft.enable();
      return NextResponse.redirect(new URL(`/${blogPost.slug}`, req.url));
    } catch {
      return NextResponse.json({ message: 'Invalid slug' }, { status: 401 });
    }
  }

  try {
    const landingPageData = await previewClient.pageLanding({
      locale,
      preview: true,
    });
    if (!landingPageData) {
      throw Error();
    }
    draft.enable();
    return NextResponse.redirect(new URL('/', req.url));
  } catch {
    return NextResponse.json({ message: 'Page not found' }, { status: 401 });
  }
}
