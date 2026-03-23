import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Section from "../components/Section.jsx";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";
import { fadeInUp } from "../utils/motion.js";

const steps = [
  {
    id: 1,
    label: "Overview",
    description: "Tell us who you are and how to reach you.",
  },
  {
    id: 2,
    label: "Focus",
    description: "What do you want to build or improve?",
  },
  {
    id: 3,
    label: "Timeline",
    description: "When do you want to get started?",
  },
];

function ContactPage() {
  const [step, setStep] = useState(1);
  const [focusArea, setFocusArea] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const next = () => setStep((s) => Math.min(s + 1, steps.length));
  const prev = () => setStep((s) => Math.max(s - 1, 1));

  const isLast = step === steps.length;

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div className="space-y-10">
      <Section
        eyebrow="Contact"
        title="Let’s design your next chapter."
        subtitle="Share a few details and we’ll come back with a tailored proposal, not a generic sales deck."
      >
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.5 }}>
          <Card className="max-w-3xl mx-auto">
          {submitted ? (
            <div className="flex flex-col items-start gap-4">
              <p className="inline-flex rounded-full bg-secondary/15 px-3 py-1 text-xs text-secondary">
                Submitted Successfully
              </p>
              <h3 className="font-heading text-2xl">Thanks for reaching out.</h3>
              <p className="text-sm text-gray-300 max-w-xl">
                We have received your request and our team will connect within 24
                business hours with next steps and a discovery call slot.
              </p>
              <Button variant="ghost" type="button" onClick={() => { setSubmitted(false); setStep(1); }}>
                Submit Another Request
              </Button>
            </div>
          ) : (
          <div className="flex flex-col gap-6">
            {/* Step indicator */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-xs md:text-sm">
                {steps.map((s, index) => (
                  <div key={s.id} className="flex items-center gap-2">
                    <div
                      className={`flex h-7 w-7 items-center justify-center rounded-full border text-[11px] ${
                        step >= s.id
                          ? "border-primary bg-primary/20 text-primary"
                          : "border-white/10 bg-white/5 text-gray-400"
                      }`}
                    >
                      {s.id}
                    </div>
                    <div className="hidden sm:block">
                      <p className="font-medium text-xs">{s.label}</p>
                      <p className="text-[11px] text-gray-400">
                        {s.description}
                      </p>
                    </div>
                    {index < steps.length - 1 && (
                      <div className="hidden sm:block h-px w-10 bg-gradient-to-r from-white/10 to-transparent" />
                    )}
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-gray-400">
                Step {step} of {steps.length}
              </p>
            </div>

            {/* Form */}
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-4 md:grid-cols-2 text-sm"
                >
                  <div className="space-y-1.5 md:col-span-1">
                    <label className="text-xs text-gray-300">
                      Full name<span className="text-primary">*</span>
                    </label>
                    <input
                      type="text"
                      className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2.5 text-sm text-text placeholder:text-gray-500 focus:border-primary/80 focus:outline-none focus:ring-1 focus:ring-primary/70"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="space-y-1.5 md:col-span-1">
                    <label className="text-xs text-gray-300">
                      Work email<span className="text-primary">*</span>
                    </label>
                    <input
                      type="email"
                      className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2.5 text-sm text-text placeholder:text-gray-500 focus:border-primary/80 focus:outline-none focus:ring-1 focus:ring-primary/70"
                      placeholder="you@company.com"
                    />
                  </div>
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs text-gray-300">Company</label>
                    <input
                      type="text"
                      className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2.5 text-sm text-text placeholder:text-gray-500 focus:border-primary/80 focus:outline-none focus:ring-1 focus:ring-primary/70"
                      placeholder="Where do you work?"
                    />
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-4 text-sm"
                >
                  <div className="space-y-1.5">
                    <label className="text-xs text-gray-300">
                      What would you like to focus on?
                    </label>
                    <div className="grid gap-2 md:grid-cols-2">
                      {[
                        "Web & Mobile Product",
                        "Healthcare Platform",
                        "Cloud / DevOps",
                        "AI & Automation",
                        "Talent & Teams",
                        "Other",
                      ].map((label) => (
                        <button
                          type="button"
                          key={label}
                          onClick={() => setFocusArea(label)}
                          className={`rounded-xl border px-3 py-2.5 text-left text-xs transition-colors ${
                            focusArea === label
                              ? "border-primary/70 bg-primary/20 text-primary"
                              : "border-white/15 bg-black/20 text-gray-200 hover:border-primary/60 hover:bg-primary/10"
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-gray-300">
                      Briefly describe your product or challenge
                    </label>
                    <textarea
                      rows={4}
                      className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2.5 text-sm text-text placeholder:text-gray-500 focus:border-primary/80 focus:outline-none focus:ring-1 focus:ring-primary/70"
                      placeholder="For example: Migrate monolith to microservices, design v1 of our patient portal, etc."
                    />
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-4 md:grid-cols-2 text-sm"
                >
                  <div className="space-y-1.5">
                    <label className="text-xs text-gray-300">
                      Ideal start date
                    </label>
                    <select className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2.5 text-sm text-text focus:border-primary/80 focus:outline-none focus:ring-1 focus:ring-primary/70">
                      <option>Soon (0–4 weeks)</option>
                      <option>Near term (1–3 months)</option>
                      <option>Exploring options</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-gray-300">Budget range</label>
                    <select className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2.5 text-sm text-text focus:border-primary/80 focus:outline-none focus:ring-1 focus:ring-primary/70">
                      <option>Undecided</option>
                      <option>Prototype / pilot</option>
                      <option>Scaling existing product</option>
                      <option>Enterprise program</option>
                    </select>
                  </div>
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs text-gray-300">
                      Anything else we should know?
                    </label>
                    <textarea
                      rows={3}
                      className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2.5 text-sm text-text placeholder:text-gray-500 focus:border-primary/80 focus:outline-none focus:ring-1 focus:ring-primary/70"
                      placeholder="Links, timelines, constraints, or inspirations."
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Actions */}
            <div className="flex items-center justify-between pt-2">
              <Button
                variant="ghost"
                onClick={prev}
                disabled={step === 1}
                className={step === 1 ? "opacity-40 cursor-not-allowed" : ""}
                type="button"
              >
                Back
              </Button>
              <Button
                variant="primary"
                onClick={isLast ? handleSubmit : next}
                type="button"
              >
                {isLast ? "Submit" : "Next"}
              </Button>
            </div>
          </div>
          )}
          </Card>
        </motion.div>
      </Section>

      <Section
        eyebrow="Response Promise"
        title="Fast, thoughtful, and practical."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {[
            "Initial response within 24 business hours.",
            "Technical discovery call with solution experts.",
            "Tailored roadmap with timeline and team shape.",
          ].map((item) => (
            <motion.div
              key={item}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.45 }}
            >
              <Card>
                <p className="text-sm text-gray-200">{item}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>
    </div>
  );
}

export default ContactPage;

