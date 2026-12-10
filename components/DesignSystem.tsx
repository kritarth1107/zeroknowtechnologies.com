/**
 * Visual system for the studio site: colors, type, and motion.
 * Kept as a single stylesheet so every page uses the same look.
 */
export function DesignSystem() {
  return (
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

        section[id], header[id] { scroll-margin-top: 84px; }
      `,
    }} />
  );
}
