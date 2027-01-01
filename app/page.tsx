import { Suspense } from "react"
import Link from "next/link"
import { NavigationMenuDemo } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { Footer } from "@/components/footer"
import { AuthButton } from "@/components/auth-button"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function Home() {
  const navitems = [
    {
      title: "portfolio-generator-website",
      href: "/",
      description: "This is a website that generates Portfolios",
    },
  ]

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50">
      {/* Subtle dot grid (z-0, sits above root background) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-60 dark:opacity-40"
        style={{
          backgroundImage: "radial-gradient(#94a3b8 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Soft top radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 z-0 h-[420px]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at top, rgba(99, 102, 241, 0.22), transparent 70%)",
        }}
      />

      <div className="relative z-10 flex items-start justify-center pt-4">
        <NavigationMenuDemo components={navitems} />
        <div className="absolute right-6 top-4">
          <Suspense
            fallback={
              <Link
                href="/login"
                className={cn(buttonVariants({ variant: "outline" }))}
              >
                Log In
              </Link>
            }
          >
            <AuthButton />
          </Suspense>
        </div>
      </div>
      
      <Suspense fallback={<section className="py-16 text-center">Loading...</section>}>
        <div className="relative z-10 flex justify-center">
          <HeroSection />
        </div>
      </Suspense>
      <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
        <Footer />
      </div>
    </div>
  )
}
