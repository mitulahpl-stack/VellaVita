export function Marquee() {
  const items = [
    "Cruelty Free",
    "Vegan",
    "No Parabens",
    "Dermatologist Tested",
    "Sustainable Packaging",
    "Made in India"
  ];

  // Double the items to create a seamless loop
  const marqueeItems = [...items, ...items, ...items, ...items];

  return (
    <div className="bg-sage/10 py-4 overflow-hidden flex border-y border-sage/20">
      <div className="flex animate-marquee whitespace-nowrap">
        {marqueeItems.map((item, index) => (
          <div key={index} className="flex items-center mx-8">
            <span className="font-sans text-xs uppercase tracking-[0.2em] text-sage font-medium">
              {item}
            </span>
            <span className="mx-8 text-sage/50">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
