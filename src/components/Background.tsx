export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#05070d]">
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,rgba(38,52,88,0.55),transparent_60%)]" />
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />
      <div className="ambient ambient-c" />
      <div className="grid-veil absolute inset-0" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/80 to-transparent" />
      <style>{`
        .ambient { position: absolute; border-radius: 9999px; filter: blur(80px); will-change: transform; }
        .ambient-a { top: -12%; inset-inline-start: -8%; width: 44vw; height: 44vw; max-width: 620px; max-height: 620px;
          background: radial-gradient(circle, rgba(232,181,102,0.20), transparent 68%); animation: drift-a 26s ease-in-out infinite; }
        .ambient-b { top: 18%; inset-inline-end: -14%; width: 48vw; height: 48vw; max-width: 700px; max-height: 700px;
          background: radial-gradient(circle, rgba(88,120,255,0.16), transparent 70%); animation: drift-b 32s ease-in-out infinite; }
        .ambient-c { bottom: -18%; inset-inline-start: 22%; width: 40vw; height: 40vw; max-width: 560px; max-height: 560px;
          background: radial-gradient(circle, rgba(110,231,183,0.10), transparent 70%); animation: drift-c 38s ease-in-out infinite; }
        .grid-veil {
          background-image: linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px);
          background-size: 64px 64px;
          mask-image: radial-gradient(90% 60% at 50% 0%, black, transparent 75%);
          -webkit-mask-image: radial-gradient(90% 60% at 50% 0%, black, transparent 75%);
          opacity: 0.35;
        }
        @keyframes drift-a { 0%,100% { transform: translate3d(0,0,0) scale(1); } 50% { transform: translate3d(6%, 4%, 0) scale(1.08); } }
        @keyframes drift-b { 0%,100% { transform: translate3d(0,0,0) scale(1); } 50% { transform: translate3d(-5%, 6%, 0) scale(1.06); } }
        @keyframes drift-c { 0%,100% { transform: translate3d(0,0,0) scale(1); } 50% { transform: translate3d(4%, -5%, 0) scale(1.1); } }
      `}</style>
    </div>
  )
}
