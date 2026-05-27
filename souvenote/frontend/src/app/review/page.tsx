'use client';

import Link from 'next/link';
import { Poppins, Cormorant_Garamond } from 'next/font/google';

const poppins = Poppins({ weight: ['200', '400', '600'], subsets: ['latin'], display: 'swap' });
const cormorant = Cormorant_Garamond({ weight: ['300', '400'], subsets: ['latin'], display: 'swap' });

export default function ReviewPage() {
  return (
    <main
      className="min-h-screen flex items-center justify-center px-4 pb-20 pt-28 font-sans"
      style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      <div className="text-center max-w-md">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{ background: 'var(--bg-cream)', border: '1px solid rgba(183,110,121,0.2)' }}
        >
          <svg
            width="28"
            height="28"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
            style={{ color: 'var(--accent-bronze)' }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className={`${cormorant.className} italic text-2xl font-light mb-3`} style={{ color: 'var(--text-primary)' }}>
          Review your card
        </h1>
        <p className={`${poppins.className} font-extralight text-sm leading-relaxed mb-8`} style={{ color: 'var(--text-secondary)' }}>
          Your personalized card details are ready to review. Checkout and delivery steps can connect here when the backend is ready.
        </p>
        <div className="flex justify-center gap-3">
          <Link href="/cards" className="btn-dark-secondary inline-block px-6 py-3 rounded-md text-sm font-medium">
            Back to cards
          </Link>
          <Link href="/pricing" className="btn-dark-primary inline-block px-6 py-3 rounded-md text-sm font-medium">
            View pricing
          </Link>
        </div>
      </div>
    </main>
  );
}
