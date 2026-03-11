import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { type Content, type Project, ProjectType, Status } from "../backend.d";
import { useActor } from "./useActor";

export { ProjectType, Status };

export function useListProjects() {
  const { actor, isFetching } = useActor();
  return useQuery<Project[]>({
    queryKey: ["projects"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listProjects();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useListFeaturedProjects() {
  const { actor, isFetching } = useActor();
  return useQuery<Project[]>({
    queryKey: ["projects", "featured"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFeaturedProjects();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetProject(id: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Project>({
    queryKey: ["project", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) throw new Error("No actor or id");
      return actor.getProject(id);
    },
    enabled: !!actor && !isFetching && id !== null,
    retry: false,
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateProject() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (project: Project) => {
      if (!actor) throw new Error("Not connected");
      return actor.createProject(project);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects"] }),
  });
}

export function useUpdateProject() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, project }: { id: bigint; project: Project }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateProject(id, project);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects"] }),
  });
}

export function useDeleteProject() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteProject(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects"] }),
  });
}

export function useGetInvestorContent(passwordHash: Uint8Array | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Content[]>({
    queryKey: [
      "investorContent",
      passwordHash ? Array.from(passwordHash).join(",") : null,
    ],
    queryFn: async () => {
      if (!actor || !passwordHash) return [];
      return actor.getInvestorContent(passwordHash);
    },
    enabled: !!actor && !isFetching && !!passwordHash,
    retry: false,
  });
}

export function useSetInvestorPassword() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: (hash: Uint8Array) => {
      if (!actor) throw new Error("Not connected");
      return actor.setInvestorRoomPasswordHash(hash);
    },
  });
}

export function useCreateInvestorContent() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ title, body }: { title: string; body: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.createInvestorContent(title, body);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["investorContent"] }),
  });
}

export function useUpdateInvestorContent() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      title,
      body,
    }: { id: bigint; title: string; body: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateInvestorContent(id, title, body);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["investorContent"] }),
  });
}

export function useDeleteInvestorContent() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteInvestorContent(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["investorContent"] }),
  });
}

export async function hashPassword(password: string): Promise<Uint8Array> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return new Uint8Array(hashBuffer);
}
