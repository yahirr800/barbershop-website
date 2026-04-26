const services = [
  {
    title: "Signature Haircuts",
    price: "$35+",
    description: "Precision cuts, tapers, and modern styles tailored to your look.",
  },
  {
    title: "Skin Fades",
    price: "$40+",
    description: "Clean blends and detailed fades finished with sharp edges.",
  },
  {
    title: "Beard Grooming",
    price: "$20+",
    description: "Shape, trim, and line-up services for a polished beard.",
  },
  {
    title: "Kids Cuts",
    price: "$25+",
    description: "Fresh styles for younger clients in a relaxed environment.",
  },
];

export default function Pricing() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-20">
      <p className="mb-4 text-sm uppercase tracking-[0.35em] text-amber-400">
        Pricing
      </p>
      <h1 className="text-5xl font-semibold md:text-6xl">Grooming Services</h1>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <div
            key={service.title}
            className="rounded-[28px] border border-white/10 bg-[#141414] p-8 transition hover:border-amber-400/60"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <h2 className="text-2xl font-semibold">{service.title}</h2>
              <span className="rounded-full bg-amber-400 px-4 py-1 text-sm font-semibold text-black">
                {service.price}
              </span>
            </div>
            <p className="max-w-lg text-zinc-400">{service.description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}