"use client";

import Image from "next/image";

const projects = [
  {
    title: "Karate Warriors Academy",
    category: "Booking & Payments",
    description: "Martial arts academy website with 3-step student registration (details → UPI/Razorpay/in-person payment → receipt), instructor profiles, warrior directory, events, gallery, and admin verification panel. Built for Bihar Goju-Ryu Karate Do Association (est. 2016).",
    tech: ["HTML/CSS/JS", "Razorpay", "UPI Deep Links", "Render", "Static Hosting"],
    metrics: [
      { label: "Active students", value: "150+" },
      { label: "Payment methods", value: "3" },
      { label: "Admin verification", value: "Manual" },
    ],
    image: "/karate-academy-preview.svg",
    url: "https://karate-warriors-academy.onrender.com/",
  },
  {
    title: "BeatWavy",
    category: "Music Platform",
    description: "Platform for beatmakers to upload, sell, and license beats. Features waveform preview, licensing options, collaboration tools, and artist connections.",
    tech: ["Next.js", "Vercel", "TypeScript", "Tailwind", "Audio API"],
    metrics: [
      { label: "Beats uploaded", value: "500+" },
      { label: "Active producers", value: "50+" },
      { label: "Licenses sold", value: "200+" },
    ],
    image: "/beatwave-preview.svg",
    url: "https://beatwavy.vercel.app/",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 lg:py-32 bg-muted-light/50" aria-labelledby="portfolio-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 id="portfolio-title" className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
            Our Work
          </h2>
          <p className="text-lg text-muted leading-relaxed">
            A real website we built for a real local academy — and the next one could be yours.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="group relative rounded-2xl border border-border bg-background overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
                aria-label={`View ${project.title} live site`}
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    placeholder="blur"
                    blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand/90 via-brand/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span key={t} className="px-2.5 py-1 text-xs font-medium text-white bg-white/20 backdrop-blur-sm rounded-full">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </a>

              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2.5 py-0.5 text-xs font-medium text-brand bg-brand-bg rounded-full">{project.category}</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-brand transition-colors">{project.title}</h3>
                <p className="text-muted text-sm mb-4 leading-relaxed">{project.description}</p>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="text-center">
                      <div className="text-2xl font-bold text-brand">{metric.value}</div>
                      <div className="text-xs text-muted">{metric.label}</div>
                    </div>
                  ))}
                </div>
                {project.url && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline focus-ring rounded px-2 py-1"
                    >
                      View Live Site
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted text-sm">
            More projects coming soon. Want to be our next success story? The first sample design is free.
          </p>
        </div>
      </div>
    </section>
  );
}