export interface Project {
    title: string,
    description? : string,
    stack?: string
}

export interface Profile {
    slug: string,
    Name: string,
    Specialisation: string,
    YOE: number,
    Employed: boolean,
    Projects: Project[]
}

const input1 : Project[] = [
    {title:"Limit Order Book", description: "A basic stock market simulation", stack: "C++"},
    {title:"Backtester", description: "A basic stock market Backtester", stack: "C++"}
]

const input2 : Project[] = [
    {title:"Profile Generator Website", description: "Basic Profile Gen Web", stack: "TS"},
    {title:"BlackHole Simulation", description: "A BlackHole Simulation Using Raytracing and Raymarching", stack: "C++, Vulkan, glsl"}
]

const input3 : Project[] = [
    {title:"BlackHole Simulation Web", description: "A basic BlackHole Simulation Website", stack: "wglsl"},
    {title:"BlackHole Simulation", description: "A BlackHole Simulation Using Raytracing and Raymarching", stack: "C++, Vulkan, glsl"}
]

export function toSlug(name: string) {
    return name.toLowerCase().trim().replace(/\s+/g, "-")
}

export function getProfileBySlug(slug:string) {
    return MOCK_PORTFOLIOS.find((p) => p.slug == slug)
}

export const MOCK_PORTFOLIOS: Profile[] = [
    {slug: "Akash", Name: "Akash", Specialisation: "CSE", YOE:1.5, Employed: false, Projects: input1},
    {slug: "Angelo", Name: "Angelo",  Specialisation: "CSE", YOE:2, Employed: true, Projects: input2},
    {slug: "John", Name: "John", Specialisation: "ECE", YOE:3, Employed: false, Projects: input3},
]