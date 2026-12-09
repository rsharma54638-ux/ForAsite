"use client";

const steps = [
  {
    number: "01",
    title: "You Message Us",
    description: "Send a WhatsApp message or call us. Tell us about your business — no technical words needed.",
    duration: "Free",
    details: ["15-minute friendly chat", "You share photos, menu, or price list", "We explain everything in simple language", "Zero pressure, zero cost"],
  },
  {
    number: "02",
    title: "Free Sample Design",
    description: "We design the homepage of your website for free within 48 hours. You see exactly how your business will look online.",
    duration: "₹0",
    details: ["Designed for your business, not a template", "See it on your own phone", "Request changes freely", "Pay only if you love it"],
  },
  {
    number: "03",
    title: "Your Website Goes Live",
    description: "We build the full website, set up Google Maps and your WhatsApp buttons, and put it online.",
    duration: "5-7 days",
    details: ["Works perfectly on mobile", "Google Business Profile setup", "Your menu / products / plans online", "We handle all technical work"],
  },
  {
    number: "04",
    title: "We Stay With You",
    description: "Price changes, new photos, festival offers — send us a WhatsApp message and we update your website.",
    duration: "Monthly care",
    details: ["Updates via WhatsApp message", "Small monthly care plan (optional)", "Fast support in your language", "Your website never gets outdated"],
  },
];

export default function Process() {
  return (
    <section id="process" className="py-20 lg:py-32" aria-labelledby="process-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 id="process-title" className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
            Our Process
          </h2>
          <p className="text-lg text-muted leading-relaxed">
            Transparent, predictable, and designed for busy business owners. No jargon, no surprises.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand to-brand-light -translate-x-1/2" aria-hidden="true" />

          <div className="hidden lg:block space-y-12 lg:space-y-16">
            {steps.map((step, index) => (
              <article
                key={step.number}
                className="relative flex gap-6 lg:gap-12 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative flex-shrink-0 w-12 lg:w-16 flex items-start justify-center">
                  <div className="relative z-10 w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-brand-bg flex items-center justify-center border-4 border-background">
                    <span className="text-brand font-bold text-lg lg:text-xl">{step.number}</span>
                  </div>
                  <div className="absolute left-1/2 top-12 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden lg:block" aria-hidden="true" />
                </div>

                <div className={`flex-1 lg:w-1/2 lg:pr-8 ${index % 2 === 0 ? "lg:text-right" : ""} ${index % 2 === 1 ? "lg:pl-8 lg:ml-auto" : ""}`}>
                  <div className="bg-background rounded-2xl border border-border p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                      <span className="px-3 py-1 text-xs font-semibold text-brand bg-brand-bg rounded-full">{step.duration}</span>
                    </div>
                    <p className="text-muted mb-4 leading-relaxed">{step.description}</p>
                    <ul className="space-y-2" role="list">
                      {step.details.map((detail) => (
                        <li key={detail} className="flex items-center gap-2 text-sm text-muted">
                          <svg className="h-4 w-4 text-brand flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="hidden lg:flex lg:w-1/2 lg:items-start lg:pt-4" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>

        <div className="mt-16 lg:hidden space-y-8">
          {steps.map((step, index) => (
            <article
              key={step.number}
              className="bg-background rounded-2xl border border-border p-6 shadow-sm animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-bg flex items-center justify-center">
                    <span className="text-brand font-bold">{step.number}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                </div>
                <span className="px-3 py-1 text-xs font-semibold text-brand bg-brand-bg rounded-full">{step.duration}</span>
              </div>
              <p className="text-muted mb-4 leading-relaxed">{step.description}</p>
              <ul className="space-y-2" role="list">
                {step.details.map((detail) => (
                  <li key={detail} className="flex items-center gap-2 text-sm text-muted">
                    <svg className="h-4 w-4 text-brand flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {detail}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}