import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";

export default function Contact() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-20">
      <p className="mb-4 text-sm uppercase tracking-[0.35em] text-amber-400">
        Contact
      </p>
      <h1 className="text-5xl font-semibold md:text-6xl">Visit Us</h1>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <div className="rounded-[28px] border border-white/10 bg-[#161616] p-8">
          <h2 className="text-3xl font-semibold uppercase tracking-[0.08em]">
            Fresh Out
            <br />
            the Barbershop
          </h2>

          <div className="mt-8 space-y-5 text-zinc-300">
            <p>9730 Cuyamaca St Unit B, Santee, CA 92071</p>
            <p>info@freshout.com</p>
            <p>(619) 404-7153</p>
          </div>

        <div className="mt-10">
  <h3 className="text-2xl font-semibold">Follow Us</h3>

  <div className="mt-5 flex gap-4">
  <a
    href="https://www.facebook.com/freshoutthebarbershop/"
    target="_blank"
    rel="noreferrer"
    className="flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-black text-white transition hover:border-amber-400 hover:text-amber-400"
  >
    <FaFacebookF size={20} />
  </a>

  <a
    href="https://www.instagram.com/freshoutthebarbershop/"
    target="_blank"
    rel="noreferrer"
    className="flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-black text-white transition hover:border-amber-400 hover:text-amber-400"
  >
    <FaInstagram size={20} />
  </a>

  <a
    href="https://www.tiktok.com/@freshoutthebarber"
    target="_blank"
    rel="noreferrer"
    className="flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-black text-white transition hover:border-amber-400 hover:text-amber-400"
  >
    <FaTiktok size={20} />
  </a>

  </div>
</div>

          <button className="mt-10 rounded-full border border-white/20 px-6 py-3 font-semibold transition hover:border-amber-400 hover:text-amber-400">
            Book Now
          </button>
        </div>

        <div className="overflow-hidden rounded-[24px] border border-white/10 bg-[#161616]">
          <iframe
            title="Barbershop Location"
            src="https://www.google.com/maps?q=Fresh+Out+The+Barbershop,+9805+Prospect+Ave+Ste+E,+Santee,+CA+92071&z=16&output=embed"
            className="h-[450px] w-full"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </main>
  );
}