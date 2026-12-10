"use client";

import Link from "next/link";

// TODO: Replace 919771624330 with your real WhatsApp number (country code 91 for India, no + or spaces)
const whatsappNumber = "919771624330";

const plans = [
  {
    name: "Custom Plan",
    price: "You decide — with us",
    period: "",
    features: [
      "Booking / order system",
      "Extra pages & features",
      "Payment: full / part / monthly",
      "Tell us your budget — we adjust",
      "Everything in Business included",
    ],
    highlight: true,
    badge: "FLEXIBLE",
    ctaText: "Discuss My Custom Plan",
  },
  {
    name: "Starter",
    price: "₹799 – ₹1,499",
    period: "",
    features: [
      "1–2 page website",
      "Call & WhatsApp buttons",
      "Google Maps location",
      "Mobile friendly",
    ],
    highlight: false,
    badge: null,
    ctaText: "Ask About Starter",
  },
  {
    name: "Business",
    price: "₹1,799 – ₹2,999",
    period: "",
    features: [
      "5–7 page website",
      "Menu / product catalogue",
      "Enquiry form",
      "Photo gallery",
      "Google Business Profile setup",
    ],
    highlight: false,
    badge: null,
    ctaText: "Ask About Business",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-32 bg-muted-light/50" aria-labelledby="pricing-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 id="pricing-title" className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
            Simple, Honest Pricing
          </h2>
          <p className="text-lg text-muted leading-relaxed">
            No hidden costs. No technical knowledge needed — you just tell us about your business.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {plans.map((plan, index) => (
            <article
              key={plan.name}
              className={`relative flex flex-col h-full rounded-2xl border bg-background p-6 transition-all duration-300 hover:shadow-xl animate-fade-in ${
                plan.highlight
                  ? "border-brand shadow-lg ring-2 ring-brand/20"
                  : "border-border hover:border-brand/30"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-xs font-bold text-white bg-brand rounded-full">
                  {plan.badge}
                </div>
              )}

              <div className="mb-6 text-center">
                <h3 className="text-xl font-semibold text-foreground mb-1">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-brand">{plan.price}</span>
                  {plan.period && <span className="text-muted text-sm self-end mb-1">{plan.period}</span>}
                </div>
              </div>

              <ul className="space-y-3 flex-1" role="list">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-muted">
                    <svg className="h-5 w-5 text-brand flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/${whatsappNumber}?text=Hi!%20I%20want%20to%20know%20more%20about%20the%20${encodeURIComponent(plan.name)}%20plan.`}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-base font-semibold text-white transition-all focus-ring ${
                  plan.highlight
                    ? "bg-brand hover:bg-brand-dark shadow-lg shadow-brand/25"
                    : "bg-green-600 hover:bg-green-700"
                }`}
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.173.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.57-.076 1.638-.792 1.754-.967.13-.197.223-.373.15-.57z" />
                </svg>
                {plan.ctaText}
              </a>
            </article>
          ))}
        </div>

        <div className="rounded-2xl bg-gradient-to-r from-green-600 to-green-700 p-6 md:p-10 text-center shadow-lg shadow-green-600/25">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              See Your Website FIRST — Pay Nothing Today
            </h3>
            <p className="text-green-100 text-lg mb-6 leading-relaxed">
              Tell us about your business and we design a FREE sample homepage within 48 hours.
              Like it? Then we talk price. Don't like it? You owe nothing.
            </p>
            <a
              href={`https://wa.me/${whatsappNumber}?text=Hi!%20I%20want%20a%20FREE%20sample%20design%20for%20my%20business.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-8 py-4 text-base font-semibold text-green-700 hover:bg-green-50 transition-colors focus-ring shadow-lg"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.173.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.57-.076 1.638-.792 1.754-.967.13-.197.223-.373.15-.57z" />
              </svg>
              Get My Free Sample →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}