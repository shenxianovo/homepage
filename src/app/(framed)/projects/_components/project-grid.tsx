"use client"

import { useMemo, useState } from "react"
import type { Project } from "#site/content"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { projectsPage } from "@/data/site"
import { cn } from "@/lib/utils"
import { ProjectCard } from "./project-card"

const ALL = projectsPage.all

export function ProjectGrid({ projects, types }: { projects: Project[]; types: string[] }) {
  const [active, setActive] = useState(ALL)
  const tabs = [ALL, ...types]

  const visible = useMemo(
    () => (active === ALL ? projects : projects.filter((p) => p.types.includes(active))),
    [active, projects],
  )

  return (
    <div>
      <ToggleGroup
        variant="chip"
        aria-label={projectsPage.filtersLabel}
        value={[active]}
        onValueChange={([next]) => setActive(next)}
        deselectable={false}
        className="flex-wrap gap-2"
      >
        {tabs.map((tab) => (
          <ToggleGroupItem key={tab} value={tab} className="px-4 py-2">
            {tab}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <div
        className={cn(
          "mt-8 grid gap-6 sm:grid-cols-2",
          projects.length >= 3 ? "lg:grid-cols-3" : "max-w-4xl",
        )}
      >
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  )
}
