'use client';

import { useState } from 'react';
import Modal from './mobileNavModal';

export default function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="rounded-full p-2 text-ink hover:bg-white"
        onClick={() => setIsOpen(open => !open)}
        aria-label="Open menu">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>
      {isOpen ? <Modal closeModal={() => setIsOpen(false)} /> : null}
    </div>
  );
}
