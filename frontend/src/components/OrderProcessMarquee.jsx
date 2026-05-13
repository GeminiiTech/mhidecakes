const STEPS = [
  { num: '01', label: 'Scroll through the page' },
  { num: '02', label: 'Pick a cake of your choice' },
  { num: '03', label: 'Send us a DM on WhatsApp' },
];

export default function OrderProcessMarquee() {
  // Render the steps twice so the marquee can loop seamlessly via translateX -50%
  const loop = [...STEPS, ...STEPS];

  return (
    <div
      className="w-full overflow-hidden bg-rose text-white py-4"
      aria-label="How to order: scroll, pick, message us on WhatsApp"
    >
      <div className="anim-marquee flex whitespace-nowrap gap-12 pl-12 font-display italic text-base sm:text-lg">
        {loop.map((step, i) => (
          <span key={i} className="inline-flex items-center gap-12">
            <span className="inline-flex items-center gap-3">
              <em className="opacity-70 not-italic font-medium">{step.num}</em>
              {step.label}
            </span>
            <span className="text-white/65 not-italic text-xl">→</span>
          </span>
        ))}
      </div>
    </div>
  );
}
