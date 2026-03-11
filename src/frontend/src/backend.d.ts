import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Project {
    id: bigint;
    status: Status;
    coverImageUrl: string;
    title: string;
    featured: boolean;
    projectType: ProjectType;
    createdAt: bigint;
    year: bigint;
    trailerUrl: string;
    synopsis: string;
    genre: string;
}
export interface UserProfile {
    name: string;
}
export interface Content {
    id: bigint;
    title: string;
    body: string;
    createdAt: bigint;
}
export enum ProjectType {
    film = "film",
    show = "show",
    series = "series"
}
export enum Status {
    production = "production",
    released = "released",
    development = "development"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createInvestorContent(title: string, body: string): Promise<bigint>;
    createProject(project: Project): Promise<bigint>;
    deleteInvestorContent(id: bigint): Promise<void>;
    deleteProject(id: bigint): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getInvestorContent(passwordHash: Uint8Array): Promise<Array<Content>>;
    getProject(id: bigint): Promise<Project>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    listFeaturedProjects(): Promise<Array<Project>>;
    listProjects(): Promise<Array<Project>>;
    listProjectsByStatus(status: Status): Promise<Array<Project>>;
    listProjectsByType(projectType: ProjectType): Promise<Array<Project>>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    setInvestorRoomPasswordHash(passwordHash: Uint8Array): Promise<void>;
    updateInvestorContent(id: bigint, title: string, body: string): Promise<void>;
    updateProject(id: bigint, updatedProject: Project): Promise<void>;
}
