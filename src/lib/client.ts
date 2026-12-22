import { GraphQLClient } from 'graphql-request';

import { getSdk } from '@src/lib/__generated/sdk';

const spaceId = process.env.NEXT_PUBLIC_CONTENTFUL_SPACE_ID;
const endpointOverride = process.env.CONTENTFUL_GRAPHQL_ENDPOINT;
export const endpoint =
  endpointOverride || `https://graphql.contentful.com/content/v1/spaces/${spaceId}`;

const CONTENTFUL_ACCESS_TOKEN =
  process.env.NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN || process.env.CONTENTFUL_ACCESS_TOKEN;
const CONTENTFUL_PREVIEW_TOKEN =
  process.env.NEXT_PUBLIC_CONTENTFUL_PREVIEW_ACCESS_TOKEN ||
  process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN;

if (!CONTENTFUL_ACCESS_TOKEN) {
  console.warn('Warning: CONTENTFUL_ACCESS_TOKEN is not defined in environment variables');
}

let requestCount = 0;
const requestLog: Array<{ timestamp: Date; query: string; stack?: string }> = [];

const requestMiddleware = (request: any) => {
  requestCount++;
  const timestamp = new Date();
  const stack = new Error().stack;

  requestLog.push({
    timestamp,
    query: request.body || 'unknown',
    stack,
  });

  return request;
};

const graphQlClient = new GraphQLClient(endpoint, {
  headers: {
    Authorization: `Bearer ${CONTENTFUL_ACCESS_TOKEN}`,
  },
  requestMiddleware,
});

const previewGraphQlClient = new GraphQLClient(endpoint, {
  headers: {
    Authorization: `Bearer ${CONTENTFUL_PREVIEW_TOKEN}`,
  },
  requestMiddleware,
});

export const client = getSdk(graphQlClient);
export const previewClient = getSdk(previewGraphQlClient);

export const getRequestStats = () => ({
  totalRequests: requestCount,
  requests: requestLog,
  lastRequest: requestLog[requestLog.length - 1],
});
