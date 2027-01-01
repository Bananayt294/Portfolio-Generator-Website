import AddPortfolio from "@/components/Add-Portfolio"
import { createServerSupabaseClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Suspense } from "react";

async function AddPortfolioGate() {
    const supabase = await createServerSupabaseClient();
    const {data : { user }, error} = await supabase.auth.getUser()
    if (error || !user) {
        redirect("/login?next=/dashboard/new")
    }
    return <AddPortfolio />
}

export default function NewPortfolio() {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <AddPortfolioGate />
        </Suspense>
    )
}