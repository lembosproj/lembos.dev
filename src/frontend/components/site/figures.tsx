import { cn } from "@/lib/utils"

/** Permission, ownership, policy — three questions, three mechanisms. */
export function AuthorizationLayers() {
  const layers = [
    {
      name: "Permission",
      question: "May this person or machine do this kind of thing?",
      how: "Roles grant permissions, so “who may deploy?” is answered by a list rather than an investigation.",
    },
    {
      name: "Ownership",
      question: "Do they reach this particular thing?",
      how: "Group membership, inherited down the hierarchy, so a member of a parent group reaches what its children own.",
    },
    {
      name: "Policy",
      question: "Is this particular change allowed right now?",
      how: "Policies check the facts of the change at the moment it is asked for, and record which version decided.",
    },
  ]

  return (
    <ol className="space-y-px overflow-hidden rounded-xl border bg-card">
      {layers.map((layer, index) => (
        <li
          key={layer.name}
          className={cn(
            "grid gap-2 px-5 py-5 sm:grid-cols-[auto_1fr] sm:gap-6",
            index > 0 && "border-t",
          )}
        >
          <span className="font-mono text-xs text-muted-foreground sm:pt-1">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <p className="font-medium">{layer.name}</p>
            <p className="mt-1 text-sm text-foreground/80">{layer.question}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {layer.how}
            </p>
          </div>
        </li>
      ))}
    </ol>
  )
}
