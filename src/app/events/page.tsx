import { notFound } from 'next/navigation';

import { CtfImage } from '@src/components/features/contentful';
import NoData from '@src/components/features/noData';
import { Container } from '@src/components/shared/container';
import { rewriteCompanyContactText } from '@src/lib/companyContact';
import { getContentfulContext } from '@src/lib/contentful';
import { seoToMetadata } from '@src/lib/seo';

export const revalidate = 86400;

export async function generateMetadata() {
  const { gqlClient, locale, preview } = await getContentfulContext();
  const landingPageData = await gqlClient.pageLanding({ locale, preview });
  const page = landingPageData.pageLandingCollection?.items[0];
  return seoToMetadata(page?.seoFields, '/events');
}

export default async function EventsPage() {
  const { gqlClient, locale, preview } = await getContentfulContext();
  const landingPageData = await gqlClient.pageLanding({ locale, preview });
  const page = landingPageData.pageLandingCollection?.items[0];
  const eventsData = await gqlClient.pageEventsCollection({ locale, preview });
  const events = eventsData.pageEventCollection?.items || [];

  if (!page) {
    notFound();
  }

  return (
    <>
      <Container className="pt-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="clc-chip mb-4">What&apos;s on</p>
          <h1>Upcoming Events</h1>
        </div>
      </Container>
      <Container className="my-10 md:mb-16">
        {events.length > 0 ? (
          <div className="grid grid-cols-12 gap-5">
            {events.filter(Boolean).map((item, index: number) => (
              <div
                key={index}
                className="col-span-12 flex flex-col gap-8 rounded-3xl bg-white p-4 shadow-sm md:flex-row lg:p-8">
                <div className="overflow-hidden rounded-2xl">
                  {item.thumbnail && (
                    <CtfImage
                      nextImageProps={{ className: 'h-auto w-full object-cover md:h-[420px] md:w-[360px]' }}
                      {...item.thumbnail}
                    />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex h-full flex-col justify-center gap-y-3">
                    <h2 className="mb-2 text-3xl font-bold text-ink">{item.title}</h2>
                    <div className="text-2xl font-bold text-brand">{item.amount}</div>
                    <p className="text-gray600 mb-3 line-clamp-3 md:line-clamp-6">
                      {item.description ? rewriteCompanyContactText(item.description) : null}
                    </p>
                    {item.location && (
                      <div className="text-lg">
                        <span className="font-bold">Location: </span>
                        <span>{item.location}</span>
                      </div>
                    )}
                    {item.date && (
                      <div className="text-lg">
                        <span className="font-bold">Date: </span>
                        <span>{item.date}</span>
                      </div>
                    )}
                    {item.time && (
                      <div className="text-lg">
                        <span className="font-bold">Time: </span>
                        <span>{item.time}</span>
                      </div>
                    )}
                    <div className="flex gap-3">
                      <a
                        href={item.buttonLink ? item.buttonLink : '#'}
                        className="clc-btn">
                        {item.eventCta ? item.eventCta : 'Buy Now'}
                      </a>
                      {item.googleMapUrl && (
                        <a
                          href={item.googleMapUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="clc-btn-dark">
                          Get Direction
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <NoData text="There are no events at the moment." />
        )}
      </Container>
    </>
  );
}
