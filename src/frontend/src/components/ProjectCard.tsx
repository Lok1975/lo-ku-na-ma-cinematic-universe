import { Badge } from "@/components/ui/badge";
import { Link } from "@tanstack/react-router";
import { type Project, ProjectType, Status } from "../backend.d";
import type { SampleProject } from "../data/sampleProjects";

type AnyProject = Project | SampleProject;

function statusBadge(status: Status) {
  switch (status) {
    case Status.released:
      return (
        <Badge className="bg-green-900/60 text-green-400 border-green-700/40 text-[10px] tracking-widest uppercase">
          Released
        </Badge>
      );
    case Status.production:
      return (
        <Badge className="bg-amber-900/60 text-amber-400 border-amber-700/40 text-[10px] tracking-widest uppercase">
          Production
        </Badge>
      );
    case Status.development:
      return (
        <Badge className="bg-zinc-800/60 text-zinc-400 border-zinc-600/40 text-[10px] tracking-widest uppercase">
          Development
        </Badge>
      );
  }
}

function typeLabel(type: ProjectType) {
  switch (type) {
    case ProjectType.film:
      return "Film";
    case ProjectType.series:
      return "Series";
    case ProjectType.show:
      return "Show";
  }
}

interface ProjectCardProps {
  project: AnyProject;
  index?: number;
}

export default function ProjectCard({ project, index = 1 }: ProjectCardProps) {
  return (
    <Link
      to="/projects/$id"
      params={{ id: project.id.toString() }}
      data-ocid={`projects.item.${index}`}
      className="project-card block rounded-sm overflow-hidden bg-card group"
    >
      <div className="aspect-[2/3] overflow-hidden bg-muted relative">
        <img
          src={project.coverImageUrl}
          alt={project.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="card-overlay" />
        <div className="card-info">
          <div className="flex items-center gap-2 mb-2">
            {statusBadge(project.status)}
            <span className="text-[10px] tracking-widest uppercase text-white/50">
              {typeLabel(project.projectType)}
            </span>
          </div>
          <h3 className="font-display text-white font-semibold text-lg leading-tight">
            {project.title}
          </h3>
          <p className="text-white/60 text-xs mt-1">
            {project.genre} · {project.year.toString()}
          </p>
        </div>
      </div>
    </Link>
  );
}
