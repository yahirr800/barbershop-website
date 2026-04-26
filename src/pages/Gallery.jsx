export default function Gallery() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-20">
      <p className="mb-4 text-sm uppercase tracking-[0.35em] text-amber-400">
        Gallery
      </p>
      <h1 className="text-5xl font-semibold md:text-6xl">Recent Work</h1>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        <div className="flex h-72 items-center justify-center rounded-[28px] border border-white/10 bg-[#161616] text-zinc-500 md:col-span-2">
          Gallery Image 1
        </div>
        <div className="flex h-72 items-center justify-center rounded-[28px] border border-white/10 bg-[#161616] text-zinc-500">
          Gallery Image 2
        </div>
        <div className="flex h-72 items-center justify-center rounded-[28px] border border-white/10 bg-[#161616] text-zinc-500">
          Gallery Image 3
        </div>
        <div className="flex h-72 items-center justify-center rounded-[28px] border border-white/10 bg-[#161616] text-zinc-500 md:col-span-2">
          Gallery Image 4
        </div>
      </div>
    </main>
  );
}