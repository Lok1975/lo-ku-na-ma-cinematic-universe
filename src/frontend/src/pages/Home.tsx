import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Play } from "lucide-react";
import { motion } from "motion/react";
import type { Project } from "../backend.d";
import ProjectCard from "../components/ProjectCard";
import { SAMPLE_PROJECTS } from "../data/sampleProjects";
import type { SampleProject } from "../data/sampleProjects";
import { useListFeaturedProjects } from "../hooks/useQueries";

export default function Home() {
  const { data: featuredProjects, isLoading } = useListFeaturedProjects();

  const displayProjects: (Project | SampleProject)[] =
    featuredProjects && featuredProjects.length > 0
      ? featuredProjects
      : SAMPLE_PROJECTS.filter((p) => p.featured);

  return (
    <main>
      {/* Hero */}
      <section
        data-ocid="home.hero_section"
        className="letterbox relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden film-grain"
      >
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/generated/hero-cinematic-bg.dim_1920x1080.jpg"
            alt=""
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background/90" />
        </div>

        <div className="relative z-30 text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.4em" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <p className="text-[10px] tracking-[0.4em] uppercase text-primary/80 mb-6 font-medium">
              A Cinematic Universe
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="font-display text-6xl md:text-8xl lg:text-9xl font-bold text-foreground leading-none tracking-tight mb-6"
          >
            LO KU
            <span className="block text-primary">NA MA</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
            className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed mb-10"
          >
            Stories that outlast the credits. A studio committed to cinema that
            moves, unsettles, and endures.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="flex items-center justify-center gap-4"
          >
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs tracking-[0.2em] uppercase px-8 py-6"
            >
              <Link to="/projects">
                <Play className="w-3.5 h-3.5 mr-2" />
                Explore Projects
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              size="lg"
              className="border border-white/20 hover:bg-white/5 text-xs tracking-[0.2em] uppercase px-8 py-6"
            >
              <Link to="/about">Our Story</Link>
            </Button>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.8 }}
          >
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Projects */}
      <section
        data-ocid="home.featured_section"
        className="py-24 px-6 max-w-7xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-primary mb-3">
              Selected Works
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Featured Projects
            </h2>
          </div>
          <Link
            to="/projects"
            className="hidden md:block text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-primary transition-colors border-b border-muted-foreground/30 pb-0.5"
          >
            View All →
          </Link>
        </motion.div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {"abcd".split("").map((k) => (
              <div
                key={k}
                className="aspect-[2/3] bg-muted rounded-sm animate-pulse"
              />
            ))}
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            variants={{
              visible: { transition: { staggerChildren: 0.1 } },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {displayProjects.slice(0, 4).map((project, i) => (
              <motion.div
                key={project.id.toString()}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
              >
                <ProjectCard project={project} index={i + 1} />
              </motion.div>
            ))}
          </motion.div>
        )}

        <div className="mt-8 text-center md:hidden">
          <Button
            asChild
            variant="ghost"
            className="text-xs tracking-[0.2em] uppercase border border-white/10"
          >
            <Link to="/projects">View All Projects</Link>
          </Button>
        </div>
      </section>

      {/* Studio Ethos */}
      <section className="py-24 border-t border-white/5 bg-card/30">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[10px] tracking-[0.35em] uppercase text-primary mb-6">
              Studio Philosophy
            </p>
            <blockquote className="font-display text-2xl md:text-4xl text-foreground/90 leading-relaxed font-medium italic max-w-3xl mx-auto">
              "We make films for the silences between words — for the moments
              that language cannot hold."
            </blockquote>
            <p className="mt-8 text-sm text-muted-foreground tracking-wider">
              — Lok KNM, Founder & Director
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
