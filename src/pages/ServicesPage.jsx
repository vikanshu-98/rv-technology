import Section from "../components/Section.jsx";
import Card from "../components/Card.jsx";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "../utils/motion.js";

function ServicesPage() {
  return (
    <div className="space-y-12">
      <Section
        eyebrow="Services"
        title="Full-stack digital product engineering."
        subtitle="From architecture to launch, we design, build, and operate software that moves the needle for your business."
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid gap-5 md:grid-cols-3"
        >
          <motion.div variants={fadeInUp}>
            <Card>
            <h3 className="font-heading text-lg mb-2">Web & Mobile Development</h3>
            <p className="text-sm text-gray-300">
              High-performance web apps, mobile apps, and internal tools built with
              modern stacks like React, React Native, and Node.js.
            </p>
            </Card>
          </motion.div>
          <motion.div variants={fadeInUp}>
            <Card>
            <h3 className="font-heading text-lg mb-2">Cloud Infrastructure</h3>
            <p className="text-sm text-gray-300">
              Secure, observable, auto-scaling infrastructure on AWS, GCP, or Azure
              with CI/CD, monitoring, and disaster recovery baked in.
            </p>
            </Card>
          </motion.div>
          <motion.div variants={fadeInUp}>
            <Card>
            <h3 className="font-heading text-lg mb-2">AI & Automation</h3>
            <p className="text-sm text-gray-300">
              Intelligent workflows, assistants, and analytics using modern AI
              platforms to unlock new efficiencies in your operations.
            </p>
            </Card>
          </motion.div>
        </motion.div>
      </Section>

      <Section
        eyebrow="Delivery Model"
        title="From strategy to launch with one team."
        subtitle="A clear process minimizes risk and accelerates quality delivery."
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid gap-4 md:grid-cols-4"
        >
          {[
            "Discovery & scope alignment",
            "Architecture & design blueprint",
            "Agile build with weekly demos",
            "Launch, monitoring & optimization",
          ].map((phase, i) => (
            <motion.div key={phase} variants={fadeInUp}>
              <Card>
                <p className="text-xs text-primary mb-2">Phase {i + 1}</p>
                <p className="text-sm text-gray-200">{phase}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Section>
    </div>
  );
}

export default ServicesPage;

