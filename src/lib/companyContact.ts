export const COMPANY_ADDRESS = '2/138 Hurstmere Road, Takapuna, Auckland, 0622, New Zealand';
export const COMPANY_PHONE = '+64 27 483 0668';
export const COMPANY_PHONE_TEL = '+64274830668';
export const COMPANY_EMAIL = 'info@chowluckclub.com';

const companyPhonePattern = () => /(?:\+64[\s-]?|0)27[\s-]?483[\s-]?0668/g;
const companyEmailPattern = () => /[A-Z0-9._%+-]+@chowluckclub\.com/gi;

export const rewriteCompanyContactText = (value: string) =>
  value
    .replaceAll('9 Huron Street, Takapuna, Auckland 0622', COMPANY_ADDRESS)
    .replace(companyPhonePattern(), COMPANY_PHONE)
    .replace(companyEmailPattern(), COMPANY_EMAIL);

export const rewriteCompanyContactUri = (value: string) => {
  const rewrittenEmail = value.replace(companyEmailPattern(), COMPANY_EMAIL);

  if (/^tel:/i.test(rewrittenEmail) && companyPhonePattern().test(rewrittenEmail)) {
    return `tel:${COMPANY_PHONE_TEL}`;
  }

  return rewrittenEmail;
};

export const rewriteCompanyContactDocument = (node: unknown): unknown => {
  if (Array.isArray(node)) return node.map(rewriteCompanyContactDocument);
  if (!node || typeof node !== 'object') return node;

  const current = node as Record<string, unknown>;
  const next: Record<string, unknown> = { ...current };

  if (typeof current.value === 'string') {
    next.value = rewriteCompanyContactText(current.value);
  }

  if (current.data && typeof current.data === 'object') {
    const data = { ...(current.data as Record<string, unknown>) };
    if (typeof data.uri === 'string') {
      data.uri = rewriteCompanyContactUri(data.uri);
    }
    next.data = data;
  }

  if (Array.isArray(current.content)) {
    next.content = current.content.map(rewriteCompanyContactDocument);
  }

  return next;
};
