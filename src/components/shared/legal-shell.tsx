'use client';

import { ReactNode } from 'react';
import styled from 'styled-components';

export const LegalContainer = styled.div`
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
  padding: 30px 40px;
  border-radius: 12px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  color: #e0e0e0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  margin-bottom: 50px;
`;

export const LegalTitle = styled.h1`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 30px;
  color: var(--color-primary);
  font-weight: 700;
`;

export const LegalParagraph = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 20px;
`;

export const LegalQnASection = styled.div`
  margin: 20px 0;
`;

export const LegalQuestion = styled.h3`
  font-size: 1.3rem;
  color: var(--color-primary);
  margin: 15px 0;
  font-weight: 600;
`;

export const LegalAnswer = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  margin-left: 20px;
  margin-bottom: 10px;
`;

export const LegalEmailLink = styled.a`
  color: var(--color-primary);
  text-decoration: none;
  font-weight: 600;

  &:hover {
    text-decoration: underline;
  }
`;

export function LegalShell({ children }: { children: ReactNode }) {
  return <LegalContainer className="navMargin">{children}</LegalContainer>;
}
