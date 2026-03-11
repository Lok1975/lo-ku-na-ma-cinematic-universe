import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { KeyRound, Loader2, Lock, Pencil, Plus, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Project } from "../backend.d";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  ProjectType,
  Status,
  hashPassword,
  useCreateInvestorContent,
  useCreateProject,
  useDeleteProject,
  useIsCallerAdmin,
  useListProjects,
  useSetInvestorPassword,
  useUpdateProject,
} from "../hooks/useQueries";

function emptyProject(): Omit<Project, "id" | "createdAt"> {
  return {
    title: "",
    projectType: ProjectType.film,
    year: BigInt(new Date().getFullYear()),
    genre: "",
    synopsis: "",
    status: Status.development,
    coverImageUrl: "",
    trailerUrl: "",
    featured: false,
  };
}

interface ProjectFormProps {
  initial: Omit<Project, "id" | "createdAt">;
  onSave: (p: Omit<Project, "id" | "createdAt">) => void;
  onCancel: () => void;
  isPending: boolean;
}

function ProjectForm({
  initial,
  onSave,
  onCancel,
  isPending,
}: ProjectFormProps) {
  const [form, setForm] = useState<Omit<Project, "id" | "createdAt">>(initial);

  function field<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="space-y-4 mt-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2 space-y-1.5">
          <Label className="text-[10px] tracking-widest uppercase text-muted-foreground">
            Title
          </Label>
          <Input
            value={form.title}
            onChange={(e) => field("title", e.target.value)}
            className="bg-background border-white/10 rounded-sm"
            placeholder="Project title"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-[10px] tracking-widest uppercase text-muted-foreground">
            Type
          </Label>
          <Select
            value={form.projectType}
            onValueChange={(v) => field("projectType", v as ProjectType)}
          >
            <SelectTrigger className="bg-background border-white/10 rounded-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-white/10">
              <SelectItem value={ProjectType.film}>Film</SelectItem>
              <SelectItem value={ProjectType.series}>Series</SelectItem>
              <SelectItem value={ProjectType.show}>Show</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label className="text-[10px] tracking-widest uppercase text-muted-foreground">
            Status
          </Label>
          <Select
            value={form.status}
            onValueChange={(v) => field("status", v as Status)}
          >
            <SelectTrigger className="bg-background border-white/10 rounded-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-white/10">
              <SelectItem value={Status.development}>Development</SelectItem>
              <SelectItem value={Status.production}>Production</SelectItem>
              <SelectItem value={Status.released}>Released</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label className="text-[10px] tracking-widest uppercase text-muted-foreground">
            Year
          </Label>
          <Input
            type="number"
            value={form.year.toString()}
            onChange={(e) => field("year", BigInt(e.target.value || "2024"))}
            className="bg-background border-white/10 rounded-sm"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-[10px] tracking-widest uppercase text-muted-foreground">
            Genre
          </Label>
          <Input
            value={form.genre}
            onChange={(e) => field("genre", e.target.value)}
            className="bg-background border-white/10 rounded-sm"
            placeholder="Drama, Thriller…"
          />
        </div>
        <div className="col-span-2 space-y-1.5">
          <Label className="text-[10px] tracking-widest uppercase text-muted-foreground">
            Cover Image URL
          </Label>
          <Input
            value={form.coverImageUrl}
            onChange={(e) => field("coverImageUrl", e.target.value)}
            className="bg-background border-white/10 rounded-sm"
            placeholder="https://…"
          />
        </div>
        <div className="col-span-2 space-y-1.5">
          <Label className="text-[10px] tracking-widest uppercase text-muted-foreground">
            Trailer URL
          </Label>
          <Input
            value={form.trailerUrl}
            onChange={(e) => field("trailerUrl", e.target.value)}
            className="bg-background border-white/10 rounded-sm"
            placeholder="https://youtube.com/…"
          />
        </div>
        <div className="col-span-2 space-y-1.5">
          <Label className="text-[10px] tracking-widest uppercase text-muted-foreground">
            Synopsis
          </Label>
          <Textarea
            value={form.synopsis}
            onChange={(e) => field("synopsis", e.target.value)}
            rows={4}
            className="bg-background border-white/10 rounded-sm resize-none"
            placeholder="Project synopsis…"
          />
        </div>
        <div className="col-span-2 flex items-center gap-3">
          <input
            type="checkbox"
            id="featured-check"
            checked={form.featured}
            onChange={(e) => field("featured", e.target.checked)}
            className="accent-primary"
          />
          <Label
            htmlFor="featured-check"
            className="text-sm text-muted-foreground cursor-pointer"
          >
            Featured on homepage
          </Label>
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <Button
          onClick={() => onSave(form)}
          disabled={isPending}
          data-ocid="admin.save_button"
          className="flex-1 bg-primary text-primary-foreground text-xs tracking-widest uppercase rounded-sm"
        >
          {isPending ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin mr-2" />
          ) : null}
          {isPending ? "Saving…" : "Save Project"}
        </Button>
        <Button
          variant="ghost"
          onClick={onCancel}
          className="text-xs rounded-sm"
        >
          Cancel
        </Button>
      </div>
    </div>
  );
}

