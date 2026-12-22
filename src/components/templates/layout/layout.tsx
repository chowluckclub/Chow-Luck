'use client';

import { ReactNode } from 'react';
import { ToastContainer } from 'react-toastify';

import GoogleAnalytics from '@src/components/GoogleAnalytics';
import FloatingContact from '@src/components/shared/floating-icons';
import V2Footer from '../footer/v2_footer';
import Header from '../header';

interface LayoutPropsInterface {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutPropsInterface) => {
  return (
    <>
      <ToastContainer />
      <Header />
      <GoogleAnalytics />
      <div className="pt-[4.75rem] md:pt-[5.5rem]">{children}</div>
      <FloatingContact />
      <V2Footer />
    </>
  );
};
