import { Link } from "react-router-dom";
import level3Img from "../assets/lvl3.png";
export default function Home() {
  return (
    <main>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:min-h-[88vh] md:grid-cols-2 md:py-24">
        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-amber-400">
            Premium Barber Studio
          </p>

          <h1 className="max-w-2xl text-5xl font-semibold leading-none sm:text-6xl md:text-7xl">
            Fresh Cuts.
            <br />
            Clean Fades.
            <br />
            Real Style.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-zinc-300">
            Modern fades, classic cuts, and premium grooming in a space built
            for confidence, comfort, and detail.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="rounded-full bg-amber-400 px-6 py-3 font-semibold text-black transition hover:bg-amber-300"
            >
              Book Now
            </Link>
            <Link
              to="/pricing"
              className="rounded-full border border-white/15 px-6 py-3 font-semibold transition hover:border-amber-400 hover:text-amber-400"
            >
              View Services
            </Link>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="flex h-[420px] items-center justify-center rounded-[28px] border border-white/10 bg-[#161616] text-zinc-500">
            Hero Image
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex h-36 items-center justify-center rounded-[24px] border border-white/10 bg-[#161616] text-zinc-500">
              Shop Photo
            </div>
            <div className="flex h-36 items-center justify-center rounded-[24px] border border-white/10 bg-[#161616] text-zinc-500">
              Cut Detail
            </div>
          </div>
        </div>
      </section>

    <section className="mx-auto max-w-7xl px-6 py-20">
  <div className="grid items-center gap-8 rounded-[28px] border border-white/10 bg-[#141414] p-8 md:grid-cols-2 md:p-12">
    <div>
      <p className="mb-3 text-sm uppercase tracking-[0.3em] text-amber-400">
        Official Sponsor
      </p>
      <h2 className="text-4xl font-semibold md:text-5xl">
        Powered By Level3
      </h2>
      <p className="mt-5 max-w-xl text-zinc-300">
        We’re proud to feature Level3, a trusted grooming and cosmetic brand
        known for professional-quality styling products used by barbers and
        clients who care about clean finishes and sharp results.
      </p>

      <a
        href="https://lv3.com/"
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-block rounded-full bg-amber-400 px-6 py-3 font-semibold text-black transition hover:bg-amber-300"
      >
        Explore Level3
      </a>
    </div>

    <div className="flex h-[300px] items-center justify-center rounded-[24px] border border-white/10 bg-[#1b1b1b] text-zinc-500">
<img
  src={level3Img}
  alt="Level3 grooming products"
  className="h-[355px] w-full rounded-[32px] object-cover"
 />   
  </div>
  </div>
</section>

      <section className="border-y border-white/10 bg-[#101010]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-12">
            <p className="mb-4 text-sm uppercase tracking-[0.35em] text-amber-400">
              Featured Services
            </p>
            <h2 className="text-4xl font-semibold md:text-5xl">
              Built For Sharp Results
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-[28px] border border-white/10 bg-[#161616] p-8">
              <h3 className="text-2xl font-semibold">Haircuts</h3>
              <p className="mt-4 text-zinc-400">
                Precision cuts, tapers, and modern styles tailored to your look.
              </p>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-[#161616] p-8">
              <h3 className="text-2xl font-semibold">Skin Fades</h3>
              <p className="mt-4 text-zinc-400">
                Clean blends and detailed fades finished with sharp edges.
              </p>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-[#161616] p-8">
              <h3 className="text-2xl font-semibold">Beard Grooming</h3>
              <p className="mt-4 text-zinc-400">
                Shape, trim, and line-up services for a polished beard.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}