export default function CarrierCarousel() {
  const carriers = [
    { name: "Allianz", file: "Allianz.png" },
    { name: "Banner Life", file: "BannerLife.png" },
    { name: "Columbus Life", file: "ColumbusLife.jpg" },
    { name: "Corebridge", file: "Corebridge.png" },
    { name: "John Hancock Vitality", file: "JohnHancock.png" },
    { name: "Mass Mutual", file: "MassMutual.png" },
    { name: "Mutual of Omaha", file: "MutualOfOmaha.png" },
    { name: "North American", file: "NorthAmerican.png" },
    { name: "Pacific Life", file: "PacificLife.svg" },
    { name: "Penn Mutual", file: "PennMutual.png" },
    { name: "Principal", file: "Principal.png" },
    { name: "Transamerica", file: "Transamerica.jpg" },
  ];

  // Duplicate for seamless scrolling
  const allLogos = [...carriers, ...carriers];

  return (
    <section className="bg-cream py-10 overflow-hidden">
      <div className="text-center mb-6">
        <p className="text-navy/60 text-sm font-semibold uppercase tracking-wider">
          Trusted Carriers
        </p>
      </div>

      <div className="relative">
        {/* Gradient fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-cream to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-cream to-transparent z-10" />

        {/* Scrolling track */}
        <div className="flex animate-scroll gap-12 md:gap-16 items-center" style={{ width: "max-content" }}>
          {allLogos.map((carrier, i) => (
            <div
              key={`${carrier.name}-${i}`}
              className="flex items-center justify-center h-12 md:h-14 shrink-0"
            >
              <img
                src={`/carriers/${carrier.file}`}
                alt={carrier.name}
                className="max-h-full max-w-[120px] md:max-w-[150px] object-contain opacity-60 hover:opacity-90 transition-opacity"
                title={carrier.name}
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}