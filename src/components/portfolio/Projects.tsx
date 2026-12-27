import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { useGithubProjects } from "@/hooks/useGithubProjects";
import type { GithubProject } from "@/lib/github/types";
import { format } from "date-fns";
import { FeaturedProjectCard, TechList, ProjectLinkButtons } from "./FeaturedProject";
import { FeaturedSkeleton, ProjectSkeleton } from "./ProjectSkeletons";
import { featuredProject } from "@/data/portfolio";


function CallManagementCard() {
  return (
    <Reveal>
      <article className="panel rounded-2xl p-6 sm:p-8 transition-colors hover:border-primary/30">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Featured project — live demo</span>
        <h3 className="mt-3 text-2xl font-semibold leading-snug">{featuredProject.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{featuredProject.description}</p>
        <div className="mt-5"><TechList tech={featuredProject.tech} /></div>
        <div className="mt-5 rounded-lg border border-border bg-surface-2/60 p-4 text-sm">
          <p className="font-medium">{featuredProject.demoLogin.label}</p>
          <p className="mt-1 font-mono text-xs text-muted-foreground">{featuredProject.demoLogin.email} / {featuredProject.demoLogin.password}</p>
          <p className="mt-2 text-xs text-muted-foreground">{featuredProject.note}</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <a href={featuredProject.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-primary/40 bg-primary/10 px-3.5 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/20"><ExternalLink className="h-4 w-4" /> Live Demo</a>
          <a href={featuredProject.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-border px-3.5 py-2 text-sm text-foreground transition-colors hover:bg-surface-2"><Github className="h-4 w-4" /> GitHub</a>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<GithubProject | null>(null);
  const { data: projects, isLoading, isError, error, refetch } = useGithubProjects();

  if (isLoading) {
    return (
      <Section id="projects" eyebrow="Projects" title="What I have built" description="Selected work, starting with my final-year project.">
        <CallManagementCard />
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <ProjectSkeleton />
          <ProjectSkeleton />
          <ProjectSkeleton />
        </div>
      </Section>
    );
  }

  if (isError) {
    return (
      <Section id="projects" eyebrow="Projects" title="What I have built" description="Selected work, starting with my final-year project.">
        <CallManagementCard />
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">
            More projects on GitHub.
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            <button onClick={() => refetch()} className="rounded-md border border-border px-3.5 py-2 text-sm text-foreground transition-colors hover:bg-surface-2">
              Retry
            </button>
            <a href="https://github.com/saades-safryouy" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-border px-3.5 py-2 text-sm text-foreground transition-colors hover:bg-surface-2">
              <Github className="h-4 w-4" /> View on GitHub
            </a>
          </div>
        </div>
      </Section>
    );
  }

  const allProjects = projects ?? [];
  const featured = allProjects.find((p) => p.featured);
  const others = allProjects.filter((p) => !p.featured && p.name !== "call_management");

  if (allProjects.length === 0) {
    return (
      <Section id="projects" eyebrow="Projects" title="What I have built" description="Selected work, starting with my final-year project.">
        <CallManagementCard />
      </Section>
    );
  }

  return (
    <Section id="projects" eyebrow="Projects" title="What I have built" description="Selected work, starting with my final-year project.">
      <CallManagementCard />
      {featured && featured.name !== "call_management" ? <div className="mt-6"><FeaturedProjectCard featured={featured} onDetails={() => setSelected(featured)} /></div> : null}

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {others.map((project, i) => (
          <Reveal key={`${project.name}-${i}`} delay={i * 0.06}>
            <article className="panel flex h-full flex-col rounded-xl p-6 transition-colors hover:border-primary/30">
              <h3 className="mt-4 text-lg font-semibold">{project.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {project.description ?? "No description provided."}
              </p>
              <div className="mt-5"><TechList tech={project.tech} /></div>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Github className="h-3.5 w-3.5" />{project.stars} star{project.stars !== 1 ? "s" : ""}</span>
                <span className="flex items-center gap-1">Last updated: {format(new Date(project.updatedAt), "MMM d, yyyy")}</span>
              </div>
              <div className="mt-5"><ProjectLinkButtons project={project} onDetails={() => setSelected(project)} /></div>
            </article>
          </Reveal>
        ))}
      </div>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl">{selected?.name}</DialogTitle>
            <DialogDescription>{selected?.description ?? "No description provided."}</DialogDescription>
          </DialogHeader>
          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Stack</h4>
            <div className="mt-3">{selected ? <TechList tech={selected.tech} /> : null}</div>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><Github className="h-3.5 w-3.5" />{selected?.stars} star{selected?.stars !== 1 ? "s" : ""}</span>
            <span className="flex items-center gap-1">Last updated: {selected ? format(new Date(selected.updatedAt), "MMM d, yyyy") : null}</span>
            {selected?.demo && (
              <a href={selected.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-primary hover:underline">
                <ExternalLink className="h-3.5 w-3.5" />Live Demo
              </a>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </Section>
  );
}