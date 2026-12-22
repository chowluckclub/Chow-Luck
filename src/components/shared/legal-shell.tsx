'use client';

import { ReactNode } from 'react';
import styled from 'styled-components';

export const LegalContainer = styled.div`
  max-width: 800px;
  margin: 40px auto 50px;
  padding: 32px 28px;
  border-radius: 24px;
  background: #ffffff;
  box-shadow: 0 8px 24px rgba(59, 35, 19, 0.08);
  color: #3b2313;
  font-family: var(--font-urbanist), ui-sans-serif, system-ui, sans-serif;
`;

export const LegalTitle = styled.h1`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 30px;
  color: #3b2313;
  font-weight: 700;
`;

export const LegalParagraph = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 20px;
  color: #5c4538;
`;

export const LegalQnASection = styled.div`
  margin: 20px 0;
`;

export const LegalQuestion = styled.h3`
  font-size: 1.3rem;
  color: #603813;
  margin: 15px 0;
  font-weight: 600;
`;

export const LegalAnswer = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  margin-left: 20px;
  margin-bottom: 10px;
  color: #5c4538;
`;

export const LegalEmailLink = styled.a`
  color: #603813;
  text-decoration: none;
  font-weight: 600;

  &:hover {
    text-decoration: underline;
  }
`;

export function LegalShell({ children }: { children: ReactNode }) {
  return <LegalContainer className="navMargin">{children}</LegalContainer>;
}
