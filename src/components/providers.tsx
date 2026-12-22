'use client';

import { ContentfulLivePreviewProvider } from '@contentful/live-preview/react';
import { ReactNode } from 'react';

export function Providers({
  children,
  previewActive,
}: {
  children: ReactNode;
  previewActive?: boolean;
}) {
  return (
    <ContentfulLivePreviewProvider
      enableInspectorMode={!!previewActive}
      enableLiveUpdates={!!previewActive}
      locale="en-US">
      {children}
    </ContentfulLivePreviewProvider>
  );
}
