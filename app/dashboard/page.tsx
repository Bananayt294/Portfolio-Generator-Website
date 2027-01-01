import { Suspense } from "react"
import Link from "next/link"
import { connection } from "next/server"
import { getAllProfiles } from "@/data/profiles"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

async function DashboardProfiles() {
  await connection()
  const profiles = await getAllProfiles()

  if (profiles.length === 0) {
    return (
      <Card className="border-dashed">
        <CardHeader>
          <CardTitle>No portfolios yet</CardTitle>
          <CardDescription>
            Create your first portfolio to see it and its projects here.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link href="/New-Portfolio" className={cn(buttonVariants())}>
            Create Portfolio
          </Link>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {profiles.map((profile) => {
        const stackItems = Array.from(
          new Set(
            profile.Projects.flatMap((p) =>
              (p.stack ?? "")
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean)
            )
          )
        )

        return (
          <Card key={profile.slug} className="flex h-full min-w-0 flex-col">
            <CardHeader className="gap-2">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <CardTitle className="truncate">{profile.Name}</CardTitle>
                  <CardDescription className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span>{profile.Specialisation}</span>
                    <span aria-hidden="true">·</span>
                    <span>{profile.YOE} YOE</span>
                    <span className="rounded-full border px-2 py-0.5 text-[11px] font-medium text-foreground">
                      {profile.Employed ? "Employed" : "Open"}
                    </span>
                  </CardDescription>
                </div>
                <Link
                  href={`/p/${profile.slug}`}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "shrink-0"
                  )}
                >
                  View
                </Link>
              </div>

              {stackItems.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {stackItems.slice(0, 6).map((item) => (
                    <span
                      key={item}
                      className="rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}
            </CardHeader>

            <CardContent className="flex-1 space-y-2.5">
              <h4 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Projects ({profile.Projects.length})
              </h4>

              {profile.Projects.length === 0 ? (
                <p className="rounded-md border border-dashed p-3 text-sm text-muted-foreground">
                  No projects added yet.
                </p>
              ) : (
                <ul className="space-y-2">
                  {profile.Projects.map((project, i) => (
                    <li
                      key={`${profile.slug}-${i}`}
                      className="min-w-0 rounded-lg border bg-muted/30 p-3 text-sm"
                    >
                      <div className="truncate font-medium">{project.title}</div>
                      {project.stack && (
                        <div className="mt-0.5 truncate text-xs text-muted-foreground">
                          {project.stack}
                        </div>
                      )}
                      {project.description && (
                        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                          {project.description}
                        </p>
                      )}
                      {(project.repoUrl || project.liveUrl) && (
                        <div className="mt-2 flex flex-wrap gap-3 text-xs font-medium">
                          {project.repoUrl && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="underline underline-offset-4 hover:text-primary"
                            >
                              Repo
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="underline underline-offset-4 hover:text-primary"
                            >
                              Live
                            </a>
                          )}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>

            <CardFooter className="border-t pt-4 text-xs text-muted-foreground">
              <span className="truncate">/p/{profile.slug}</span>
            </CardFooter>
          </Card>
        )
      })}
    </div>
  )
}

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-6 p-6 pb-24">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Manage your portfolios and attached projects.
          </p>
        </div>
        <Link href="/New-Portfolio" className={cn(buttonVariants())}>
          + New Portfolio
        </Link>
      </div>

      <Suspense
        fallback={
          <p className="text-sm text-muted-foreground">Loading portfolios...</p>
        }
      >
        <DashboardProfiles />
      </Suspense>
    </main>
  )
}
