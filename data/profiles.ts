import { createClient } from "@supabase/supabase-js" // or your @/lib/supabase/server helper

export interface Project {
  title: string
  description?: string
  stack?: string
}

export interface Profile {
  slug: string
  Name: string
  Specialisation: string
  YOE: number
  Employed: boolean
  Projects: Project[]
}

export function toSlug(name: string) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  )
}

export async function getAllProfiles(): Promise<Profile[]> {
  const supabase = getSupabase()
  const { data, error } = await supabase
    .from("profiles")
    .select("slug, name, specialisation, yoe, employed, projects(title, description, stack, sort_order)")
    .order("created_at", { ascending: true })

  if (error) throw new Error(`Failed to load profiles: ${error.message}`)

  return (data ?? []).map((row) => ({
    slug: row.slug,
    Name: row.name,
    Specialisation: row.specialisation,
    YOE: Number(row.yoe),
    Employed: Boolean(row.employed),
    Projects: (row.projects ?? [])
      .sort((a, b) => a.sort_order - b.sort_order)
      .map(({ title, description, stack }) => ({
        title,
        description: description ?? undefined,
        stack: stack ?? undefined,
      })),
  }))
}

export async function getProfileBySlug(slug: string): Promise<Profile | null> {
  const supabase = getSupabase()
  const normalized = slug.trim().toLowerCase()

  const { data, error } = await supabase
    .from("profiles")
    .select("slug, name, specialisation, yoe, employed, projects(title, description, stack, sort_order)")
    .ilike("slug", normalized)
    .maybeSingle()

  if (error) throw new Error(`Failed to load profile "${slug}": ${error.message}`)
  if (!data) return null

  return {
    slug: data.slug,
    Name: data.name,
    Specialisation: data.specialisation,
    YOE: Number(data.yoe),
    Employed: Boolean(data.employed),
    Projects: (data.projects ?? [])
      .sort((a, b) => a.sort_order - b.sort_order)
      .map(({ title, description, stack }) => ({
        title,
        description: description ?? undefined,
        stack: stack ?? undefined,
      })),
  }
}
