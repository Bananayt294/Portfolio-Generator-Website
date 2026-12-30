import Link from "next/link"
import { Suspense } from "react"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { getAllProfiles, toSlug } from "@/data/profiles"
import { cn } from "@/lib/utils"

async function ProfilesGrid() {
  const profiles = await getAllProfiles()

  if (profiles.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
        No profiles in Supabase yet. Run a seed query or add one to get started.
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {profiles.map((profile) => {
        const slug = (profile.slug || toSlug(profile.Name)).trim()

        return (
          <Card key={slug} className="w-full overflow-hidden">
            <img
              src="/Gemini_Generated_Image.png"
              alt={`${profile.Name} portfolio cover`}
              className="aspect-video w-full object-cover brightness-60 grayscale dark:brightness-40"
            />
            <CardHeader>
              <CardAction>
                <Badge variant={profile.Employed ? "default" : "secondary"}>
                  {profile.Employed ? "Employed" : "Available"}
                </Badge>
              </CardAction>
              <CardTitle>{profile.Name}</CardTitle>
              <CardDescription>
                {profile.Specialisation} • {profile.YOE} YOE •{" "}
                {profile.Projects.length} Projects
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Link
                href={`/p/${slug}`}
                className={cn(buttonVariants({ variant: "default" }), "w-full")}
              >
                View Portfolio
              </Link>
            </CardFooter>
          </Card>
        )
      })}
    </div>
  )
}

export default function DashboardPage() {
  return (
    <main className="min-h-screen w-full space-y-6 p-6 lg:p-10">
      <div className="flex items-center justify-between border-b pb-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Portfolios</h1>
          <p className="text-sm text-muted-foreground">
            Live profiles loaded from Supabase
          </p>
        </div>
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
        >
          ← Home
        </Link>
      </div>

      <Suspense
        fallback={
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="h-64 animate-pulse rounded-xl bg-muted" />
            <div className="h-64 animate-pulse rounded-xl bg-muted" />
            <div className="h-64 animate-pulse rounded-xl bg-muted" />
          </div>
        }
      >
        <ProfilesGrid />
      </Suspense>
    </main>
  )
}
