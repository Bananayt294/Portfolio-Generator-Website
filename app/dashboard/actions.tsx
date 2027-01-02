"use server"

import { revalidatePath } from "next/cache"
import { createServerSupabaseClient } from "@/lib/supabase/server"
import { toSlug } from "@/data/profiles"

export interface DraftProjectInput {
  title: string
  description: string
  stack: string
  repoUrl: string
  liveUrl: string
}

export interface CreatePortfolioInput {
  name: string
  specialisation: string
  yoe: number
  employed: boolean
  projectCount: number
  projects?: DraftProjectInput[]
}

export async function createPortfolioAction(input: CreatePortfolioInput) {
  const supabase = await createServerSupabaseClient()

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    return {
      ok: false as const,
      error: "You must be logged in to create a portfolio.",
    }
  }

  const name = input.name.trim()
  const specialisation = input.specialisation.trim()
  const yoe = Math.max(0, Math.floor(input.yoe))
  const projectCount = Math.min(20, Math.max(0, Math.floor(input.projectCount)))

  if (!name || !specialisation) {
    return {
      ok: false as const,
      error: "Name and specialisation are required.",
    }
  }

  const baseSlug = toSlug(name) || "portfolio"
  const suffix = user.id.slice(0, 6)

  let slug = baseSlug
  const { data: existing } = await supabase
    .from("profiles")
    .select("id")
    .eq("slug", slug)
    .maybeSingle()

  if (existing) {
    slug = `${baseSlug}-${suffix}`
  }

  const { data: profile, error: insertError } = await supabase
    .from("profiles")
    .insert({
      owner_id: user.id,
      slug,
      name,
      specialisation,
      yoe,
      employed: input.employed,
    })
    .select("id, slug")
    .single()

  if (insertError || !profile) {
    return {
      ok: false as const,
      error: insertError?.message ?? "Failed to create portfolio.",
    }
  }

  if (projectCount > 0) {
    const drafts = input.projects ?? []

    const rows = Array.from({ length: projectCount }, (_, i) => {
      const draft = drafts[i]
      return {
        profile_id: profile.id,
        title: draft?.title.trim() || `Project ${i + 1}`,
        description: draft?.description.trim() || null,
        stack: draft?.stack.trim() || null,
        repo_url: draft?.repoUrl.trim() || null,
        live_url: draft?.liveUrl.trim() || null,
        sort_order: i,
      }
    })

    const { error: projectsError } = await supabase.from("projects").insert(rows)
    if (projectsError) {
      return {
        ok: false as const,
        error: `Portfolio created, but starter projects failed: ${projectsError.message}`,
      }
    }
  }

  revalidatePath("/dashboard")
  revalidatePath(`/p/${profile.slug}`)

  return { ok: true as const, slug: profile.slug }
}

export async function deletePortfolioAction(projectId: string, slug: string) {
   const supabase = await createServerSupabaseClient()

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    return { ok: false, error: "Unauthorized" }
  }

  // 1. Get the project's profile_id
  const { data: project, error: projectError } = await supabase
    .from("projects")
    .select("id, profile_id")
    .eq("id", projectId)
    .maybeSingle()

  if (projectError || !project) {
    return { ok: false, error: "Project not found" }
  }

  // 2. Verify that profile belongs to the signed-in user
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, owner_id")
    .eq("id", project.profile_id)
    .eq("owner_id", user.id)
    .maybeSingle()

  if (profileError || !profile) {
    return { ok: false, error: "Forbidden" }
  }

  // 3. Delete scoped by both project id and verified profile_id
  const { error: deleteError } = await supabase
    .from("projects")
    .delete()
    .eq("id", projectId)
    .eq("profile_id", profile.id)

  if (deleteError) {
    return { ok: false, error: deleteError.message }
  }

  revalidatePath(`/p/${slug}`)
  revalidatePath("/dashboard")
  return { ok: true }
}