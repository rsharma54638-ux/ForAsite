"use client";

import Link from "next/link";

export default function CTA() {
  // TODO: Replace 919771624330 with your real WhatsApp number (country code 91 for India, no + or spaces)
  const whatsappNumber = "919771624330";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Hi!%20I%20want%20a%20website%20for%20my%20business`;
  const phoneUrl = `tel:+${whatsappNumber}`;
  // TODO: Replace with your agency's Instagram username (e.g., https://instagram.com/yourusername)
  const instagramUrl = "https://instagram.com/yourusername";

  return (
    <section id="contact" className="py-20 lg:py-32 relative overflow-hidden" aria-labelledby="cta-title">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-bg via-background to-brand-bg" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--brand)_0%,_transparent_50%)] opacity-10" aria-hidden="true" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 id="cta-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-6 animate-fade-in">
          Ready to Build Something Useful?
        </h2>
        <p className="text-lg sm:text-xl text-muted mb-10 max-w-2xl mx-auto animate-fade-in animation-delay-100 leading-relaxed">
          Let's talk about your business, your challenges, and what a custom web app could do for you.
          No pressure, no jargon — just a clear conversation about what's possible.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in animation-delay-200">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-8 py-4 text-base font-semibold text-white transition-all hover:bg-brand-dark focus-ring shadow-lg shadow-brand/25"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.173.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.57-.076 1.638-.792 1.754-.967.13-.197.223-.373.15-.57z" />
            </svg>
            WhatsApp Us
          </a>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 px-8 py-4 text-base font-semibold text-white transition-all hover:opacity-90 focus-ring shadow-lg"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.163-6.162-6.163zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            DM on Instagram
          </a>
          <a
            href={phoneUrl}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg border-2 border-border bg-background px-8 py-4 text-base font-semibold text-foreground transition-all hover:border-brand hover:text-brand focus-ring"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Call Us
          </a>
        </div>

        <div className="mt-12 animate-fade-in animation-delay-300">
          <p className="text-sm text-muted">
            Message us anytime — we reply within a few hours. First sample design is completely free.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-in animation-delay-400">
          <div className="p-4 rounded-xl bg-background/50 border border-border/50 backdrop-blur-sm">
            <div className="text-2xl font-bold text-brand">₹0</div>
            <div className="text-sm text-muted">Free sample design</div>
          </div>
          <div className="p-4 rounded-xl bg-background/50 border border-border/50 backdrop-blur-sm">
            <div className="text-2xl font-bold text-brand">₹2,999</div>
            <div className="text-sm text-muted">Starter plan</div>
          </div>
          <div className="p-4 rounded-xl bg-background/50 border border-border/50 backdrop-blur-sm">
            <div className="text-2xl font-bold text-brand">5-7 days</div>
            <div className="text-sm text-muted">Typical build time</div>
          </div>
          <div className="p-4 rounded-xl bg-background/50 border border-border/50 backdrop-blur-sm">
            <div className="text-2xl font-bold text-brand">90 days</div>
            <div className="text-sm text-muted">Launch warranty</div>
          </div>
        </div>
      </div>
    </section>
  );
}