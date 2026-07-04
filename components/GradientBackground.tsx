export function GradientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      <div className="absolute inset-0 bg-grid-fade bg-[length:44px_44px] opacity-45 [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />
      <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(47,123,255,.32),transparent_62%)]" />
      <div className="absolute inset-y-0 right-0 w-1/2 bg-[linear-gradient(115deg,transparent,rgba(51,230,255,.09),transparent)]" />
      <div className="absolute left-0 top-36 h-px w-full overflow-hidden bg-white/5">
        <div className="h-px w-1/2 animate-scan bg-gradient-to-r from-transparent via-cyan to-transparent" />
      </div>
    </div>
  );
}
