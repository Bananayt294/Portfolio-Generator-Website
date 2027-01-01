import { createServerSupabaseClient } from "@/lib/supabase/server"

export interface Project {
  title: string
  description?: string
  stack?: string
  repoUrl?: string
  liveUrl?: string
}

export interface Profile {
  slug: string
  Name: string
  Specialisation: string
  YOE: number
  Employed: boolean
  Projects: Project[]
}

interface RawProjectRow {
  title: string
  description: string | null
  stack: string | null
  repo_url: string | null
  live_url: string | null
  sort_order: number
}

interface RawProfileRow {
  slug: string
  name: string
  specialisation: string
  yoe: number | string
  employed: boolean
  projects: RawProjectRow[] | null
}

const PROFILE_SELECT =
  "slug, name, specialisation, yoe, employed, projects(title, description, stack, repo_url, live_url, sort_order)"

export function toSlug(name: string) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

function mapProfileRow(row: RawProfileRow): Profile {
  return {
    slug: row.slug,
    Name: row.name,
    Specialisation: row.specialisation,
    YOE: Number(row.yoe),
    Employed: Boolean(row.employed),
    Projects: [...(row.projects ?? [])]
      .sort((a, b) => a.sort_order - b.sort_order)
      .map(({ title, description, stack, repo_url, live_url }) => ({
        title,
        description: description ?? undefined,
        stack: stack ?? undefined,
        repoUrl: repo_url ?? undefined,
        liveUrl: live_url ?? undefined,
      })),
  }
}

export async function getAllProfiles(): Promise<Profile[]> {
  const supabase = await createServerSupabaseClient()
  const { data, error } = await supabase
    .from("profiles")
    .select(PROFILE_SELECT)
    .order("created_at", { ascending: true })

  if (error) throw new Error(`Failed to load profiles: ${error.message}`)

  return ((data ?? []) as RawProfileRow[]).map(mapProfileRow)
}

export async function getProfileBySlug(slug: string): Promise<Profile | null> {
  const supabase = await createServerSupabaseClient()
  const normalized = toSlug(slug)
  if (!normalized) return null

  const { data, error } = await supabase
    .from("profiles")
    .select(PROFILE_SELECT)
    .eq("slug", normalized)
    .maybeSingle()

  if (error) throw new Error(`Failed to load profile "${slug}": ${error.message}`)
  if (!data) return null

  return mapProfileRow(data as RawProfileRow)
}
