import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {type Project, type Profile, MOCK_PORTFOLIOS} from "@/data/profiles"
import Link from "next/link"

// export interface Project {
//     title: string,
//     description? : string,
//     stack?: string
// }

// export interface Profile {
//     Name: string,
//     Specialisation: string,
//     YOE: number,
//     Employed: boolean,
//     Projects: Project[]
// }

// const input1 : Project[] = [
//     {title:"Limit Order Book", description: "A basic stock market simulation", stack: "C++"},
//     {title:"Backtester", description: "A basic stock market Backtester", stack: "C++"}
// ]

// const input2 : Project[] = [
//     {title:"Profile Generator Website", description: "Basic Profile Gen Web", stack: "TS"},
//     {title:"BlackHole Simulation", description: "A BlackHole Simulation Using Raytracing and Raymarching", stack: "C++, Vulkan, glsl"}
// ]

// const input3 : Project[] = [
//     {title:"BlackHole Simulation Web", description: "A basic BlackHole Simulation Website", stack: "wglsl"},
//     {title:"BlackHole Simulation", description: "A BlackHole Simulation Using Raytracing and Raymarching", stack: "C++, Vulkan, glsl"}
// ]

// export const MOCK_PORTFOLIOS: Profile[] = [
//     { Name: "Akash", Specialisation: "CSE", YOE:1.5, Employed: false, Projects: input1},
//     { Name: "Angelo",  Specialisation: "CSE", YOE:2, Employed: true, Projects: input2},
//     { Name: "John", Specialisation: "ECE", YOE:3, Employed: false, Projects: input3},
// ]

export default function Dashboard() {
    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MOCK_PORTFOLIOS.map((profile) => (
                <Card key={profile.slug} className="mx-auto w-full max-w-sm">
                    <img
                        src= "/Gemini_Generated_Image.png"
                        alt="Event cover"
                        className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale dark:brightness-40"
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
                    <Button className="w-full">View Portfolio</Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
    );
}