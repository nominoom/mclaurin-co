import { useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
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

  return (
    <section
      id="guidance"
      className="py-24 lg:py-32 bg-[#0A0A0A] text-white border-b border-white/[0.07]"
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left: Editorial headline + monochrome visual */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/40 mb-3">
                Guidance
              </div>
              <h2 className="font-display font-semibold text-4xl sm:text-5xl tracking-tight leading-[1.04] text-white">
                Structured strength, coached directly.
              </h2>
              <p className="mt-5 text-[15px] text-white/55 leading-relaxed">
                Programming, lift mechanics audits, and 1-on-1 coaching led by Emcee McLaurin — built for measurable progression.
              </p>
            </div>

            <div className="overflow-hidden bg-[#121212] border border-white/[0.08]">
              <img
                src="/images/guidance-training.jpg"
                alt="Strength training session in monochrome studio"
                className="w-full aspect-[4/3] object-cover img-mono"
              />
            </div>
          </div>

          {/* Right: Clean editorial list on unified dark canvas */}
          <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
            {GUIDANCE_PROGRAMS.map((prog) => {
              const active = selectedProgram.id === prog.id;
              return (
                <div
                  key={prog.id}
                  onClick={() => setSelectedProgram(prog)}
                  className="py-8 cursor-pointer group"
                >
                  <div className="flex items-baseline justify-between gap-6">
                    <div>
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/40">
                        {prog.cadence}
                      </div>
                      <h3 className="mt-1.5 font-display font-semibold text-2xl text-white group-hover:text-white/80 transition-colors">
                        {prog.title}
                      </h3>
                    </div>
                    <div className="text-sm font-medium text-white/90 shrink-0">
                      {prog.price}
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-white/55 leading-relaxed max-w-xl">
                    {prog.focus}
                  </p>

                  {active && (
                    <div className="mt-6 space-y-5">
                      <ul className="space-y-2 text-sm text-white/75">
                        {prog.deliverables.map((d) => (
                          <li key={d} className="flex items-start gap-2.5">
                            <span className="mt-2 w-1 h-1 rounded-full bg-white shrink-0" />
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
                        className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black text-xs uppercase tracking-[0.16em] font-medium hover:bg-white/90 transition-colors cursor-pointer"
                      >
                        <span>Apply for Coaching</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Intake Modal */}
      {applyOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setApplyOpen(false)}
        >
          <div
            className="bg-[#0F0F0F] text-white border border-white/15 max-w-md w-full p-7 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-5 border-b border-white/10">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/45">
                  Coaching Inquiry
                </div>
                <h3 className="font-display font-semibold text-xl mt-1">
                  {selectedProgram.title}
                </h3>
              </div>
              <button
                onClick={() => setApplyOpen(false)}
                className="p-1 text-white/60 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-11 h-11 mx-auto bg-white text-black flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <h4 className="font-display font-semibold text-lg">
                  Inquiry Sent
                </h4>
                <p className="text-sm text-white/60">
                  We&apos;ll follow up within 24 hours with onboarding details.
                </p>
                <button
                  onClick={() => setApplyOpen(false)}
                  className="px-6 py-2.5 bg-white text-black text-xs uppercase tracking-[0.16em] font-medium cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="mt-6 space-y-4"
              >
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-white/55 mb-1.5">
                    Name
                  </label>
                  <input
                    required
                    type="text"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-white/55 mb-1.5">
                    Instagram or Email
                  </label>
                  <input
                    required
                    type="text"
                    value={formState.instagram}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, instagram: e.target.value }))
                    }
                    placeholder="@handle or email"
                    className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-white/55 mb-1.5">
                    Focus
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
                    <option>Lift Mechanics & Form</option>
                    <option>Athletic Performance</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-white text-black text-xs uppercase tracking-[0.16em] font-medium hover:bg-white/90 transition-colors cursor-pointer"
                >
                  Submit — {selectedProgram.price}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
