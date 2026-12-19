// Editorial backdrop: a faint dotted grid, static (no animation, no GPU cost).
const css = `
.fx-bg{position:fixed;inset:0;z-index:-1;pointer-events:none;
  background-image:radial-gradient(color-mix(in srgb, var(--foreground, #0b0b0c) 14%, transparent) 1px, transparent 1px);
  background-size:22px 22px;
  -webkit-mask-image:linear-gradient(to bottom, #000 0, transparent 70%);
  mask-image:linear-gradient(to bottom, #000 0, transparent 70%)}
`

export function AnimatedBackground() {
  return (
    <div className="fx-bg" aria-hidden="true">
      <style>{css}</style>
    </div>
  )
}
