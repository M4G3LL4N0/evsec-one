export function DashboardTopbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-black/70 px-6 py-4 backdrop-blur-lg">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-purple-500/10 to-indigo-500/10 opacity-20" />
      <div className="relative flex items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-medium text-white">Dashboard sample</h1>
          <p className="mt-1 text-sm text-white/60">Fictional example data · no connected account</p>
        </div>
        <div className="flex items-center gap-3" aria-label="Example profile">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-purple-500 to-indigo-600 text-sm font-medium text-white" aria-hidden="true">E</div>
          <div className="hidden flex-col sm:flex">
            <span className="text-sm text-white">Example profile</span>
            <span className="text-xs text-white/55">Sample only</span>
          </div>
        </div>
      </div>
    </header>
  );
}
