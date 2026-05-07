import React from 'react';

const Chip = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em] py-[7px] px-3 border border-[var(--line-2)] rounded-full text-[var(--ink-2)]">
    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shadow-[0_0_0_3px_rgba(212,255,61,0.13),0_0_12px_var(--accent)]"></span>
    {children}
  </span>
);

export const Header = () => {
  return (
    <>
      {/* ============ TICKER ============ */}
      <div className="border-b border-[var(--line)] overflow-hidden bg-[var(--bg)] h-9 flex items-center" aria-hidden="true">
        <div className="flex gap-12 whitespace-nowrap animate-tick font-mono text-[11.5px] text-[var(--ink-2)] tracking-[0.04em]">
          {[1, 2].map((i) => (
            <span key={i} className="inline-flex items-center gap-12">
              <i className="not-italic text-[var(--accent)] mr-12">◆</i> AES-256-GCM ENCRYPTION <i className="not-italic text-[var(--accent)] mr-12">◆</i> SHAMIR SECRET SHARING <i className="not-italic text-[var(--accent)] mr-12">◆</i> DPDP ACT 2023 COMPLIANT <i className="not-italic text-[var(--accent)] mr-12">◆</i> 9 INDIAN LANGUAGES <i className="not-italic text-[var(--accent)] mr-12">◆</i> MEITY-EMPANELLED HOSTING <i className="not-italic text-[var(--accent)] mr-12">◆</i> ZERO-KNOWLEDGE ARCHITECTURE <i className="not-italic text-[var(--accent)] mr-12">◆</i> BUILT IN INDIA <i className="not-italic text-[var(--accent)] mr-12">◆</i>
            </span>
          ))}
        </div>
      </div>

      {/* ============ NAV ============ */}
      <nav className="sticky top-0 z-60 bg-[rgba(10,11,10,0.82)] backdrop-blur-[14px] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-10 flex items-center justify-between h-[68px]">
          <a className="flex items-center gap-3 font-semibold tracking-[-0.02em] text-[18px]" href="#">
            <img src="/0-logo.png" alt="ZeroKnow" className="w-[32px] h-[32px] object-contain" />
            <div className="flex flex-col leading-[1.1]">
              <span>ZeroKnow</span>
              <span className="text-[11px] font-mono text-[var(--muted)] uppercase tracking-[0.08em] font-medium">Technologies</span>
            </div>
          </a>
          <div className="hidden lg:flex gap-1 text-[14px]">
            <a href="#build" className="px-3.5 py-2 rounded-lg text-[var(--ink-2)] transition-colors hover:bg-[var(--bg-3)] hover:text-[var(--ink)]">Products</a>
            <a href="#audience" className="px-3.5 py-2 rounded-lg text-[var(--ink-2)] transition-colors hover:bg-[var(--bg-3)] hover:text-[var(--ink)]">Built for</a>
            <a href="#tech" className="px-3.5 py-2 rounded-lg text-[var(--ink-2)] transition-colors hover:bg-[var(--bg-3)] hover:text-[var(--ink)]">Technology</a>
            <a href="#infra" className="px-3.5 py-2 rounded-lg text-[var(--ink-2)] transition-colors hover:bg-[var(--bg-3)] hover:text-[var(--ink)]">Infrastructure</a>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="hidden sm:flex"><Chip>Onboarding partners</Chip></span>
            <a className="inline-flex items-center justify-center gap-2.5 px-[18px] py-[11px] rounded-lg text-[14px] font-medium tracking-[-0.005em] transition-all bg-[var(--accent)] text-[var(--bg)] border border-[var(--accent)] hover:-translate-y-[1px] hover:shadow-[0_8px_24px_-8px_var(--accent)]" href="#contact">
              Talk to us <span className="font-mono">↗</span>
            </a>
          </div>
        </div>
      </nav>
    </>
  );
};
