import { Suspense } from "react"
import { notFound } from "next/navigation"
import { getProfileBySlug } from "@/data/profiles"
import { PortfolioDetail } from "@/components/PortfolioDetails"
async function ProfilePageContent({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const profile = await getProfileBySlug(slug)

  if (!profile) {
    notFound()
  }

  return <PortfolioDetail profile={profile} />
}

export default function PortfolioSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl p-6 text-sm text-muted-foreground">
          Loading portfolio...
        </div>
      }
    >
        <ProfilePageContent params={params} />
    </Suspense>
  )
}
