'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function NotFoundPage() {
  const router = useRouter();

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <Image src="/brand/logo-mark.png" alt="Chow Luck Club" width={96} height={100} className="h-20 w-auto" />
      <h1 className="mt-6">Page not found</h1>
      <p className="mt-3 max-w-lg text-gray600">
        That page is not on the menu. It may have moved, or the link is out of date.
      </p>
      <button type="button" onClick={() => router.push('/')} className="clc-btn mt-6">
        Back to home
      </button>
    </div>
  );
}
