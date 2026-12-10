import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1 py-[140px] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <span className="font-mono text-[11px] text-[var(--accent)] tracking-[0.10em] uppercase border border-[var(--accent)] py-1.5 px-2.5 rounded inline-block mb-8">404</span>
          <h1 className="text-[clamp(48px,8vw,120px)] leading-[0.92] tracking-[-0.045em] font-medium max-w-[900px]">
            This page <span className="font-serif italic font-light">isn&apos;t</span> on the site.
          </h1>
          <p className="text-[18px] leading-[1.5] text-[var(--ink-2)] max-w-[480px] mt-8">
            The studio homepage is still there, with the products and how to write to us.
          </p>
          <Link className="inline-flex items-center justify-center gap-2.5 mt-8 px-[18px] py-[11px] rounded-lg text-[14px] font-medium tracking-[-0.005em] transition-all bg-[var(--accent)] text-[var(--bg)] border border-[var(--accent)] hover:-translate-y-[1px] hover:shadow-[0_8px_24px_-8px_var(--accent)]" href="/">
            Back to Zeroknow <span className="font-mono">→</span>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
