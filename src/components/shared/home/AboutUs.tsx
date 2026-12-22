import { ReferenceComponentAboutUsFragment } from '@src/lib/__generated/sdk';
import Link from 'next/link';
import { CtfRichText } from '@src/components/features/contentful';
import { CtfImage } from '@src/components/features/contentful';

interface props {
  content: ReferenceComponentAboutUsFragment;
}

const AboutUs = (props: props) => {
  const content = props.content;
  return (
    <div className="grid items-center gap-10 rounded-3xl bg-white p-6 shadow-sm lg:grid-cols-2 lg:p-10">
      <div>
        <span className="clc-chip">About</span>
        <h2 className="mt-4 text-3xl md:text-4xl">{content.title}</h2>
        <div className="mt-4">
          <CtfRichText json={content.shortDescription?.json} links={content.shortDescription?.links} />
        </div>
        <Link href="/contact" className="clc-btn mt-6">
          Contact Us
        </Link>
      </div>
      <div className="overflow-hidden rounded-2xl">
        {content.videoUrl ? (
          <div className="relative w-full lg:pt-[56.25%]">
            <iframe
              className="h-[220px] w-full object-cover md:h-full lg:absolute lg:left-0 lg:top-0"
              src={
                content.videoUrl +
                '&mute=1&loop=1&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&playsinline=1'
              }
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen={false}
              referrerPolicy="strict-origin-when-cross-origin"
              title="YouTube video player"
            />
          </div>
        ) : content.image ? (
          <CtfImage
            nextImageProps={{
              className: 'h-full w-full object-cover',
            }}
            {...content.image}
          />
        ) : null}
      </div>
    </div>
  );
};

export default AboutUs;
