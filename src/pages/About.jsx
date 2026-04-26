export default function About() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-20">
      <p className="mb-4 text-sm uppercase tracking-[0.35em] text-amber-400">
        About Us
      </p>
      <h1 className="text-5xl font-semibold md:text-6xl">More Than a Barbershop</h1>

      <div className="mt-10 grid gap-10 md:grid-cols-2 md:items-center">
        <div className="flex h-[420px] items-center justify-center rounded-[28px] border border-white/10 bg-[#161616] text-zinc-500">
          About Image
        </div>

        <div>
          <p className="text-lg leading-8 text-zinc-300">
            We deliver a premium grooming experience centered around sharp work,
            clean presentation, and strong customer service. Whether you want a
            modern fade or a timeless cut, our team focuses on quality from
            start to finish.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[22px] border border-white/10 bg-[#161616] p-5">
              <h3 className="font-semibold text-amber-400">Precision</h3>
              <p className="mt-2 text-sm text-zinc-400">
                Detailed cuts and crisp finishes.
              </p>
            </div>
            <div className="rounded-[22px] border border-white/10 bg-[#161616] p-5">
              <h3 className="font-semibold text-amber-400">Comfort</h3>
              <p className="mt-2 text-sm text-zinc-400">
                A clean space with a relaxed vibe.
              </p>
            </div>
            <div className="rounded-[22px] border border-white/10 bg-[#161616] p-5">
              <h3 className="font-semibold text-amber-400">Consistency</h3>
              <p className="mt-2 text-sm text-zinc-400">
                Reliable results every appointment.
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-24">
  <p className="mb-4 text-sm uppercase tracking-[0.35em] text-amber-400">
    Meet The Team
  </p>

  <h2 className="text-4xl font-semibold md:text-5xl">
    Our Barbers
  </h2>

  <div className="mt-12 grid gap-8 md:grid-cols-3">
    <div className="rounded-[28px] border border-white/10 bg-[#161616] p-6 text-center">
      <div className="mx-auto flex h-64 items-center justify-center rounded-[24px] border border-white/10 bg-[#1f1f1f] text-zinc-500">
        Barber Photo
      </div>

      <h3 className="mt-6 text-2xl font-semibold">Barber Name</h3>
      <p className="mt-2 text-sm uppercase tracking-[0.2em] text-amber-400">
        Fade Specialist
      </p>
      <p className="mt-4 text-sm leading-6 text-zinc-400">
        Specializes in clean fades, tapers, and detailed lineups with a sharp finish.
      </p>
    </div>

    <div className="rounded-[28px] border border-white/10 bg-[#161616] p-6 text-center">
      <div className="mx-auto flex h-64 items-center justify-center rounded-[24px] border border-white/10 bg-[#1f1f1f] text-zinc-500">
        Barber Photo
      </div>

      <h3 className="mt-6 text-2xl font-semibold">Barber Name</h3>
      <p className="mt-2 text-sm uppercase tracking-[0.2em] text-amber-400">
        Classic Cuts
      </p>
      <p className="mt-4 text-sm leading-6 text-zinc-400">
        Focuses on traditional cuts, scissor work, and timeless styles for all clients.
      </p>
    </div>

    <div className="rounded-[28px] border border-white/10 bg-[#161616] p-6 text-center">
      <div className="mx-auto flex h-64 items-center justify-center rounded-[24px] border border-white/10 bg-[#1f1f1f] text-zinc-500">
        Barber Photo
      </div>

      <h3 className="mt-6 text-2xl font-semibold">Barber Name</h3>
      <p className="mt-2 text-sm uppercase tracking-[0.2em] text-amber-400">
        Beard & Grooming
      </p>
      <p className="mt-4 text-sm leading-6 text-zinc-400">
        Provides beard shaping, grooming details, and polished finishing touches.
      </p>
    </div>
  </div>
</section>
    </main>
  );
}