import {Button} from "@/components/ui/button"
import Link from "next/link"
import { cn } from "cn"
import { buttonVariants } from "@/components/ui/button"

export function HeroSection() {
    return (
    <section className="flex flex-col items-center text-center gap-4 py-16">
        <h1>This is A Portfolio Generation Website!</h1>
        <Link
            href="/dashboard"
            className={cn(buttonVariants({ variant: "default" }), "w-full")}
            >
            Get Started
        </Link>


        <section>
            <h1>The Website aims to generate reliable portfolios for everyone</h1>
            <h2>We aim to make it really easy and reliable to generate a website</h2>
            <h3>We also store the data in a database making it easy for you to come back and edit!</h3>
        </section>
    </section>
    )
}