export default function Admin() {
  const { identity, login, isLoggingIn } = useInternetIdentity();
  const { data: isAdmin, isLoading: isCheckingAdmin } = useIsCallerAdmin();
  const { data: projects, isLoading: projectsLoading } = useListProjects();

  const createProject = useCreateProject();
  const updateProject = useUpdateProject();
  const deleteProject = useDeleteProject();
  const createContent = useCreateInvestorContent();
  const setPassword = useSetInvestorPassword();

  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [newContentTitle, setNewContentTitle] = useState("");
  const [newContentBody, setNewContentBody] = useState("");

  if (!identity) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Lock className="w-10 h-10 text-muted-foreground mx-auto mb-6" />
          <h1 className="font-display text-3xl font-bold text-foreground mb-3">
            Admin Access
          </h1>
          <p className="text-muted-foreground mb-8">
            Please log in to access the admin panel.
          </p>
          <Button
            onClick={login}
            disabled={isLoggingIn}
            className="bg-primary text-primary-foreground text-xs tracking-widest uppercase"
          >
            {isLoggingIn ? (
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
            ) : null}
            {isLoggingIn ? "Connecting…" : "Login"}
          </Button>
        </div>
      </main>
    );
  }

  if (isCheckingAdmin) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Lock className="w-10 h-10 text-destructive mx-auto mb-6" />
          <h1 className="font-display text-3xl font-bold text-foreground mb-3">
            Access Denied
          </h1>
          <p className="text-muted-foreground">
            Your account does not have admin privileges.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-24 pb-24" data-ocid="admin.panel">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <p className="text-[10px] tracking-[0.35em] uppercase text-primary mb-4">
            Studio Management
          </p>
          <h1 className="font-display text-5xl font-bold text-foreground">
            Admin Dashboard
          </h1>
        </motion.div>

        <Tabs defaultValue="projects">
          <TabsList className="bg-card border border-white/10 rounded-sm p-1 mb-10">
            <TabsTrigger
              value="projects"
              className="text-[10px] tracking-widest uppercase rounded-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-2"
            >
              Projects
            </TabsTrigger>
            <TabsTrigger
              value="investor"
              className="text-[10px] tracking-widest uppercase rounded-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-2"
            >
              Investor Room
            </TabsTrigger>
          </TabsList>

          {/* Projects Tab */}
          <TabsContent value="projects">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                All Projects
              </h2>
              <Dialog open={showCreate} onOpenChange={setShowCreate}>
                <DialogTrigger asChild>
                  <Button
                    data-ocid="admin.create_button"
                    className="bg-primary text-primary-foreground text-xs tracking-widest uppercase rounded-sm"
                  >
                    <Plus className="w-3.5 h-3.5 mr-2" />
                    Add Project
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-card border-white/10 max-w-lg">
                  <DialogHeader>
                    <DialogTitle className="font-display text-xl">
                      New Project
                    </DialogTitle>
                  </DialogHeader>
                  <ProjectForm
                    initial={emptyProject()}
                    isPending={createProject.isPending}
                    onCancel={() => setShowCreate(false)}
                    onSave={(data) => {
                      const project: Project = {
                        ...data,
                        id: 0n,
                        createdAt: BigInt(Date.now()),
                      };
                      createProject.mutate(project, {
                        onSuccess: () => {
                          setShowCreate(false);
                          toast.success("Project created");
                        },
                        onError: () => toast.error("Failed to create project"),
                      });
                    }}
                  />
                </DialogContent>
              </Dialog>
            </div>

            {projectsLoading ? (
              <div className="space-y-3">
                {"abcd".split("").map((k) => (
                  <div
                    key={k}
                    className="h-16 bg-muted rounded-sm animate-pulse"
                  />
                ))}
              </div>
            ) : !projects || projects.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                No projects yet.
              </div>
            ) : (
              <div className="space-y-2">
                {projects.map((project, i) => (
                  <div
                    key={project.id.toString()}
                    className="flex items-center gap-4 bg-card border border-white/8 rounded-sm px-5 py-4"
                  >
                    <div className="w-10 h-14 rounded-sm overflow-hidden bg-muted flex-shrink-0">
                      {project.coverImageUrl && (
                        <img
                          src={project.coverImageUrl}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground truncate">
                        {project.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {project.genre} · {project.year.toString()}
                      </p>
                    </div>
                    <Badge className="text-[9px] tracking-widest uppercase hidden md:flex">
                      {project.status}
                    </Badge>
                    <div className="flex gap-2">
                      <Dialog
                        open={editingProject?.id === project.id}
                        onOpenChange={(o) => !o && setEditingProject(null)}
                      >
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="w-8 h-8 text-muted-foreground hover:text-foreground"
                            onClick={() => setEditingProject(project)}
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-card border-white/10 max-w-lg">
                          <DialogHeader>
                            <DialogTitle className="font-display text-xl">
                              Edit Project
                            </DialogTitle>
                          </DialogHeader>
                          {editingProject && (
                            <ProjectForm
                              initial={editingProject}
                              isPending={updateProject.isPending}
                              onCancel={() => setEditingProject(null)}
                              onSave={(data) => {
                                updateProject.mutate(
                                  {
                                    id: editingProject.id,
                                    project: {
                                      ...data,
                                      id: editingProject.id,
                                      createdAt: editingProject.createdAt,
                                    },
                                  },
                                  {
                                    onSuccess: () => {
                                      setEditingProject(null);
                                      toast.success("Project updated");
                                    },
                                    onError: () =>
                                      toast.error("Failed to update"),
                                  },
                                );
                              }}
                            />
                          )}
                        </DialogContent>
                      </Dialog>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="w-8 h-8 text-muted-foreground hover:text-destructive"
                        data-ocid={`admin.delete_button.${i + 1}`}
                        onClick={() => {
                          deleteProject.mutate(project.id, {
                            onSuccess: () => toast.success("Project deleted"),
                            onError: () => toast.error("Failed to delete"),
                          });
                        }}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Investor Tab */}
          <TabsContent value="investor" className="space-y-10">
            <div className="bg-card border border-white/8 rounded-sm p-8">
              <div className="flex items-center gap-3 mb-6">
                <KeyRound className="w-5 h-5 text-primary" />
                <h3 className="font-display text-xl font-semibold text-foreground">
                  Set Room Password
                </h3>
              </div>
              <div className="flex gap-3 max-w-md">
                <Input
                  type="password"
                  placeholder="New password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="bg-background border-white/10 rounded-sm flex-1"
                />
                <Button
                  disabled={setPassword.isPending || !newPassword}
                  onClick={async () => {
                    const hash = await hashPassword(newPassword);
                    setPassword.mutate(hash, {
                      onSuccess: () => {
                        setNewPassword("");
                        toast.success("Password updated");
                      },
                      onError: () => toast.error("Failed to update password"),
                    });
                  }}
                  className="bg-primary text-primary-foreground text-xs tracking-widest uppercase rounded-sm"
                >
                  {setPassword.isPending ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    "Set"
                  )}
                </Button>
              </div>
            </div>

            <div className="bg-card border border-white/8 rounded-sm p-8">
              <h3 className="font-display text-xl font-semibold text-foreground mb-6">
                Add Investor Content
              </h3>
              <div className="space-y-4 max-w-lg">
                <Input
                  placeholder="Content title"
                  value={newContentTitle}
                  onChange={(e) => setNewContentTitle(e.target.value)}
                  className="bg-background border-white/10 rounded-sm"
                />
                <Textarea
                  placeholder="Content body…"
                  rows={5}
                  value={newContentBody}
                  onChange={(e) => setNewContentBody(e.target.value)}
                  className="bg-background border-white/10 rounded-sm resize-none"
                />
                <Button
                  disabled={
                    createContent.isPending ||
                    !newContentTitle ||
                    !newContentBody
                  }
                  onClick={() => {
                    createContent.mutate(
                      { title: newContentTitle, body: newContentBody },
                      {
                        onSuccess: () => {
                          setNewContentTitle("");
                          setNewContentBody("");
                          toast.success("Content added");
                        },
                        onError: () => toast.error("Failed to add content"),
                      },
                    );
                  }}
                  className="bg-primary text-primary-foreground text-xs tracking-widest uppercase rounded-sm"
                >
                  {createContent.isPending ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin mr-2" />
                  ) : (
                    <Plus className="w-3.5 h-3.5 mr-2" />
                  )}
                  Add Content
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
