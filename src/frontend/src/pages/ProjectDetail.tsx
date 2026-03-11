import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Play } from "lucide-react";
import { motion } from "motion/react";
import { ProjectType, Status } from "../backend.d";
import { SAMPLE_PROJECTS } from "../data/sampleProjects";
import { useGetProject } from "../hooks/useQueries";

function statusBadge(status: Status) {
  switch (status) {
    case Status.released:
      return (
        <Badge className="bg-green-900/60 text-green-400 border-green-700/40 tracking-widest uppercase text-[10px]">
          Released
        </Badge>
      );
    case Status.production:
      return (
        <Badge className="bg-amber-900/60 text-amber-400 border-amber-700/40 tracking-widest uppercase text-[10px]">
          In Production
        </Badge>
      );
    case Status.development:
      return (
        <Badge className="bg-zinc-800/60 text-zinc-400 border-zinc-600/40 tracking-widest uppercase text-[10px]">
          Development
        </Badge>
      );
  }
}

function typeLabel(type: ProjectType) {
  switch (type) {
    case ProjectType.film:
      return "Feature Film";
    case ProjectType.series:
      return "Series";
    case ProjectType.show:
      return "Show";
  }
}

export default function ProjectDetail() {
  const { id } = useParams({ from: "/projects/$id" });
  const numericId = id ? BigInt(id) : null;

  const { data: backendProject, isLoading, isError } = useGetProject(numericId);

  const project =
    backendProject ?? SAMPLE_PROJECTS.find((p) => p.id === numericId);

  if (isLoading) {
    return (
      <main
        className="min-h-screen pt-24 flex items-center justify-center"
        data-ocid="project_detail.section"
      >
        <div className="text-center space-y-4">
          <div className="w-64 h-96 bg-muted rounded-sm animate-pulse mx-auto" />
          <div className="w-48 h-6 bg-muted rounded animate-pulse mx-auto" />
        </div>
      </main>
    );
  }

  if ((isError || !project) && !isLoading) {
    return (
      <main
        className="min-h-screen pt-24 flex items-center justify-center"
        data-ocid="project_detail.section"
      >
        <div className="text-center">
          <p className="text-muted-foreground mb-6">Project not found.</p>
          <Button asChild variant="ghost">
            <Link to="/projects">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Projects
            </Link>
          </Button>
        </div>
      </main>
    );
  }

  if (!project) return null;

  const isYouTube =
    project.trailerUrl?.includes("youtube.com") ||
    project.trailerUrl?.includes("youtu.be");
  const embedUrl = isYouTube
    ? project.trailerUrl
        .replace("watch?v=", "embed/")
        .replace("youtu.be/", "youtube.com/embed/")
    : null;

  return (
    <main data-ocid="project_detail.section" className="min-h-screen">
      {/* Full-bleed cover */}
      <div className="relative h-[70vh] min-h-[480px] overflow-hidden">
        <img
          src={project.coverImageUrl}
          alt={project.title}
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />

        <div className="absolute top-24 left-6 z-20">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="text-white/70 hover:text-white hover:bg-white/10"
          >
            <Link to="/projects">
              <ArrowLeft className="w-4 h-4 mr-2" />
              All Projects
            </Link>
          </Button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute bottom-0 left-0 right-0 p-8 md:p-16 z-10"
        >
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              {statusBadge(project.status)}
              <span className="text-[10px] tracking-[0.2em] uppercase text-white/50">
                {typeLabel(project.projectType)}
              </span>
              <span className="text-[10px] tracking-widest text-white/40">
                {project.year.toString()}
              </span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-none mb-3">
              {project.title}
            </h1>
            <p className="text-white/50 text-sm tracking-wider">
              {project.genre}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Detail content */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid md:grid-cols-3 gap-12"
        >
          <div className="md:col-span-2">
            <h2 className="text-[10px] tracking-[0.3em] uppercase text-primary mb-5">
              Synopsis
            </h2>
            <p className="text-foreground/80 leading-relaxed text-lg font-light">
              {project.synopsis}
            </p>

            {embedUrl && (
              <div className="mt-10">
                <h2 className="text-[10px] tracking-[0.3em] uppercase text-primary mb-5">
                  Trailer
                </h2>
                <div className="aspect-video bg-card rounded-sm overflow-hidden">
                  <iframe
                    src={embedUrl}
                    className="w-full h-full"
                    allowFullScreen
                    title={`${project.title} trailer`}
                  />
                </div>
              </div>
            )}

            {project.trailerUrl && !embedUrl && (
              <Button
                asChild
                className="mt-8 bg-primary text-primary-foreground text-xs tracking-widest uppercase"
              >
                <a
                  href={project.trailerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Play className="w-3.5 h-3.5 mr-2" />
                  Watch Trailer
                </a>
              </Button>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-2">
                Format
              </p>
              <p className="text-sm text-foreground">
                {typeLabel(project.projectType)}
              </p>
            </div>
            <div>
              <p className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-2">
                Year
              </p>
              <p className="text-sm text-foreground">
                {project.year.toString()}
              </p>
            </div>
            <div>
              <p className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-2">
                Genre
              </p>
              <p className="text-sm text-foreground">{project.genre}</p>
            </div>
            <div>
              <p className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-2">
                Status
              </p>
              {statusBadge(project.status)}
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
