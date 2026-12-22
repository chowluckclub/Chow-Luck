import { LegalContainer, LegalParagraph, LegalTitle } from '@src/components/shared/legal-shell';

export default function AdvertisingPage() {
  return (
    <LegalContainer className="navMargin">
      <LegalTitle>Advertising & Partnership</LegalTitle>
      <LegalParagraph>
        <div>
          <p>What can we do for you?</p>
          <ul className="mt-3">
            <li>Increase your business</li>
            <li>Find your niche</li>
            <li>Create brand awareness</li>
            <li>Content marketing</li>
          </ul>
          <p className="mt-2">
            We work with you to grow your business and tell your stories. Your goal is our goal.
          </p>
        </div>
      </LegalParagraph>
    </LegalContainer>
  );
}
