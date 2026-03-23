import Section from "../components/Section.jsx";
import Card from "../components/Card.jsx";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "../utils/motion.js";

const steps = [
  "Deep-dive into your roadmap, team structure, and constraints.",
  "Role definition, seniority mix, and engagement model selection.",
  "Curated shortlist of vetted engineers and leaders.",
  "Blended onboarding with rituals, tooling, and ways of working.",
  "Ongoing delivery governance, 1:1s, and performance reviews.",
];

const models = [
  "Dedicated product squads (cross-functional pods).",
  "Staff augmentation (individual experts embedded into your teams).",
  "Managed delivery (outcome-based, RV accountable for execution).",
  "Leadership-as-a-service (fractional CTO / Head of Engineering).",
];

function TalentPage() {
  return (
    <div className="space-y-12">
      <Section
        eyebrow="Talent"
        title="Engineering talent, deployed on demand."
        subtitle="We assemble high-performing engineering teams that integrate into your culture, rituals, and roadmap."
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="grid gap-5 md:grid-cols-2"
        >
          <motion.div variants={fadeInUp}>
            <Card>
            <h3 className="font-heading text-lg mb-3">Hiring Process</h3>
            <ol className="space-y-2 text-sm text-gray-300 list-decimal list-inside">
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            </Card>
          </motion.div>
          <motion.div variants={fadeInUp}>
            <Card>
            <h3 className="font-heading text-lg mb-3">Engagement Models</h3>
            <ul className="space-y-2 text-sm text-gray-300 list-disc list-inside">
              {models.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            </Card>
          </motion.div>
        </motion.div>
      </Section>

      <Section
        eyebrow="Capability Matrix"
        title="From IC engineers to product leadership."
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid gap-4 md:grid-cols-3"
        >
          {[
            "Frontend, backend, mobile, QA, DevOps specialists.",
            "Tech leads, solution architects, and delivery managers.",
            "Fractional CTO advisory for roadmap and org scaling.",
          ].map((capability) => (
            <motion.div key={capability} variants={fadeInUp}>
              <Card>
                <p className="text-sm text-gray-200">{capability}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Section>
    </div>
  );
}

export default TalentPage;

