import { motion } from "framer-motion";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";
import Section from "../components/Section.jsx";
import MouseParticles from "../components/MouseParticles.jsx";
import { fadeInUp, staggerContainer } from "../utils/motion.js";

const bentoItems = [
  {
    title: "Software Engineering",
    description:
      "Cloud-native web and mobile applications engineered for scale, reliability, and performance.",
    accent: "primary",
  },
  {
    title: "Healthcare Platforms",
    description:
      "End-to-end digital health ecosystems: HMS, EMR, OPD/IPD, Pharmacy, Lab and Telemedicine.",
    accent: "secondary",
  },
  {
    title: "Growth & Marketing",
    description:
      "Performance-driven digital marketing, funnels, and analytics that turn attention into revenue.",
    accent: "primary",
  },
  {
    title: "Talent Solutions",
    description:
      "On-demand engineering pods, dedicated teams, and leadership to accelerate delivery.",
    accent: "secondary",
  },
];

const techStack = [
  "React",
  "Node.js",
  "NestJS",
  "MongoDB",
  "PostgreSQL",
  "AWS",
  "Kubernetes",
  "Next.js",
  "Tailwind CSS",
  "Framer Motion",
];

function HomePage() {
  return (
    <div className="relative overflow-hidden">
      <MouseParticles className="z-0" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-background/68 via-background/52 to-background/74" />
      <div className="relative z-10 space-y-16 md:space-y-20 lg:space-y-24">
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[92vh] w-[calc(100%+2rem)] sm:w-[calc(100%+3rem)] md:w-[calc(100%+4rem)] lg:w-[calc(100%+5rem)] xl:w-[calc(100%+7rem)] 2xl:w-[calc(100%+10rem)] -mx-4 sm:-mx-6 md:-mx-8 lg:-mx-10 xl:-mx-14 2xl:-mx-20 bg-background/45 grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)] items-center px-4 py-8 sm:px-6 sm:py-10 md:px-8 md:py-12">
        <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-background/72 via-background/40 to-background/62" />
        <motion.div
          aria-hidden
          animate={{ y: [0, -14, 0], opacity: [0.25, 0.4, 0.25] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute z-[3] -top-12 left-1/3 h-36 w-36 rounded-full bg-primary/30 blur-3xl"
        />
        <motion.div
          aria-hidden
          animate={{ y: [0, 12, 0], opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute z-[3] bottom-0 right-1/4 h-40 w-40 rounded-full bg-secondary/20 blur-3xl"
        />
        <div className="relative z-10 space-y-6 md:space-y-8">
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300 backdrop-blur"
          >
            Premium Digital Engineering Studio
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl tracking-tight"
          >
            Engineering Digital Excellence.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="text-sm md:text-base text-gray-400 max-w-xl"
          >
            RV Pvt. Ltd. designs, builds, and scales modern digital products
            for ambitious teams across software, healthcare, marketing, and
            talent. From idea to production, we operate as your full-stack
            engineering partner.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26 }}
            className="flex flex-wrap gap-3"
          >
            <Button variant="primary" to="/contact">
              Book a Discovery Call
            </Button>
            <Button variant="ghost" to="/services">
              View Services
            </Button>
          </motion.div>
        </div>

        {/* 3D-style / glass visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative z-10 h-64 sm:h-72 md:h-80 lg:h-96"
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/40 via-background to-secondary/40 blur-3xl" />
          <div className="absolute inset-[6%] rounded-3xl bg-card/80 backdrop-blur-2xl border border-white/10 shadow-2xl shadow-black/60 overflow-hidden">
            <div className="absolute -inset-32 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.45),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(16,185,129,0.45),_transparent_55%)] opacity-80" />
            <div className="relative h-full flex flex-col justify-between p-4 sm:p-5 md:p-6">
              <div>
                <p className="text-xs text-gray-400">Delivery Pulse</p>
                <p className="mt-1 text-lg font-heading">
                  99.9% uptime across production workloads.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 text-xs">
                <div className="rounded-xl bg-white/5 p-3 border border-white/10">
                  <p className="text-[10px] text-gray-400">Time-to-Market</p>
                  <p className="mt-1 text-sm font-semibold">4–8 weeks</p>
                </div>
                <div className="rounded-xl bg-white/5 p-3 border border-white/10">
                  <p className="text-[10px] text-gray-400">Deploys / month</p>
                  <p className="mt-1 text-sm font-semibold">60+</p>
                </div>
                <div className="rounded-xl bg-white/5 p-3 border border-white/10">
                  <p className="text-[10px] text-gray-400">Regions</p>
                  <p className="mt-1 text-sm font-semibold">Global</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Bento grid */}
      <Section
        eyebrow="Core Pillars"
        title="One partner across product, healthcare, growth & talent."
        subtitle="We bring full-stack teams across engineering, healthcare platforms, marketing, and talent so you can scale faster with fewer vendors."
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-4 md:gap-5 md:grid-cols-4 auto-rows-[minmax(160px,1fr)]"
        >
          {bentoItems.map((item, index) => (
            <motion.div
              key={item.title}
              variants={fadeInUp}
              transition={{ duration: 0.5, delay: index * 0.02 }}
              className={
                index === 0
                  ? "md:col-span-2 md:row-span-2"
                  : index === 1
                  ? "md:col-span-2"
                  : ""
              }
            >
              <Card className="h-full flex flex-col justify-between">
                <div className="space-y-3">
                  <p
                    className={`inline-flex rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.18em] ${
                      item.accent === "primary"
                        ? "bg-primary/10 text-primary"
                        : "bg-secondary/10 text-secondary"
                    }`}
                  >
                    {item.title}
                  </p>
                  <p className="text-sm text-gray-300">{item.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Tech stack */}
      <Section
        eyebrow="Tech Stack"
        title="Modern, battle-tested technologies."
        subtitle="We use a pragmatic, modern stack focused on reliability, maintainability, and long-term cost efficiency."
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-white/10 bg-card/70 backdrop-blur-xl p-4 md:p-5"
        >
          <div className="flex flex-wrap gap-3 text-xs md:text-sm">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-gray-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </Section>

      <Section
        eyebrow="Why RV"
        title="Built for fast-moving companies."
        subtitle="Beyond code, we focus on execution discipline, visibility, and outcomes."
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid gap-4 md:grid-cols-3"
        >
          {[
            {
              title: "Product-minded teams",
              text: "Engineering, design, and delivery come together in one accountable team.",
            },
            {
              title: "Execution transparency",
              text: "Weekly demos, clear milestones, and measurable progress from day one.",
            },
            {
              title: "Scale-ready architecture",
              text: "Systems designed for growth, security, and long-term maintainability.",
            },
          ].map((item) => (
            <motion.div key={item.title} variants={fadeInUp}>
              <Card>
                <h3 className="font-heading text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-gray-300">{item.text}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Section>
      </div>
    </div>
  );
}

export default HomePage;

