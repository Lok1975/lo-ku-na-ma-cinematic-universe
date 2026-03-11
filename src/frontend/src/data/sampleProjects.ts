import { ProjectType, Status } from "../backend.d";

export interface SampleProject {
  id: bigint;
  title: string;
  projectType: ProjectType;
  year: bigint;
  genre: string;
  synopsis: string;
  status: Status;
  coverImageUrl: string;
  trailerUrl: string;
  featured: boolean;
  createdAt: bigint;
}

export const SAMPLE_PROJECTS: SampleProject[] = [
  {
    id: 1n,
    title: "Echoes of the Void",
    projectType: ProjectType.film,
    year: 2024n,
    genre: "Drama",
    synopsis:
      "A reclusive philosopher discovers a signal from an uninhabited island that rewrites everything she thought she knew about consciousness and time. A meditative journey into silence and the spaces between thought.",
    status: Status.released,
    coverImageUrl: "/assets/generated/project-echoes-of-void.dim_800x1200.jpg",
    trailerUrl: "",
    featured: true,
    createdAt: 1700000000000000000n,
  },
  {
    id: 2n,
    title: "Neon Requiem",
    projectType: ProjectType.series,
    year: 2025n,
    genre: "Thriller",
    synopsis:
      "In a rain-soaked megalopolis where memory can be traded like currency, a disgraced detective must recover a stolen recollection before it destroys the city's last honest man. Eight episodes. No mercy.",
    status: Status.production,
    coverImageUrl: "/assets/generated/project-neon-requiem.dim_800x1200.jpg",
    trailerUrl: "",
    featured: true,
    createdAt: 1700000000000000001n,
  },
  {
    id: 3n,
    title: "The Last Meridian",
    projectType: ProjectType.film,
    year: 2023n,
    genre: "Sci-Fi",
    synopsis:
      "On a dying planet circling a cooling star, the final cartographer races to map the edge of the known universe before it collapses. A lyrical elegy for all worlds that end in silence.",
    status: Status.released,
    coverImageUrl: "/assets/generated/project-last-meridian.dim_800x1200.jpg",
    trailerUrl: "",
    featured: true,
    createdAt: 1700000000000000002n,
  },
  {
    id: 4n,
    title: "Blood & Chrysanthemum",
    projectType: ProjectType.film,
    year: 2026n,
    genre: "Historical Epic",
    synopsis:
      "Feudal Japan, 1600. A sworn enemy and a disgraced samurai must forge an uneasy alliance across a battlefield strewn with both bodies and blossoms. Honor is the last thing either can afford.",
    status: Status.development,
    coverImageUrl:
      "/assets/generated/project-blood-chrysanthemum.dim_800x1200.jpg",
    trailerUrl: "",
    featured: false,
    createdAt: 1700000000000000003n,
  },
  {
    id: 5n,
    title: "Static Dreams",
    projectType: ProjectType.show,
    year: 2025n,
    genre: "Horror",
    synopsis:
      "Every night at 3:17 AM, the television turns on by itself. No channel. No signal. Just static — and something watching back. A limited series about transmission, terror, and what we receive in sleep.",
    status: Status.released,
    coverImageUrl: "/assets/generated/project-static-dreams.dim_800x1200.jpg",
    trailerUrl: "",
    featured: false,
    createdAt: 1700000000000000004n,
  },
  {
    id: 6n,
    title: "Parallax",
    projectType: ProjectType.series,
    year: 2024n,
    genre: "Mystery",
    synopsis:
      "Two strangers, cities apart, begin experiencing each other's memories. As their lives intertwine across an impossible distance, they start to suspect they may be the same person — viewed from different angles.",
    status: Status.production,
    coverImageUrl: "/assets/generated/project-parallax.dim_800x1200.jpg",
    trailerUrl: "",
    featured: true,
    createdAt: 1700000000000000005n,
  },
];
