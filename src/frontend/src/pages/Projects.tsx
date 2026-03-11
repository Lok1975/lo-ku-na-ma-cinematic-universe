import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { ProjectType } from "../backend.d";
import type { Project } from "../backend.d";
import ProjectCard from "../components/ProjectCard";
import { SAMPLE_PROJECTS } from "../data/sampleProjects";
import type { SampleProject } from "../data/sampleProjects";
import { useListProjects } from "../hooks/useQueries";

type FilterTab = "all" | "film" | "series" | "show";

export default function Projects() {
  const [filter, setFilter] = useState<FilterTab>("all");
  const { data: backendProjects, isLoading } = useListProjects();

  const allProjects: (Project | SampleProject)[] =
    backendProjects && backendProjects.length > 0
      ? backendProjects
      : SAMPLE_PROJECTS;

  const filtered =
    filter === "all"
      ? allProjects
      : allProjects.filter((p) => p.projectType === (filter as ProjectType));

  return (
    <main className="min-h-screen pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-[10px] tracking-[0.35em] uppercase text-primary mb-4">
            The Catalog
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-6">
            Projects
          </h1>
          <p className="text-muted-foreground max-w-xl leading-relaxed">
            Every title in the Lo KU Na Ma universe — from debut features to
            ongoing episodic work. Filtered by form, unified by vision.
          </p>
        </motion.div>

        <Tabs
          value={filter}
          onValueChange={(v) => setFilter(v as FilterTab)}
          className="mb-12"
        >
          <TabsList
            className="bg-card border border-white/10 rounded-sm p-1 gap-1"
            data-ocid="projects.filter.tab"
          >
            {(["all", "film", "series", "show"] as FilterTab[]).map((tab) => (
              <TabsTrigger
                key={tab}
                value={tab}
                className="text-[10px] tracking-[0.2em] uppercase rounded-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-5 py-2"
              >
                {tab === "all"
                  ? "All"
                  : tab === "film"
                    ? "Films"
                    : tab === "series"
                      ? "Series"
                      : "Shows"}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {isLoading ? (
          <div
            data-ocid="projects.list"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            {"abcdefgh".split("").map((k) => (
              <div
                key={k}
                className="aspect-[2/3] bg-muted rounded-sm animate-pulse"
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div data-ocid="projects.empty_state" className="text-center py-32">
            <p className="text-muted-foreground text-sm tracking-wider">
              No projects found in this category.
            </p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              data-ocid="projects.list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            >
              {filtered.map((project, i) => (
                <ProjectCard
                  key={project.id.toString()}
                  project={project}
                  index={i + 1}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </main>
  );
}
