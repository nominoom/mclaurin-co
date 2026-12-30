import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, X } from 'lucide-react';
import { GUIDANCE_PROGRAMS, type GuidanceProgram } from '../data/catalog';

export function GuidanceSection() {
  const [selectedProgram, setSelectedProgram] = useState<GuidanceProgram>(
    GUIDANCE_PROGRAMS[0]
  );
  const [applyOpen, setApplyOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    instagram: '',
    goal: 'Strength & Hypertrophy',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="guidance"
      className="relative py-20 lg:py-28 bg-[#F5F5F3] text-[#0A0A0A] bg-editorial-grid-light border-b border-black/15"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Top bar (echoing Image 2's stark white lower canvas) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-black/15 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-black/55">
          <span>MCLAURIN CO. // STRENGTH GUIDANCE</span>
          <span className="hidden sm:inline">
            PROGRAMMING · FORM AUDITS · 1-ON-1 COACHING
          </span>
          <span>— 03</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-12 items-start">
          {/* Left: Bold monochrome photography + editorial callout */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="font-display font-bold text-4xl sm:text-6xl tracking-tight leading-[0.95] text-black">
                Strength is a<br />
                studied craft.
              </h2>
              <p className="mt-5 text-sm sm:text-base text-black/65 max-w-lg leading-relaxed">
                Equipment only amplifies the lifter. McLaurin Guidance delivers structured programming, biomechanical form breakdowns, and direct coaching built from real platform experience.
              </p>
            </div>

            <div className="relative bg-black border border-black overflow-hidden group">
              <img
                src="/images/guidance-training.jpg"
                alt="Athlete mid-deadlift under architectural light bars"
                className="w-full aspect-[16/10] object-cover img-mono opacity-90"
              />
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 bg-gradient-to-t from-black/90 to-transparent flex items-end justify-between text-white">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/60">
                    Head Coach & Founder
                  </div>
                  <div className="font-display font-semibold text-lg">
                    Emcee McLaurin · @emcee.mclaurin
                  </div>
                </div>
                <a
                  href="#socials"
                  className="w-11 h-11 bg-white text-black flex items-center justify-center hover:bg-black hover:text-white border border-white transition-colors"
                  aria-label="Scroll to Lifting Socials"
                >
                  <ArrowDown className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Interactive Program Selector */}
          <div className="lg:col-span-6 space-y-4">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-black/50 mb-2">
              Select a Guidance Track
            </div>

            {GUIDANCE_PROGRAMS.map((prog) => {
              const active = selectedProgram.id === prog.id;
              return (
                <div
                  key={prog.id}
                  onClick={() => setSelectedProgram(prog)}
                  className={`p-6 border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0A0A0A] text-white border-[#0A0A0A] shadow-[8px_8px_0px_rgba(0,0,0,0.14)]'
                      : 'bg-white text-black border-black/15 hover:border-black/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div
                        className={`font-mono-tech text-[10px] uppercase tracking-[0.2em] ${
                          active ? 'text-white/55' : 'text-black/45'
                        }`}
                      >
                        {prog.code} · {prog.cadence}
                      </div>
                      <h3 className="mt-1.5 font-display font-bold text-xl sm:text-2xl">
                        {prog.title}
                      </h3>
                    </div>
                    <div className="font-mono-tech text-sm font-semibold shrink-0">
                      {prog.price}
                    </div>
                  </div>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      active ? 'text-white/75' : 'text-black/65'
                    }`}
                  >
                    {prog.focus}
                  </p>

                  {active && (
                    <div className="mt-5 pt-5 border-t border-white/15 space-y-4">
                      <ul className="space-y-2">
                        {prog.deliverables.map((d) => (
                          <li
                            key={d}
                            className="text-xs sm:text-sm text-white/85 flex items-start gap-2.5"
                          >
                            <Check className="w-4 h-4 shrink-0 mt-0.5 text-white" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSubmitted(false);
                          setApplyOpen(true);
                        }}
                        className="inline-flex items-center gap-2 px-5 py-3 bg-white text-black font-mono-tech text-[11px] uppercase tracking-[0.18em] font-semibold hover:bg-white/90 transition-colors cursor-pointer"
                      >
                        <span>Request {prog.code} Intake</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Guidance Intake Modal */}
      {applyOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setApplyOpen(false)}
        >
          <div
            className="bg-[#0A0A0A] text-white border border-white/20 max-w-md w-full p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/50">
                  Guidance Intake · {selectedProgram.code}
                </div>
                <h3 className="font-display font-bold text-xl mt-1">
                  {selectedProgram.title}
                </h3>
              </div>
              <button
                onClick={() => setApplyOpen(false)}
                className="p-1.5 border border-white/15 text-white/70 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 mx-auto bg-white text-black flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-display font-bold text-xl">
                  Intake Received
                </h4>
                <p className="text-sm text-white/65">
                  Emcee & the McLaurin Co. coaching desk will reach out within 24 hours with your onboarding block.
                </p>
                <button
                  onClick={() => setApplyOpen(false)}
                  className="mt-2 px-6 py-2.5 bg-white text-black font-mono-tech text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-white/60 mb-1.5">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }
                    placeholder="Jordan Vance"
                    className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-white"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-white/60 mb-1.5">
                    Instagram Handle or Email
                  </label>
                  <input
                    required
                    type="text"
                    value={formState.instagram}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, instagram: e.target.value }))
                    }
                    placeholder="@yourhandle"
                    className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-white"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-white/60 mb-1.5">
                    Primary Focus
                  </label>
                  <select
                    value={formState.goal}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, goal: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-white"
                  >
                    <option>Strength & Hypertrophy</option>
                    <option>Powerlifting Meet Prep</option>
                    <option>Back & Compound Mechanics</option>
                    <option>Athletic Speed & Power</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-white text-black font-mono-tech text-xs uppercase tracking-[0.18em] font-semibold hover:bg-white/90 transition-colors cursor-pointer"
                >
                  Submit Intake — {selectedProgram.price}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
