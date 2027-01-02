import { Suspense } from "react"
import { notFound } from "next/navigation"
import { getProfileBySlug } from "@/data/profiles"
import { PortfolioDetail } from "@/components/PortfolioDetails"
import { createServerSupabaseClient } from "@/lib/supabase/server"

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

  const supabase = await createServerSupabaseClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Match against profiles.owner_id (auth.users.id), not profiles.id
  const canEdit = Boolean(
    user?.id && profile.ownerId && user.id === profile.ownerId
  )

  return <PortfolioDetail profile={profile} canEdit={canEdit} />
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
