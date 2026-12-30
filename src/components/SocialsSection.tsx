import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { LIFTING_SOCIALS } from '../data/catalog';

export function SocialsSection() {
  const [rsvpedIds, setRsvpedIds] = useState<string[]>([]);

  const toggleRsvp = (id: string) => {
    setRsvpedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="socials"
      className="py-24 lg:py-32 bg-[#0A0A0A] border-b border-white/[0.08]"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 border-b border-white/10">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/40 mb-3">
              Weightlifting Socials
            </div>
            <h2 className="font-display font-semibold text-3xl sm:text-5xl tracking-tight text-white">
              Community sessions.
            </h2>
          </div>

          <a
            href="https://www.instagram.com/emcee.mclaurin/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-white/80 hover:text-white border-b border-white/30 pb-1 self-start md:self-auto"
          >
            <span>@emcee.mclaurin on Instagram</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Clean Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-14 items-start">
          {/* Left: Single Clean Editorial Photo */}
          <div className="lg:col-span-5 space-y-5">
            <div className="overflow-hidden bg-[#141414]">
              <img
                src="/images/socials-club.jpg"
                alt="McLaurin Co weightlifting social session"
                className="w-full aspect-[4/3.2] object-cover img-mono"
              />
            </div>
            <p className="text-sm text-white/55 leading-relaxed">
              Monthly open-platform sessions, form clinics, and recovery socials hosted by McLaurin Co.
            </p>
          </div>

          {/* Right: Clean Editorial Schedule Rows */}
          <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
            {LIFTING_SOCIALS.map((event) => {
              const isGoing = rsvpedIds.includes(event.id);
              const spots = isGoing ? event.spotsLeft - 1 : event.spotsLeft;

              return (
                <div
                  key={event.id}
                  className="py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
                >
                  <div className="flex items-start gap-6">
                    <div className="w-16 shrink-0 pt-0.5">
                      <div className="font-mono-tech text-xs uppercase tracking-[0.14em] text-white">
                        {event.date}
                      </div>
                      <div className="mt-1 text-[11px] text-white/40">
                        {event.day.split('·')[1]?.trim()}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-display font-medium text-lg text-white">
                        {event.title}
                      </h3>
                      <p className="mt-1 text-sm text-white/55">
                        {event.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1.5 shrink-0">
                    <button
                      onClick={() => toggleRsvp(event.id)}
                      className={`px-5 py-2.5 text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                        isGoing
                          ? 'bg-white text-black border-white font-medium'
                          : 'border-white/25 text-white hover:bg-white hover:text-black'
                      }`}
                    >
                      {isGoing ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Reserved
                        </>
                      ) : (
                        'RSVP'
                      )}
                    </button>
                    <span className="text-[11px] text-white/40">
                      {spots} spots left
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
