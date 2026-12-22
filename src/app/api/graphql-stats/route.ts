import { NextResponse } from 'next/server';

import { getRequestStats } from '@src/lib/client';

export async function GET() {
  const stats = getRequestStats();

  return NextResponse.json({
    totalRequests: stats.totalRequests,
    requestsWithTimestamps: stats.requests.map((r, index) => ({
      requestNumber: index + 1,
      timestamp: r.timestamp.toISOString(),
      queryPreview: r.query.slice(0, 200),
      stackTrace: r.stack?.split('\n').slice(0, 5).join('\n'),
    })),
  });
}
