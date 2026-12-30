import { useState } from 'react';
import { ArrowUpRight, Calendar, Camera, Check, MapPin } from 'lucide-react';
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
      className="py-20 lg:py-28 bg-[#080808] border-b border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-white/10">
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-white/45 mb-3">
              004 // Weightlifting Socials & Club
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-white">
              Heavy sessions.<br />
              Shared platforms.
            </h2>
          </div>

          <a
            href="https://www.instagram.com/emcee.mclaurin/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-5 py-3.5 bg-white text-black font-mono-tech text-xs uppercase tracking-[0.16em] font-semibold hover:bg-white/90 transition-colors self-start lg:self-auto"
          >
            <Camera className="w-4 h-4" />
            <span>Follow @emcee.mclaurin</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Main Split: Club Photo + Upcoming Socials Schedule */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-12">
          {/* Left: Club Editorial Visual */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#111111] group">
              <img
                src="/images/socials-club.jpg"
                alt="McLaurin Co weightlifting social club session"
                className="w-full aspect-[4/3.6] object-cover img-mono"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute bottom-5 inset-x-5">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/60">
                  MCLAURIN LIFTING CLUB
                </div>
                <p className="mt-1.5 font-display text-xl font-semibold text-white">
                  Open racks, loud plates, zero ego.
                </p>
              </div>
            </div>

            {/* Founder Instagram Callout Card */}
            <a
              href="https://www.instagram.com/emcee.mclaurin/"
              target="_blank"
              rel="noreferrer"
              className="group p-6 bg-[#111111] border border-white/15 hover:border-white transition-colors flex items-center justify-between gap-4"
            >
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/45">
                  Daily Training & Drops
                </div>
                <div className="mt-1 font-display font-bold text-xl text-white">
                  instagram.com/emcee.mclaurin
                </div>
                <p className="mt-1 text-xs text-white/55">
                  Back routines, heavy pull logs, pop-up announcements, and prototype testing.
                </p>
              </div>
              <span className="w-11 h-11 shrink-0 border border-white/25 group-hover:bg-white group-hover:text-black flex items-center justify-center transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          </div>

          {/* Right: Interactive Lifting Socials RSVP List */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/45 pb-2">
              <span>Upcoming Lifting Socials</span>
              <span>Limited Platform Capacity</span>
            </div>

            {LIFTING_SOCIALS.map((event) => {
              const isGoing = rsvpedIds.includes(event.id);
              const spots = isGoing ? event.spotsLeft - 1 : event.spotsLeft;

              return (
                <div
                  key={event.id}
                  className="p-6 bg-[#111111] border border-white/10 hover:border-white/30 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-6"
                >
                  <div className="flex items-start gap-5">
                    {/* Date stamp */}
                    <div className="w-16 shrink-0 border border-white/20 bg-black text-center py-2.5">
                      <div className="font-display font-bold text-lg leading-none text-white">
                        {event.date.split(' ')[1]}
                      </div>
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-white/55 mt-1">
                        {event.date.split(' ')[0]}
                      </div>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-white/50">
                        <span>{event.code}</span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {event.day}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display font-bold text-xl text-white">
                        {event.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-white/60 leading-relaxed max-w-md">
                        {event.focus}
                      </p>
                      <div className="mt-2.5 inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-white/50">
                        <MapPin className="w-3 h-3" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                    <button
                      onClick={() => toggleRsvp(event.id)}
                      className={`px-5 py-2.5 border font-mono-tech text-[11px] uppercase tracking-[0.16em] transition-all flex items-center gap-2 cursor-pointer ${
                        isGoing
                          ? 'bg-white text-black border-white font-semibold'
                          : 'border-white/25 text-white hover:bg-white hover:text-black'
                      }`}
                    >
                      {isGoing ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Spot Claimed
                        </>
                      ) : (
                        'RSVP Spot'
                      )}
                    </button>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-white/45">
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
