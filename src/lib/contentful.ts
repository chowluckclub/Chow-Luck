import { draftMode } from 'next/headers';

import { client, previewClient } from '@src/lib/client';
import { DEFAULT_LOCALE } from '@src/lib/constants';

export async function getContentfulContext() {
  const { isEnabled } = await draftMode();

  return {
    preview: isEnabled,
    locale: DEFAULT_LOCALE,
    gqlClient: isEnabled ? previewClient : client,
  };
}
