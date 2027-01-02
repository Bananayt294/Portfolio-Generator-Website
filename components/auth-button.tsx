"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button, buttonVariants } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"
import { cn } from "@/lib/utils"

export function AuthButton() {
  const router = useRouter()
  const [email, setEmail] = React.useState<string | null>(null)
  const [loaded, setLoaded] = React.useState(false)
  const [signingOut, setSigningOut] = React.useState(false)

  React.useEffect(() => {
    const supabase = createClient()
    let active = true

    supabase.auth.getUser().then(({ data }) => {
      if (!active) return
      setEmail(data.user?.email ?? null)
      setLoaded(true)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user?.email ?? null)
      setLoaded(true)
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  async function handleLogout() {
    setSigningOut(true)
    const supabase = createClient()
    await supabase.auth.signOut()
    setEmail(null)
    setSigningOut(false)
    router.push("/login")
    router.refresh()
  }

  if (!loaded) {
    return (
      <Link
        href="/login"
        className={cn(buttonVariants({ variant: "outline" }))}
      >
        Log In
      </Link>
    )
  }

  if (!email) {
    return (
      <Link
        href="/login"
        className={cn(buttonVariants({ variant: "outline" }))}
      >
        Log In
      </Link>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <span className="hidden text-xs text-muted-foreground sm:inline">
        {email}
      </span>
      <Button
        variant="outline"
        type="button"
        onClick={handleLogout}
        disabled={signingOut}
      >
        {signingOut ? "Logging out..." : "Log Out"}
      </Button>
    </div>
  )
}
  