import { motion } from "motion/react";

const MILESTONES = [
  {
    year: "2018",
    title: "Foundation",
    desc: "Lo KU Na Ma was founded in a 400 sq ft office with a single camera, a borrowed lens kit, and an uncompromising vision for what cinema could be.",
  },
  {
    year: "2020",
    title: "First Feature",
    desc: "Our debut feature premiered at an international film festival to critical recognition, establishing the studio's signature atmospheric storytelling.",
  },
  {
    year: "2022",
    title: "Episodic Expansion",
    desc: "Expanded into serialized storytelling with our first long-form series, bringing the cinematic universe to new formats and global audiences.",
  },
  {
    year: "2024",
    title: "Global Distribution",
    desc: "Secured international distribution for our catalog, bringing Lo KU Na Ma titles to audiences across 40+ territories.",
  },
];

const PRINCIPLES = [
  {
    title: "Atmosphere Over Action",
    desc: "We believe in the power of silence, space, and texture. The most profound moments in cinema are often the ones that hold still.",
  },
  {
    title: "Uncompromised Vision",
    desc: "No creative decision is made by committee. Every frame reflects an intentional artistic choice — not a market calculation.",
  },
  {
    title: "Global Voices",
    desc: "Our stories are told in the languages of their subjects — no translation of culture, only of words.",
  },
  {
    title: "Archive as Legacy",
    desc: "We build films to be rediscovered — works that grow in meaning with each viewing, across generations.",
  },
];

export default function About() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-40 pb-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="max-w-5xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[10px] tracking-[0.35em] uppercase text-primary mb-6">
              The Studio
            </p>
            <h1 className="font-display text-6xl md:text-8xl font-bold text-foreground leading-none mb-10">
              About
              <span className="block text-primary/80">Lo KU Na Ma</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl font-light">
              We are a cinematic universe rooted in the belief that film is the
              highest form of human expression — a medium that can carry both
              the weight of history and the lightness of a single breath.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-24 px-6 bg-card/20 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <p className="text-[10px] tracking-[0.35em] uppercase text-primary mb-4">
              What We Believe
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Creative Principles
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-px bg-white/5">
            {PRINCIPLES.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-background p-10"
              >
                <span className="text-[10px] tracking-[0.3em] uppercase text-primary/60 mb-4 block">
                  0{i + 1}
                </span>
                <h3 className="font-display text-2xl font-semibold text-foreground mb-4">
                  {p.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {p.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <p className="text-[10px] tracking-[0.35em] uppercase text-primary mb-4">
              Our Journey
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Studio Milestones
            </h2>
          </motion.div>
          <div className="relative">
            <div className="absolute left-16 top-0 bottom-0 w-px bg-white/10" />
            <div className="space-y-12">
              {MILESTONES.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="relative flex gap-10"
                >
                  <div className="w-16 flex-shrink-0 text-right">
                    <span className="text-sm font-display text-primary font-semibold">
                      {m.year}
                    </span>
                  </div>
                  <div className="relative pl-6">
                    <div
                      className="absolute -left-[1px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary border-2 border-background"
                      style={{ transform: "translateX(-50%)" }}
                    />
                    <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                      {m.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {m.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
