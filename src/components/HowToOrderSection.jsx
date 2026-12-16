const STEPS = [
  { number: '1', text: 'Pick a sweet.' },
  { number: '2', text: 'Choose piece or box.' },
  { number: '3', text: 'Tap Enquire on WhatsApp.' },
  { number: '4', text: 'Press Send in WhatsApp.' },
];

export default function HowToOrderSection() {
  return (
    <section className="bg-surface py-12 sm:py-16 border-y border-line text-ink">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Simple &amp; personal
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand mt-1.5">
              How to order
            </h2>
          </div>
          <p className="text-base text-ink-soft">
            WhatsApp enquiries only — no online payment needed.
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {STEPS.map((step) => (
            <li
              key={step.number}
              className="flex items-center gap-4 rounded-[1.75rem] sm:rounded-[2rem] bg-white border border-line px-5 py-4 shadow-card"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand font-serif text-lg font-bold text-ivory">
                {step.number}
              </span>
              <span className="text-base sm:text-lg font-medium text-ink leading-snug">
                {step.text}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
