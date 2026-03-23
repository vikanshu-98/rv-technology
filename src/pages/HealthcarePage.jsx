import Section from "../components/Section.jsx";
import Card from "../components/Card.jsx";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "../utils/motion.js";

function HealthcarePage() {
  return (
    <div className="space-y-12">
      <Section
        eyebrow="Healthcare"
        title="Integrated digital healthcare ecosystems."
        subtitle="We build interoperable healthcare systems that connect clinical, administrative, and patient-facing experiences."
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
            <h3 className="font-heading text-lg mb-2">Hospital Management System (HMS)</h3>
            <p className="text-sm text-gray-300">
              Centralized platform for hospitals and clinics, covering scheduling,
              billing, inventory, and operations in a single, secure system.
            </p>
            </Card>
          </motion.div>
          <motion.div variants={fadeInUp}>
            <Card>
            <h3 className="font-heading text-lg mb-2">Clinical Workflows</h3>
            <p className="text-sm text-gray-300">
              EMR, OPD/IPD, Pharmacy, Lab, and Radiology modules designed around
              real-world clinical workflows and compliance requirements.
            </p>
            </Card>
          </motion.div>
          <motion.div variants={fadeInUp}>
            <Card>
            <h3 className="font-heading text-lg mb-2">Telemedicine</h3>
            <p className="text-sm text-gray-300">
              Secure video consultations, digital consent, e-prescriptions, and
              remote monitoring for hybrid care models.
            </p>
            </Card>
          </motion.div>
          <motion.div variants={fadeInUp}>
            <Card>
            <h3 className="font-heading text-lg mb-2">Analytics & Reporting</h3>
            <p className="text-sm text-gray-300">
              Operational dashboards for patient flow, bed utilization, revenue,
              and clinical KPIs to drive better decision-making.
            </p>
            </Card>
          </motion.div>
        </motion.div>
      </Section>

      <Section
        eyebrow="Healthcare Outcomes"
        title="Built to improve operations and patient experience."
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid gap-4 md:grid-cols-3"
        >
          {[
            { metric: "35%", text: "Faster patient onboarding across OPD workflows." },
            { metric: "28%", text: "Reduced billing turnaround with digital claims pipelines." },
            { metric: "24/7", text: "Telemedicine availability for remote and hybrid care." },
          ].map((item) => (
            <motion.div key={item.metric} variants={fadeInUp}>
              <Card>
                <p className="font-heading text-3xl text-primary">{item.metric}</p>
                <p className="mt-2 text-sm text-gray-300">{item.text}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Section>
    </div>
  );
}

export default HealthcarePage;

