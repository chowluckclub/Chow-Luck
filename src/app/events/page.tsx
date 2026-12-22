import { notFound } from 'next/navigation';

import { CtfImage } from '@src/components/features/contentful';
import NoData from '@src/components/features/noData';
import { Container } from '@src/components/shared/container';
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
      <Container className="navMargin flex flex-col items-center">
        <h1>Upcoming Events</h1>
      </Container>
      <Container className="my-8 md:mb-10 lg:mb-16">
        {events.length > 0 ? (
          <div className="grid grid-cols-12 gap-5">
            {events.filter(Boolean).map((item, index: number) => (
              <div
                key={index}
                className="rounded-lg flex flex-col md:flex-row gap-8 p-2 lg:p-8 col-span-12 shadow-md border border-gray300">
                <div className="rounded-xl overflow-hidden">
                  {item.thumbnail && (
                    <CtfImage
                      nextImageProps={{ className: 'w-auto md:w-[400px] h-auto md:h-[500px] object-cover' }}
                      {...item.thumbnail}
                    />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex flex-col justify-center h-full gap-y-3">
                    <h2 className="text-[35px] font-bold text-gray-800 mb-2">{item.title}</h2>
                    <div className="text-[25px] text-[#FEAB01] rounded-bl-lg font-bold">{item.amount}</div>
                    <p className="text-gray600 mb-3 line-clamp-3 md:line-clamp-6">{item.description}</p>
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
                        className="bg-[#FEAB01] text-colorWhite font-medium py-4 px-5 rounded hover:bg-red-600 text-center cursor-pointer w-fit">
                        {item.eventCta ? item.eventCta : 'Buy Now'}
                      </a>
                      {item.googleMapUrl && (
                        <a
                          href={item.googleMapUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="bg-[#FEAB01] text-colorWhite font-medium py-4 px-5 rounded hover:bg-red-600 text-center cursor-pointer w-fit">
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
