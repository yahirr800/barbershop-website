import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b0b0b]">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
        <div>
          <h3 className="text-xl font-semibold uppercase tracking-[0.18em]">
            Fresh Out
          </h3>
          <p className="mt-4 max-w-xs text-sm leading-6 text-zinc-400">
            Premium cuts, clean fades, and modern grooming with classic care.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-400">
            Hours
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-zinc-400">
            <li>Mon - Fri: 9AM - 7PM</li>
            <li>Saturday: 10AM - 6PM</li>
            <li>Sunday: Closed</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-400">
            Contact
          </h4>

          <ul className="mt-4 space-y-3 text-sm text-zinc-400">
            <li>
              <a
                href="https://www.google.com/maps/place/Fresh+Out+The+Barbershop/@32.8540147,-116.9863152,17z/data=!4m14!1m7!3m6!1s0x80dbe2b34192a02d:0x751d85780b353714!2sFresh+Out+The+Barbershop!8m2!3d32.8540102!4d-116.9837349!16s%2Fg%2F11vbr5t74s!3m5!1s0x80dbe2b34192a02d:0x751d85780b353714!8m2!3d32.8540102!4d-116.9837349!16s%2Fg%2F11vbr5t74s"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-amber-400"
              >
                9730 Cuyamaca St Unit B,

                <br />
                Santee, CA 92071
              </a>
            </li>

            <li>
              <a
                href="tel:+16199006002"
                className="transition hover:text-amber-400"
              >
                (619) 404-7153

              </a>
            </li>

            <li>
              <a
                href="mailto:nhattruongnguyen20000701@gmail.com"
                className="transition hover:text-amber-400"
              >
                example@gmail.com
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-400">
            Follow
          </h4>

          <div className="mt-4 flex gap-4">
            <a
              href="https://www.facebook.com/freshoutthebarbershop/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-amber-400 hover:bg-amber-400 hover:text-black hover:shadow-lg hover:shadow-amber-400/20"
            >
              <FaFacebookF size={17} />
            </a>

            <a
              href="https://www.instagram.com/freshoutthebarbershop/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-amber-400 hover:bg-amber-400 hover:text-black hover:shadow-lg hover:shadow-amber-400/20"
            >
              <FaInstagram size={19} />
            </a>

            <a
              href="https://www.tiktok.com/@freshoutthebarber"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-amber-400 hover:bg-amber-400 hover:text-black hover:shadow-lg hover:shadow-amber-400/20"
            >
              <FaTiktok size={19} />
            </a>
          </div>

          <a
            href="/contact"
            className="mt-6 inline-block rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-amber-300"
          >
            Book Now
          </a>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-5 text-center text-xs text-zinc-500">
        © 2026 Fresh Out The Barbershop. All rights reserved.
      </div>
    </footer>
  );
}