import {
  IconBriefcase,
  IconCheck,
  IconClock,
  IconCode,
  IconFolderCode,
} from "@tabler/icons-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { type Project } from "@/data/profiles"

type Props = {
  name: string
  Specialisation: string
  YOE: number
  employed: boolean
  projects: Project[]
}

export function SectionCards({
  name,
  Specialisation,
  YOE,
  employed,
  projects,
}: Props) {
  const projectCount = projects.length
  const projectTitles = projects.map((p) => p.title)
  const stacks = Array.from(
    new Set(
      projects.flatMap((p) =>
        (p.stack ?? "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      )
    )
  )

  const projectSummary =
    projectCount === 0
      ? "No shipped projects listed yet"
      : projectCount === 1
        ? `Featured: ${projectTitles[0]}`
        : `${projectTitles.slice(0, 2).join(" · ")}${projectCount > 2 ? ` +${projectCount - 2}` : ""}`

  const experienceTier =
    YOE < 1 ? "Entry" : YOE < 3 ? "Mid-level" : "Senior"

  return (
    <div className="@container/main">
      <div className="grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
        <Card className="@container/card">
          <CardHeader>
            <CardDescription>Total Projects</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              {projectCount}
            </CardTitle>
            <CardAction>
              <Badge variant="outline">
                <IconFolderCode className="size-3.5" />
                {projectCount === 1 ? "Solo build" : "Portfolio"}
              </Badge>
            </CardAction>
          </CardHeader>
          <CardFooter className="flex-col items-start gap-1.5 text-sm">
            <div className="line-clamp-1 font-medium">{projectSummary}</div>
            <div className="text-muted-foreground">
              {projectCount === 0
                ? "Awaiting first case study"
                : `${projectCount} ${projectCount === 1 ? "entry" : "entries"} on profile`}
            </div>
          </CardFooter>
        </Card>

        <Card className="@container/card">
          <CardHeader>
            <CardDescription>Experience</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              {YOE} {YOE === 1 ? "yr" : "yrs"}
            </CardTitle>
            <CardAction>
              <Badge variant="outline">
                <IconClock className="size-3.5" />
                {experienceTier}
              </Badge>
            </CardAction>
          </CardHeader>
          <CardFooter className="flex-col items-start gap-1.5 text-sm">
            <div className="line-clamp-1 font-medium">
              {name} · {Specialisation}
            </div>
            <div className="text-muted-foreground">Self-reported YOE</div>
          </CardFooter>
        </Card>

        <Card className="@container/card">
          <CardHeader>
            <CardDescription>Specialisation</CardDescription>
            <CardTitle className="text-2xl font-semibold @[250px]/card:text-3xl">
              {Specialisation}
            </CardTitle>
            <CardAction>
              <Badge variant="outline">
                <IconCode className="size-3.5" />
                {stacks.length} stacks
              </Badge>
            </CardAction>
          </CardHeader>
          <CardFooter className="flex-col items-start gap-1.5 text-sm">
            <div className="line-clamp-1 font-medium">
              {stacks.length ? stacks.join(", ") : "Generalist"}
            </div>
            <div className="text-muted-foreground">Derived from project metadata</div>
          </CardFooter>
        </Card>

        <Card className="@container/card">
          <CardHeader>
            <CardDescription>Availability</CardDescription>
            <CardTitle className="text-2xl font-semibold @[250px]/card:text-3xl">
              {employed ? "Employed" : "Open"}
            </CardTitle>
            <CardAction>
              <Badge variant="outline">
                {employed ? (
                  <IconBriefcase className="size-3.5" />
                ) : (
                  <IconCheck className="size-3.5" />
                )}
                {employed ? "Active" : "Available"}
              </Badge>
            </CardAction>
          </CardHeader>
          <CardFooter className="flex-col items-start gap-1.5 text-sm">
            <div className="line-clamp-1 font-medium">
              {employed ? "Currently on a team" : "Open to roles & collabs"}
            </div>
            <div className="text-muted-foreground">Updated from profile status</div>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
