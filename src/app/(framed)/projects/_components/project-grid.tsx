"use client"

import { type CSSProperties, useMemo, useState } from "react"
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
        variant="connected"
        aria-label={projectsPage.filtersLabel}
        value={[active]}
        onValueChange={([next]) => setActive(next)}
        deselectable={false}
        className="flex-wrap gap-0.5"
      >
        {tabs.map((tab) => (
          <ToggleGroupItem key={tab} value={tab} className="h-10 px-5">
            {tab}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <div
        className={cn(
          "mt-8 grid gap-4 sm:grid-cols-2",
          projects.length >= 3 ? "lg:grid-cols-3" : "max-w-4xl",
        )}
      >
        {visible.map((project, i) => (
          <div key={project.slug} className="rise" style={{ "--i": i } as CSSProperties}>
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </div>
  )
}
