export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-slate-100">
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-slate-800 bg-slate-900/95 p-8 shadow-2xl shadow-slate-950/30 backdrop-blur-sm">
        <div className="relative flex h-16 w-16 items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
          <div className="absolute inset-0 rounded-full border-4 border-t-transparent border-blue-400/90 animate-spin" />
        </div>
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Loading</p>
          <p className="text-lg font-semibold text-slate-100">Please wait...</p>
        </div>
      </div>
    </div>
  );
}
