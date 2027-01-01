"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { createPortfolioAction } from "@/app/dashboard/actions"

type DraftProject = {
  title: string
  description: string
  stack: string
  repoUrl: string
  liveUrl: string
}

function createEmptyProject(index: number): DraftProject {
  return {
    title: `Project ${index + 1}`,
    description: "",
    stack: "",
    repoUrl: "",
    liveUrl: "",
  }
}

function clampProjectCount(raw: string): number {
  const parsed = Number.parseInt(raw, 10)
  if (Number.isNaN(parsed)) return 0
  return Math.max(0, Math.min(20, parsed))
}

export default function AddPortfolio() {
  const router = useRouter()
  const [name, setName] = React.useState("")
  const [specialisation, setSpecialisation] = React.useState("")
  const [yoe, setYoe] = React.useState("0")
  const [employed, setEmployed] = React.useState<"true" | "false">("false")
  const [projectAmount, setProjectAmount] = React.useState("1")
  const [projects, setProjects] = React.useState<DraftProject[]>([
    createEmptyProject(0),
  ])
  const [submitting, setSubmitting] = React.useState(false)
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null)

  function handleProjectAmountChange(rawValue: string) {
    setProjectAmount(rawValue)
    const targetCount = clampProjectCount(rawValue)

    setProjects((prev) => {
      if (prev.length === targetCount) return prev
      if (prev.length < targetCount) {
        const additions = Array.from(
          { length: targetCount - prev.length },
          (_, offset) => createEmptyProject(prev.length + offset)
        )
        return [...prev, ...additions]
      }
      return prev.slice(0, targetCount)
    })
  }

  function updateProject<K extends keyof DraftProject>(
    index: number,
    field: K,
    value: DraftProject[K]
  ) {
    setProjects((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    )
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setErrorMsg(null)
    setSubmitting(true)

    const projectCount = clampProjectCount(projectAmount)

    const result = await createPortfolioAction({
      name,
      specialisation,
      yoe: Number(yoe),
      employed: employed === "true",
      projectCount,
      projects,
    })

    setSubmitting(false)

    if (!result.ok) {
      setErrorMsg(result.error)
      return
    }

    router.push(`/p/${result.slug}`)
    router.refresh()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create a Portfolio</CardTitle>
        <CardDescription>
          Enter your information below to create your portfolio
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="name">Name</FieldLabel>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="specialisation">Specialisation</FieldLabel>
              <Input
                id="specialisation"
                type="text"
                placeholder="C++ Systems"
                value={specialisation}
                onChange={(event) => setSpecialisation(event.target.value)}
                required
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="yoe">Years of Experience (YOE)</FieldLabel>
              <Input
                id="yoe"
                type="number"
                min={0}
                max={60}
                placeholder="1"
                value={yoe}
                onChange={(event) => setYoe(event.target.value)}
                required
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="employed">Employed</FieldLabel>
              <select
                id="employed"
                value={employed}
                onChange={(event) =>
                  setEmployed(event.target.value as "true" | "false")
                }
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <option value="false">No (Open / Freelance / Student)</option>
                <option value="true">Yes (Currently Employed)</option>
              </select>
            </Field>

            <Field>
              <FieldLabel htmlFor="project-amount">
                Amount of Projects Made
              </FieldLabel>
              <Input
                id="project-amount"
                type="number"
                min={0}
                max={20}
                placeholder="1"
                value={projectAmount}
                onChange={(event) => handleProjectAmountChange(event.target.value)}
                required
              />
              <FieldDescription>
                Creates project slots you can fill now or edit later on your
                portfolio page.
              </FieldDescription>
            </Field>

            {projects.length > 0 && (
              <div className="space-y-4">
                {projects.map((project, index) => (
                  <div
                    key={index}
                    className="space-y-4 rounded-lg border p-4"
                  >
                    <p className="text-sm font-medium">Project {index + 1}</p>

                    <Field>
                      <FieldLabel htmlFor={`project-title-${index}`}>
                        Project Title
                      </FieldLabel>
                      <Input
                        id={`project-title-${index}`}
                        type="text"
                        placeholder={`Project ${index + 1}`}
                        value={project.title}
                        onChange={(event) =>
                          updateProject(index, "title", event.target.value)
                        }
                        required
                      />
                    </Field>

                    <Field>
                      <FieldLabel htmlFor={`project-description-${index}`}>
                        Describe Your Project
                      </FieldLabel>
                      <Input
                        id={`project-description-${index}`}
                        type="text"
                        placeholder="This project is about..."
                        value={project.description}
                        onChange={(event) =>
                          updateProject(index, "description", event.target.value)
                        }
                      />
                      <FieldDescription>
                        Creates a description for your project that others will be
                        able to see.
                      </FieldDescription>
                    </Field>

                    <Field>
                      <FieldLabel htmlFor={`project-stack-${index}`}>
                        Describe Your Project Stack
                      </FieldLabel>
                      <Input
                        id={`project-stack-${index}`}
                        type="text"
                        placeholder="C++20, Vulkan, React"
                        value={project.stack}
                        onChange={(event) =>
                          updateProject(index, "stack", event.target.value)
                        }
                      />
                      <FieldDescription>
                        List the technologies used in this project.
                      </FieldDescription>
                    </Field>

                    <Field>
                      <FieldLabel htmlFor={`project-repo-${index}`}>
                        Add Your Project&apos;s Repo URL
                      </FieldLabel>
                      <Input
                        id={`project-repo-${index}`}
                        type="url"
                        placeholder="https://github.com/..."
                        value={project.repoUrl}
                        onChange={(event) =>
                          updateProject(index, "repoUrl", event.target.value)
                        }
                      />
                      <FieldDescription>
                        Add your repository URL here (optional).
                      </FieldDescription>
                    </Field>

                    <Field>
                      <FieldLabel htmlFor={`project-live-${index}`}>
                        Add Your Project&apos;s Live URL
                      </FieldLabel>
                      <Input
                        id={`project-live-${index}`}
                        type="url"
                        placeholder="https://..."
                        value={project.liveUrl}
                        onChange={(event) =>
                          updateProject(index, "liveUrl", event.target.value)
                        }
                      />
                      <FieldDescription>
                        Add your live deployment URL here (optional).
                      </FieldDescription>
                    </Field>
                  </div>
                ))}
              </div>
            )}

            {errorMsg && (
              <p className="text-sm text-destructive" role="alert">
                {errorMsg}
              </p>
            )}

            <Button type="submit" disabled={submitting}>
              {submitting ? "Creating portfolio..." : "Create Portfolio"}
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
