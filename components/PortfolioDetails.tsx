import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { SectionCards } from "@/components/section-cards"
import type { Profile } from "@/data/profiles"

export function PortfolioDetail({ profile }: { profile: Profile }) {
  const count = profile.Projects.length
  const gridCols =
    count <= 1
      ? "grid-cols-1"
      : count <= 3
        ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
        : "grid-cols-1 md:grid-cols-2 xl:grid-cols-4"

  return (
    <main className="min-h-screen w-full space-y-10 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b px-6 pb-6 lg:px-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{profile.Name}</h1>
          <p className="text-sm text-muted-foreground">
            {profile.Specialisation} · {profile.YOE} yrs
          </p>
        </div>

        <Link
          href="/dashboard"
          className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-4 text-sm font-medium hover:bg-accent hover:text-accent-foreground"
        >
          ← All profiles
        </Link>
      </div>

      {/* Full-width KPI strip */}
      <div className="px-2 lg:px-4">
        <SectionCards
          name={profile.Name}
          Specialisation={profile.Specialisation}
          YOE={profile.YOE}
          employed={profile.Employed}
          projects={profile.Projects}
        />
      </div>

      {/* Full-width projects section */}
      <section className="space-y-4 px-6 lg:px-10">
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl font-semibold">Projects</h2>
          <span className="text-sm text-muted-foreground">
            {count === 0
              ? "No builds published yet"
              : count === 1
                ? "1 featured build"
                : `${count} shipped builds`}
          </span>
        </div>

        <div className={`grid gap-5 ${gridCols}`}>
          {profile.Projects.map((project, idx) => {
            const stacks = project.stack
              ? Array.from(
                  new Set(
                    project.stack.split(",").map((tech) => tech.trim()).filter(Boolean)
                  )
                )
              : []

            return (
              <Card key={`${project.title}-${idx}`} className="flex flex-col justify-between">
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  {project.description && (
                    <CardDescription>{project.description}</CardDescription>
                  )}
                </CardHeader>
                {stacks.length > 0 && (
                  <CardContent className="flex flex-wrap gap-1.5">
                    {stacks.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </CardContent>
                )}
              </Card>
            )
          })}
        </div>
      </section>
    </main>
  )
}
