const css = `
.fx-bg{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
.fx-bg__grad{position:absolute;inset:-20%;
  background:
   radial-gradient(40% 40% at 20% 20%, color-mix(in srgb, var(--primary, #64ffda) 18%, transparent), transparent 70%),
   radial-gradient(35% 35% at 80% 30%, color-mix(in srgb, var(--accent, #7c5cff) 16%, transparent), transparent 70%),
   radial-gradient(45% 45% at 50% 85%, color-mix(in srgb, var(--primary, #64ffda) 10%, transparent), transparent 70%);
  animation:fx-drift 28s ease-in-out infinite alternate;will-change:transform}
.fx-bg__noise{position:absolute;inset:0;opacity:.05;mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
@keyframes fx-drift{0%{transform:translate3d(-3%,-2%,0) scale(1)}100%{transform:translate3d(3%,2%,0) scale(1.12)}}
@media (prefers-reduced-motion:reduce){.fx-bg__grad{animation:none}}
`

export function AnimatedBackground() {
  return (
    <div className="fx-bg" aria-hidden="true">
      <style>{css}</style>
      <div className="fx-bg__grad" />
      <div className="fx-bg__noise" />
    </div>
  )
}
