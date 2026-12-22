import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { CtfImage, CtfRichText } from '@src/components/features/contentful';
import { Container } from '@src/components/shared/container';
import facebook from '@src/components/templates/footer/facebook.png';
import instagram from '@src/components/templates/footer/instagram.png';
import { getContentfulContext } from '@src/lib/contentful';
import { seoToMetadata } from '@src/lib/seo';

export const revalidate = 86400;

export async function generateMetadata() {
  const { gqlClient, locale, preview } = await getContentfulContext();
  const landingPageData = await gqlClient.pageLanding({ locale, preview });
  const page = landingPageData.pageLandingCollection?.items[0];
  return seoToMetadata(page?.seoFields, '/app');
}

export default async function AppPage() {
  const { gqlClient, locale, preview } = await getContentfulContext();
  const landingPageData = await gqlClient.pageLanding({ locale, preview });
  const page = landingPageData.pageLandingCollection?.items[0];
  const app = page?.app;

  if (!page || !app) {
    notFound();
  }

  return (
    <Container className="my-8 md:mb-10 lg:mb-16">
      <div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
            <CtfImage
              nextImageProps={{
                className: 'w-[30rem] rounded-xl sm:w-[57rem] md:-ml-4 lg:-ml-0',
              }}
              {...app.sideImage}
            />
            <div className="lg:max-w-lg">
              <p className="text-[#0C141C] text-pretty text-4xl font-semibold tracking-tight sm:text-5xl">
                ChowLuckCard
              </p>
              <p className=" text-yellow-600 text-lg/8">
                <span className="text-[#FEAB01]">Powered by</span> Chow Luck Club
              </p>
              <div className="my-2">
                <CtfRichText json={app.description?.json} links={app.description?.links} />
              </div>
              <div className="text-base/6.5 text-gray-600 mt-3 max-w-xl space-y-8 lg:max-w-none">
                <div className="relative items-center justify-between">
                  <div className="flex flex-col text-gray-900 font-semibold">
                    Click the icons below to discover more about our restaurant partners, their
                    exciting deals, and ongoing special promotions.
                    <div className="flex gap-x-2 mt-3">
                      <Link href="https://www.facebook.com/chowluckclub">
                        <Image src={facebook} width={25} height={25} alt="facebook" />
                      </Link>
                      <Link href="https://www.instagram.com/chowluckclub">
                        <Image src={instagram} width={25} height={25} alt="instagram" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-gray-600 mt-4 flex max-w-xl flex-col items-center space-y-6 lg:max-w-none lg:flex-row lg:space-x-6 lg:space-y-0">
                {app.appleAppUrl && app.androidAppUrl && (
                  <>
                    <Link href={app.appleAppUrl}>
                      <CtfImage
                        nextImageProps={{
                          className: 'h-40 w-60 object-contain',
                        }}
                        {...app.appleIcon}
                      />
                    </Link>
                    <Link href={app.androidAppUrl}>
                      <CtfImage
                        nextImageProps={{
                          className: 'h-40 w-60 object-contain',
                        }}
                        {...app.androidAppIcon}
                      />
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
