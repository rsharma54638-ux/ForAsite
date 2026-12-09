"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden" aria-labelledby="hero-title">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--brand-bg)_0%,_transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,_var(--brand-bg)_0%,_transparent_70%)]" aria-hidden="true" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-brand/10 blur-3xl animate-float" />
        <div className="absolute -bottom-40 -left-40 w-60 h-60 rounded-full bg-brand-light/10 blur-3xl animate-float animation-delay-300" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-bg px-4 py-1.5 text-sm font-medium text-brand mb-6 animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand" />
              </span>
              Free sample design within 48 hours
            </div>

            <h1
              id="hero-title"
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-foreground mb-6 animate-fade-in animation-delay-100"
            >
              Get a Website That Brings More Customers to Your Business
            </h1>

            <p className="text-lg sm:text-xl text-muted max-w-xl mx-auto lg:mx-0 mb-10 animate-fade-in animation-delay-200 leading-relaxed">
              We build fast, mobile-friendly websites for shops, restaurants, gyms, and academies.
              See a free sample first — pay only if you love it.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-fade-in animation-delay-300">
              <Link
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-8 py-4 text-base font-semibold text-white transition-all hover:bg-brand-dark focus-ring shadow-lg shadow-brand/25"
              >
                Get My Free Sample
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="#pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg border-2 border-border bg-background px-8 py-4 text-base font-semibold text-foreground transition-all hover:border-brand hover:text-brand focus-ring"
              >
                See Pricing
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-muted animate-fade-in animation-delay-400">
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-brand" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium text-foreground">Free sample first</span>
              </div>
              <div className="w-px h-5 bg-border" aria-hidden="true" />
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-brand" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium text-foreground">10+ websites</span>
              </div>
              <div className="w-px h-5 bg-border" aria-hidden="true" />
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-brand" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium text-foreground">5-star WhatsApp support</span>
              </div>
            </div>
          </div>

          <div className="relative animate-fade-in animation-delay-300">
            <div className="relative aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-brand/20 to-brand-light/10 rounded-3xl blur-2xl" aria-hidden="true" />
              <div className="relative rounded-3xl border border-border bg-background shadow-2xl overflow-hidden">
                <div className="flex items-center gap-1.5 px-4 py-3 bg-muted-light border-b border-border">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-red-400" />
                    <div className="h-3 w-3 rounded-full bg-yellow-400" />
                    <div className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <div className="ml-4 flex-1 text-center text-xs text-muted font-mono">yourbusiness.in</div>
                </div>
                <div className="p-6 h-[300px] overflow-hidden">
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="rounded-xl bg-brand-bg p-4 border-l-4 border-brand text-center">
                        <div className="h-8 w-8 mx-auto text-brand" aria-hidden="true">
                          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <div className="text-sm text-muted mt-1">Mobile Friendly</div>
                      </div>
                      <div className="rounded-xl bg-brand-bg p-4 border-l-4 border-brand-light text-center">
                        <div className="h-8 w-8 mx-auto text-brand" aria-hidden="true">
                          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        </div>
                        <div className="text-sm text-muted mt-1">Google Maps</div>
                      </div>
                      <div className="rounded-xl bg-brand-bg p-4 border-l-4 border-green-500 text-center">
                        <div className="h-8 w-8 mx-auto text-brand" aria-hidden="true">
                          <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.173.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.57-.076 1.638-.792 1.754-.967.13-.197.223-.373.15-.57z" />
                          </svg>
                        </div>
                        <div className="text-sm text-muted mt-1">WhatsApp Button</div>
                      </div>
                    </div>
                    <div className="rounded-xl bg-muted-light p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">Menu / Products page</span>
                        <span className="text-xs text-green-600 bg-green-100 px-2 py-0.5 rounded-full">Included</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">Photo gallery</span>
                        <span className="text-xs text-green-600 bg-green-100 px-2 py-0.5 rounded-full">Included</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">Enquiry / Order form</span>
                        <span className="text-xs text-green-600 bg-green-100 px-2 py-0.5 rounded-full">Included</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">Google Business setup</span>
                        <span className="text-xs text-green-600 bg-green-100 px-2 py-0.5 rounded-full">Included</span>
                      </div>
                    </div>
                    <div className="rounded-xl bg-brand/5 p-4 border border-brand/20">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-brand flex items-center justify-center">
                          <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div>
                          <div className="font-medium text-foreground">Your website is ready</div>
                          <div className="text-sm text-muted">Review your free sample and decide</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 lg:-left-12 lg:-bottom-8 flex items-center gap-3 bg-background rounded-xl border border-border p-4 shadow-xl animate-float max-w-xs">
              <div className="h-12 w-12 rounded-xl bg-brand-bg flex items-center justify-center">
                <svg className="h-6 w-6 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-foreground">Typical timeline</div>
                <div className="text-sm text-muted">5-7 days from first call to launch</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <svg className="h-6 w-6 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}