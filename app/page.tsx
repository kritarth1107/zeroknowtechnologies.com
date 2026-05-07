'use client';
import React, { useState, useMemo } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

// Reusable components for consistency and cleaner code
const Eyebrow = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <span className={`font-mono text-[11px] tracking-[0.06em] uppercase text-[var(--muted)] inline-flex items-center gap-2 ${className}`}>
    <span className="w-1.5 h-1.5 bg-[var(--accent)] rounded-full"></span>
    {children}
  </span>
);

export default function App() {
  // Live encryption logic converted to a React useMemo hook
  const [encInput, setEncInput] = useState('Patient: R. Kapoor — DOB 12/04/1982\nHb: 11.4 g/dL  •  WBC: 7,200\nNotes: review thyroid panel');

  const encOutput = useMemo(() => {
    const HEX = '0123456789abcdef';
    let acc = '';
    for (let i = 0; i < encInput.length; i++) {
      const c = (encInput.charCodeAt(i) * 73 + i * 17) & 0xff;
      acc += HEX[(c >> 4) & 0xf] + HEX[c & 0xf];
    }
    while (acc.length < 220) acc += HEX[(acc.length * 53) & 0xf];
    return acc.slice(0, 220).match(/.{1,4}/g)?.join(' ') || '';
  }, [encInput]);

  return (
    <>
      {/* Injecting CSS variables and specific animations/fonts */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700;800;900&family=Geist+Mono:wght@400;500;600&family=Fraunces:opsz,wght@9..144,300;9..144,400&display=swap');
        
        :root {
          --bg: #0A0B0A; --bg-2: #111312; --bg-3: #191B1A;
          --ink: #F2F4F0; --ink-2: #C7CAC2; --muted: #7A7E76;
          --line: #F2F4F012; --line-2: #F2F4F022; --line-3: #F2F4F040;
          --accent: #D4FF3D; --warn: #FF7A45;
        }

        body {
          background: var(--bg);
          color: var(--ink);
          font-family: "Geist", "Inter Tight", -apple-system, BlinkMacSystemFont, sans-serif;
          -webkit-font-smoothing: antialiased;
          overflow-x: hidden;
          scroll-behavior: smooth;
        }

        .font-mono { font-family: "Geist Mono", monospace; letter-spacing: -0.01em; }
        .font-serif { font-family: "Fraunces", serif; font-style: italic; font-weight: 300; }
        
        @keyframes tick { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .animate-tick { animation: tick 60s linear infinite; }
        .animate-tick-fast { animation: tick 40s linear infinite; }
        
        @keyframes pulse-custom { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
        .animate-pulse-custom { animation: pulse-custom 1.6s infinite; }

        .hero-grid-bg {
          background-image: linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px);
          background-size: 80px 80px;
          mask-image: linear-gradient(to bottom, black 30%, transparent 100%);
        }

        .text-stroke { -webkit-text-stroke: 1.5px var(--ink); color: transparent; }
        ::selection { background: var(--accent); color: var(--bg); }
      `}} />

      <Header />

      {/* ============ HERO ============ */}
      <header className="relative pt-20 pb-10 border-b border-[var(--line)]">
        <div className="hero-grid-bg absolute inset-0 opacity-60 pointer-events-none"></div>
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 relative">
          <div className="flex gap-3 items-center mb-12">
            <Eyebrow>Privacy-first software · India · since 2025</Eyebrow>
          </div>
          <h1 className="text-[clamp(56px,11vw,184px)] leading-[0.86] tracking-[-0.05em] font-medium ml-[-6px]">
            Privacy is <span className="font-serif italic font-light tracking-[-0.03em]">not</span><br />
            a feature.<br />
            <span className="text-stroke">It's the</span> <span className="text-[var(--accent)]">foundation.</span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 mt-20 items-end">
            <div>
              <p className="text-[22px] leading-[1.4] text-[var(--ink-2)] max-w-[520px] tracking-[-0.015em]">
                Secure, <b className="text-[var(--ink)] font-medium">AI-native software</b> for India's professionals handling sensitive data.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mt-7">
                <a className="inline-flex items-center justify-center gap-2.5 px-[18px] py-[11px] rounded-lg text-[14px] font-medium tracking-[-0.005em] transition-all bg-[var(--accent)] text-[var(--bg)] border border-[var(--accent)] hover:-translate-y-[1px] hover:shadow-[0_8px_24px_-8px_var(--accent)]" href="#build">
                  See the products <span className="font-mono">→</span>
                </a>
                <a className="inline-flex items-center justify-center gap-2.5 px-[18px] py-[11px] rounded-lg text-[14px] font-medium tracking-[-0.005em] transition-colors bg-transparent text-[var(--ink)] border border-[var(--line-3)] hover:bg-[var(--bg-3)]" href="#tech">
                  How it works
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 border-t border-l border-[var(--line-2)]">
              {[
                { k: 'Encryption', v: 'AES-256', s: '-GCM' },
                { k: 'Languages', v: '9', s: 'Indian' },
                { k: 'Architecture', v: 'Zero-', s: 'knowledge', serif: true },
                { k: 'Data residency', v: 'India', s: 'always' }
              ].map((stat, i) => (
                <div key={i} className="p-5 lg:p-6 border-r border-b border-[var(--line-2)] relative">
                  <div className="font-mono text-[10px] text-[var(--muted)] tracking-[0.10em] uppercase mb-2.5">{stat.k}</div>
                  <div className="text-[28px] tracking-[-0.025em] font-medium">
                    {stat.serif ? <>{stat.v}<span className="font-serif lowercase">{stat.s}</span></> : <>{stat.v}<small className="font-mono text-[12px] text-[var(--muted)] font-normal ml-1">{stat.s}</small></>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-24 py-6 border-t border-[var(--line)] flex flex-col lg:flex-row items-start lg:items-center gap-8">
            <span className="font-mono text-[11px] text-[var(--muted)] tracking-[0.12em] uppercase shrink-0">A replacement for ⟶</span>
            <div className="flex gap-2.5 flex-wrap">
              {['WhatsApp client docs', 'Personal Gmail', 'Shared Excel sheets', 'Foreign cloud drives', 'Paper case files', 'USB pen drives'].map((pill, i) => (
                <span key={i} className="px-3.5 py-2 border border-[var(--line-2)] rounded-full font-mono text-[12px] text-[var(--ink-2)] line-through decoration-[var(--warn)] decoration-[1.5px] tracking-[0.02em]">{pill}</span>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ============ PRODUCTS ============ */}
      <section id="build" className="py-[140px] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-6 lg:gap-20 items-start mb-20">
            <div>
              <span className="font-mono text-[11px] text-[var(--accent)] tracking-[0.10em] uppercase border border-[var(--accent)] py-1.5 px-2.5 rounded inline-block mb-6">02 / Products</span>
              <div className="font-mono text-[13px] text-[var(--muted)] tracking-[0.04em] pt-4">[ four products / one foundation ]</div>
            </div>
            <h2 className="text-[clamp(40px,5.6vw,84px)] leading-[0.96] tracking-[-0.04em] font-medium max-w-[1100px]">
              Four <span className="font-serif italic font-light">surfaces</span>.<br />
              One <span className="text-[var(--accent)]">discipline</span>.
            </h2>
          </div>

          <div className="grid grid-cols-12 gap-4">
            {/* Feature Card */}
            <article className="col-span-12 bg-transparent border border-[var(--line)] rounded-[18px] grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] overflow-hidden group">
              <div className="p-8 lg:p-12 pb-14">
                <div className="flex justify-between items-start mb-8">
                  <span className="font-mono text-[12px] text-[var(--muted)] tracking-[0.08em]">[ 01 — DOC INTEL ]</span>
                  <div className="w-[38px] h-[38px] border border-[var(--line-2)] rounded-full grid place-items-center text-[var(--ink-2)] font-mono transition-all duration-200 group-hover:bg-[var(--accent)] group-hover:text-[var(--bg)] group-hover:border-[var(--accent)] group-hover:-rotate-45">↗</div>
                </div>
                <h3 className="text-[34px] lg:text-[48px] max-w-[480px] mb-4.5 tracking-[-0.03em] font-medium leading-[1.05]">Document intelligence that actually understands India.</h3>
                <p className="text-[17px] max-w-[520px] leading-[1.55] text-[var(--ink-2)]">AI that understands Indian document formats. Hindi + English search. Secured by device-side encryption before it ever touches our servers.</p>
                <div className="flex flex-wrap gap-2 mt-6">
                  {['9 regional languages', 'Hindi + English search', 'Handwritten OCR', 'GST · ITR · medical · legal'].map(tag => (
                    <span key={tag} className="font-mono text-[11px] tracking-[0.02em] py-1 px-2.5 bg-[var(--bg-3)] rounded text-[var(--ink-2)]">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="bg-[var(--bg-3)] border-t lg:border-t-0 lg:border-l border-[var(--line)] relative grid place-items-center p-8 lg:p-12 min-h-[420px]">
                <div className="w-full max-w-[420px] font-mono">
                  <div className="text-[10px] text-[var(--muted)] tracking-[0.10em] uppercase mb-2.5">// your device</div>
                  <textarea
                    className="w-full bg-[var(--bg)] border border-[var(--line-2)] rounded-lg text-[var(--ink)] font-inherit text-[13px] p-3.5 resize-none h-[84px] outline-none leading-[1.4] focus:border-[var(--accent)]"
                    spellCheck="false"
                    value={encInput}
                    onChange={(e) => setEncInput(e.target.value)}
                  />
                  <div className="flex justify-center items-center gap-2.5 text-[var(--accent)] text-[11px] my-3.5 tracking-[0.10em]">
                    <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent"></span>
                    <span>AES-256-GCM ↓ encrypt</span>
                    <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent"></span>
                  </div>
                  <div className="text-[10px] text-[var(--muted)] tracking-[0.10em] uppercase mb-2.5">// what we see</div>
                  <div className="w-full bg-[var(--bg)] border border-[var(--line-2)] rounded-lg text-[11.5px] p-3.5 h-[84px] overflow-hidden text-[var(--accent)] leading-[1.5] break-all">
                    {encOutput}
                  </div>
                </div>
              </div>
            </article>

            {/* Standard Cards */}
            {[
              {
                num: '02 — PRACTICE OS',
                title: 'Practice management that fits one person or two hundred.',
                desc: 'Manage clients, cases, and files in one secure workspace. Everything organized. Nothing exposed.',
                tags: ['Client & matter tracking', 'Audit trails', 'One workspace']
              },
              {
                num: '03 — COMPLIANCE',
                title: 'Indian compliance, on autopilot.',
                desc: 'Regulatory deadlines, document checklists, audit trails and filings — automated. Built specifically for GST, income tax, MCA and the patchwork of professional-body requirements that govern real practice.',
                tags: ['GST · ITR · MCA', 'Auto reminders', 'Audit-ready logs']
              },
              {
                num: '04 — SECURE COLLAB',
                title: 'Send a contract. Keep control.',
                desc: 'Share documents, contracts and reports with clients without losing the keys. Time-limited access. Full audit log. Revoke with one tap. No more sensitive files lost in WhatsApp threads.',
                tags: ['Time-limited links', 'One-tap revoke', 'Full audit log']
              },
              {
                num: '05 — VAULT',
                title: 'An encrypted vault that survives you.',
                desc: "Shamir secret-sharing means even if you lose your device, your data isn't gone — and even if our servers are compromised, your data isn't readable. Mathematically enforced, not promised.",
                tags: ['Shamir secret sharing', 'Recovery shares', 'Device-bound keys']
              }
            ].map((p, i) => (
              <article key={i} className="col-span-12 lg:col-span-6 bg-[var(--bg-2)] border border-[var(--line)] rounded-[18px] p-9 relative overflow-hidden min-h-[380px] flex flex-col justify-between transition-all duration-200 hover:border-[var(--line-3)] hover:-translate-y-0.5 group">
                <div>
                  <div className="flex justify-between items-start mb-8">
                    <span className="font-mono text-[12px] text-[var(--muted)] tracking-[0.08em]">[ {p.num} ]</span>
                    <div className="w-[38px] h-[38px] border border-[var(--line-2)] rounded-full grid place-items-center text-[var(--ink-2)] font-mono transition-all duration-200 group-hover:bg-[var(--accent)] group-hover:text-[var(--bg)] group-hover:border-[var(--accent)] group-hover:-rotate-45">↗</div>
                  </div>
                  <h3 className="text-[34px] tracking-[-0.03em] font-medium leading-[1.05] mb-3.5 max-w-[380px]">{p.title}</h3>
                  <p className="text-[15px] leading-[1.55] text-[var(--ink-2)] max-w-[440px]">{p.desc}</p>
                </div>
                <div className="flex flex-wrap gap-2 mt-6">
                  {p.tags.map(tag => (
                    <span key={tag} className="font-mono text-[11px] tracking-[0.02em] py-1 px-2.5 bg-[var(--bg-3)] rounded text-[var(--ink-2)]">{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ MANIFESTO MARQUEE ============ */}
      <div className="py-20 border-b border-[var(--line)] overflow-hidden bg-[var(--bg)]" aria-hidden="true">
        <div className="flex gap-16 whitespace-nowrap animate-tick-fast font-serif font-light text-[clamp(60px,10vw,144px)] leading-none tracking-[-0.04em] text-[var(--ink)]">
          {[1, 2].map((i) => (
            <span key={i} className="inline-flex gap-16 items-center">
              Built for trust <span className="inline-block w-[18px] h-[18px] bg-[var(--accent)] rounded-full shrink-0"></span> not convenience <b className="font-sans font-medium text-[var(--accent)] tracking-[-0.04em]">—</b> Encrypted on device <span className="inline-block w-[18px] h-[18px] bg-[var(--accent)] rounded-full shrink-0"></span> Indian by design <b className="font-sans font-medium text-[var(--accent)] tracking-[-0.04em]">—</b>
            </span>
          ))}
        </div>
      </div>

      {/* ============ AUDIENCE ============ */}
      <section id="audience" className="py-[140px] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-6 lg:gap-20 items-start mb-20">
            <div>
              <span className="font-mono text-[11px] text-[var(--accent)] tracking-[0.10em] uppercase border border-[var(--accent)] py-1.5 px-2.5 rounded inline-block mb-6">03 / Built for</span>
              <div className="font-mono text-[13px] text-[var(--muted)] tracking-[0.04em] pt-4">[ professionals · india ]</div>
            </div>
            <h2 className="text-[clamp(40px,5.6vw,84px)] leading-[0.96] tracking-[-0.04em] font-medium max-w-[1100px]">
              Built for those <span className="font-serif italic font-light">trusted</span><br />
              with someone <span className="text-stroke">else's</span> <span className="text-[var(--accent)]">privacy.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-[var(--line)] border border-[var(--line)]">
            {[
              { code: 'CA-01', count: 'Practice size · 1–250', title: 'Chartered Accountants', desc: 'Client documents, ITR filings, GST records, audit files. Organised, secure, searchable across every client and every assessment year.', ex: 'ITR · GST · Tax audit · ROC · TDS' },
              { code: 'MD-02', count: 'OPD · clinic · diagnostic', title: 'Doctors & Clinicians', desc: 'Patient records, prescriptions, lab reports. DPDP-compliant by default. Patient data never touches WhatsApp again.', ex: 'EMR · Rx · Lab reports · Imaging' },
              { code: 'LAW-03', count: 'Litigation · corporate', title: 'Lawyers & Counsel', desc: 'Case files, contracts, court documents. Searchable across every matter. Shared with clients without losing control.', ex: 'Matters · Briefs · Contracts · Discovery' },
              { code: 'SME-04', count: '10–500 employees', title: 'Business Owners & MSMEs', desc: 'Vendor invoices, employee records, compliance documents. Found in seconds — not hours of digging through email.', ex: 'Vendor · HR · Compliance · Finance' },
              { code: 'SHP-05', count: 'Single-shop · franchisee', title: 'Shop Owners', desc: 'GST invoices, purchase records, supplier contracts. Simple enough that anyone in the shop can use it on day one.', ex: 'GST · Purchase · Supplier · Inventory' },
              { code: 'FRL-06', count: 'Solo · agency · consulting', title: 'Freelancers & Consultants', desc: 'Contracts, project files, client communication. Professional, organised, and private — without enterprise overhead.', ex: 'SOWs · Invoices · Deliverables' }
            ].map((a, i) => (
              <div key={i} className="bg-[var(--bg)] p-8 lg:p-9 flex flex-col gap-5 min-h-[280px] justify-between relative transition-colors hover:bg-[var(--bg-2)]">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-[11px] text-[var(--accent)] tracking-[0.08em] py-1 px-2 border border-[var(--accent)] rounded">{a.code}</span>
                  <span className="font-mono text-[11px] text-[var(--muted)]">{a.count}</span>
                </div>
                <div>
                  <h4 className="text-[26px] tracking-[-0.025em] font-medium leading-[1.1] mb-5">{a.title}</h4>
                  <p className="text-[14px] text-[var(--ink-2)] leading-[1.5]">{a.desc}</p>
                </div>
                <div className="font-mono text-[11px] text-[var(--muted)] pt-3.5 border-t border-dashed border-[var(--line-2)] tracking-[0.02em] leading-[1.6]">→ {a.ex}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TECHNOLOGY ============ */}
      <section id="tech" className="py-[140px] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-6 lg:gap-20 items-start mb-20">
            <div>
              <span className="font-mono text-[11px] text-[var(--accent)] tracking-[0.10em] uppercase border border-[var(--accent)] py-1.5 px-2.5 rounded inline-block mb-6">04 / Technology</span>
              <div className="font-mono text-[13px] text-[var(--muted)] tracking-[0.04em] pt-4">[ three principles · non-negotiable ]</div>
            </div>
            <h2 className="text-[clamp(40px,5.6vw,84px)] leading-[0.96] tracking-[-0.04em] font-medium max-w-[1100px]">
              How we <span className="font-serif italic font-light">actually</span><br />
              keep our <span className="text-[var(--accent)]">word</span>.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-[var(--accent)] text-[var(--bg)] border border-[var(--accent)] rounded-[18px] py-10 px-9 min-h-[440px] flex flex-col justify-between relative overflow-hidden">
              <div className="font-mono text-[11px] text-[rgba(10,11,10,0.66)] tracking-[0.08em] mb-auto">/ 01 — CRYPTOGRAPHY</div>
              <div>
                <h4 className="text-[36px] tracking-[-0.03em] font-medium leading-[1.04] mt-[60px] mb-3.5">Zero-knowledge.<br />By construction.</h4>
                <p className="text-[14.5px] leading-[1.55] text-[rgba(10,11,10,0.8)] mb-6">Documents are encrypted on your device before they reach us. We cannot read your files even if we wanted to. Neither can anyone else. It is mathematically enforced — not merely promised.</p>
              </div>
              <div className="font-mono text-[11px] text-[rgba(10,11,10,0.66)] leading-[1.7] tracking-[0.02em] pt-4 border-t border-[rgba(10,11,10,0.13)]">
                AES-256-GCM<br />
                Shamir secret sharing<br />
                Client-side key derivation<br />
                Audited cryptographic primitives
              </div>
            </div>

            <div className="bg-[var(--bg-2)] border border-[var(--line)] rounded-[18px] py-10 px-9 min-h-[440px] flex flex-col justify-between relative overflow-hidden">
              <div className="font-mono text-[11px] text-[var(--muted)] tracking-[0.08em] mb-auto">/ 02 — AI</div>
              <div>
                <h4 className="text-[36px] tracking-[-0.03em] font-medium leading-[1.04] mt-[60px] mb-3.5">Trained <span className="font-serif italic font-light">on India</span>.</h4>
                <p className="text-[14.5px] leading-[1.55] text-[var(--ink-2)] mb-6">Our models are trained on Indian document formats, Indian languages and Indian regulatory contexts — not adapted from somewhere else. Built here. For here.</p>
              </div>
              <div className="font-mono text-[11px] text-[var(--muted)] leading-[1.7] tracking-[0.02em] pt-4 border-t border-[var(--line-2)]">
                9 regional languages<br />
                Handwritten forms<br />
                Government & medical records<br />
                Domain-specific Indian datasets
              </div>
            </div>

            <div className="bg-[var(--bg-2)] border border-[var(--line)] rounded-[18px] py-10 px-9 min-h-[440px] flex flex-col justify-between relative overflow-hidden">
              <div className="font-mono text-[11px] text-[var(--muted)] tracking-[0.08em] mb-auto">/ 03 — SOVEREIGNTY</div>
              <div>
                <h4 className="text-[36px] tracking-[-0.03em] font-medium leading-[1.04] mt-[60px] mb-3.5">Data <span className="font-serif italic font-light">stays</span> in India.</h4>
                <p className="text-[14.5px] leading-[1.55] text-[var(--ink-2)] mb-6">All infrastructure runs on MeitY-empanelled Indian cloud providers. Your data never crosses the border. Full compliance with the DPDP Act, 2023 — every byte, every log, every backup.</p>
              </div>
              <div className="font-mono text-[11px] text-[var(--muted)] leading-[1.7] tracking-[0.02em] pt-4 border-t border-[var(--line-2)]">
                MeitY-empanelled hosting<br />
                DPDP Act 2023 compliant<br />
                Indian-jurisdiction backups<br />
                Auditable data lineage
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ DEV STATUS ============ */}
      <section id="status" className="py-[140px] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-6 lg:gap-20 items-start mb-20">
            <div>
              <span className="font-mono text-[11px] text-[var(--accent)] tracking-[0.10em] uppercase border border-[var(--accent)] py-1.5 px-2.5 rounded inline-block mb-6">05 / In motion</span>
              <div className="font-mono text-[13px] text-[var(--muted)] tracking-[0.04em] pt-4">[ shipping · 2026 ]</div>
            </div>
            <h2 className="text-[clamp(40px,5.6vw,84px)] leading-[0.96] tracking-[-0.04em] font-medium max-w-[1100px]">
              What we're <span className="text-[var(--accent)]">building</span><br />
              right <span className="font-serif italic font-light">now</span>.
            </h2>
          </div>

          <div className="border-t border-[var(--line-2)]">
            {[
              { n: '/ 01', name: 'Document intelligence platform', for: 'For hospitals, diagnostic chains, healthcare networks.', stage: 'Live partners' },
              { n: '/ 02', name: 'Practice management suite', for: 'For chartered accountants and tax professionals.', stage: 'Beta cohort' },
              { n: '/ 03', name: 'Compliance automation', for: 'For Indian MSMEs and shop owners.', stage: 'Pilot' },
              { n: '/ 04', name: 'Secure client collaboration', for: 'For lawyers, consultants and advisory firms.', stage: 'Early access' }
            ].map((item, i) => (
              <div key={i} className="grid grid-cols-[60px_1fr] lg:grid-cols-[80px_1fr_1.2fr_180px_60px] gap-y-2 gap-x-4 lg:gap-8 py-7 px-2 border-b border-[var(--line)] items-center transition-all duration-150 cursor-pointer hover:bg-[var(--bg-2)] hover:pl-5">
                <div className="font-mono text-[12px] text-[var(--muted)]">{item.n}</div>
                <div className="text-[24px] tracking-[-0.02em] font-medium">{item.name}</div>
                <div className="text-[14px] text-[var(--ink-2)] leading-[1.5] col-span-2 lg:col-span-1">{item.for}</div>
                <div className="font-mono text-[11px] tracking-[0.06em] uppercase inline-flex items-center gap-2 text-[var(--accent)] col-span-2 lg:col-span-1">
                  <span className="w-[7px] h-[7px] rounded-full bg-[var(--accent)] shadow-[0_0_0_3px_rgba(212,255,61,0.13)] animate-pulse-custom"></span>
                  {item.stage}
                </div>
                <div className="hidden lg:block text-[var(--muted)] font-mono text-right">→</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ INFRA ============ */}
      <section id="infra" className="py-[140px] border-b border-[var(--line)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-6 lg:gap-20 items-start mb-20">
            <div>
              <span className="font-mono text-[11px] text-[var(--accent)] tracking-[0.10em] uppercase border border-[var(--accent)] py-1.5 px-2.5 rounded inline-block mb-6">06 / Beyond products</span>
              <div className="font-mono text-[13px] text-[var(--muted)] tracking-[0.04em] pt-4">[ enterprise · government ]</div>
            </div>
            <h2 className="text-[clamp(40px,5.6vw,84px)] leading-[0.96] tracking-[-0.04em] font-medium max-w-[1100px]">
              Custom <span className="font-serif italic font-light">infrastructure</span><br />
              for institutions that <span className="text-[var(--accent)]">cannot fail</span>.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <ul className="list-none border-t border-[var(--line-2)]">
              {[
                { n: '→ 01', title: 'Immutable audit & record systems', desc: 'Public and private blockchains for high-trust ledgers, registries, and tamper-evident archives.' },
                { n: '→ 02', title: 'Zero-knowledge proof systems', desc: 'Privacy-preserving verification for identity, eligibility and claims — without ever revealing the underlying data.' },
                { n: '→ 03', title: 'AI document processing pipelines', desc: 'Large-scale institutional deployments processing millions of records across regional Indian languages.' },
                { n: '→ 04', title: 'Custom AI models', desc: 'Trained on domain-specific Indian datasets — medical, legal, financial, vernacular.' }
              ].map((item, i) => (
                <li key={i} className="py-7 border-b border-[var(--line)] grid grid-cols-[48px_1fr] gap-4.5 items-start">
                  <span className="font-mono text-[11px] text-[var(--accent)] pt-1.5 tracking-[0.06em]">{item.n}</span>
                  <span>
                    <b className="font-medium text-[18px] tracking-[-0.015em]">{item.title}</b>
                    <span className="block text-[var(--ink-2)] text-[14.5px] leading-[1.55] mt-1.5">{item.desc}</span>
                  </span>
                </li>
              ))}
            </ul>

            <aside className="bg-[var(--bg-2)] border border-[var(--line)] rounded-[18px] p-8 lg:p-10 static lg:sticky lg:top-[100px]">
              <Eyebrow className="mb-6">Founder track record</Eyebrow>
              <h4 className="text-[32px] tracking-[-0.025em] font-medium leading-[1.1] mb-5">We build systems that people trust with things that matter.</h4>
              <p className="text-[15px] leading-[1.6] text-[var(--ink-2)] mb-7">Our founders have shipped blockchain infrastructure for Indian police departments, land registries handling hundreds of thousands of records, and grievance systems for tribal communities in languages no one else was building for.</p>

              <div className="grid grid-cols-2 gap-[1px] bg-[var(--line-2)] border border-[var(--line-2)] rounded-[10px] overflow-hidden">
                {[
                  'Government institutions',
                  'Diagnostic networks',
                  'Land registries',
                  'Enterprise environments'
                ].map((dep, i) => (
                  <div key={i} className="bg-[var(--bg-2)] p-4">
                    <span className="font-mono text-[10px] text-[var(--muted)] tracking-[0.08em] uppercase">Deployed in</span>
                    <b className="block text-[14px] font-medium text-[var(--ink)] mt-1.5 tracking-[-0.01em]">{dep}</b>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section id="contact" className="py-[160px] text-center relative border-b border-[var(--line)] before:content-[''] before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_50%_50%,rgba(212,255,61,0.08)_0%,transparent_60%)] before:pointer-events-none">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 relative">
          <Eyebrow className="mb-8">[ 07 / Get in touch ]</Eyebrow>
          <h2 className="text-[clamp(56px,8vw,128px)] leading-[0.92] tracking-[-0.045em] font-medium max-w-[1200px] mx-auto mb-14">
            Built for those who<br />
            need <span className="font-serif italic font-light">security</span> the <span className="text-[var(--accent)]">most.</span>
          </h2>
          <div className="inline-flex flex-col items-center gap-4.5 py-9 px-14 border border-[var(--line-3)] rounded-[14px] bg-[var(--bg-2)]">
            <span className="font-mono text-[11px] tracking-[0.10em] uppercase text-[var(--muted)]">— Write to us</span>
            <a className="text-[34px] font-medium tracking-[-0.025em] text-[var(--accent)] hover:underline underline-offset-[6px]" href="mailto:hello@zeroknowtechnologies.com">hello@zeroknowtechnologies.com</a>
            <span className="font-mono text-[11px] tracking-[0.10em] uppercase text-[var(--ink-2)] mt-1">For professionals · partners · institutions</span>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}