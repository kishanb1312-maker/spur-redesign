import * as React from "react"
import {
  ArrowLeft,
  Check,
  CircleAlert,
  Clock,
  Hourglass,
  LogOut,
  MessageSquare,
  Pencil,
  RotateCcw,
  Search,
  Split,
  Tag,
  TriangleAlert,
  Zap,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Card } from "@/home/home-page"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { WhatsAppIcon } from "@/showcase/kit"
import { flowName, runs, steps, type Run, type StepKind } from "@/workflows/data"

/*
 * One workflow's results. From the research: people can't tell where shoppers drop out or why a message
 * didn't send. This page answers both: a step-by-step funnel, then every run with its outcome, and a
 * drawer that shows exactly what happened to one person, with the data that started it.
 */

const stepIcon: Record<StepKind, React.ComponentType<{ className?: string }>> = {
  trigger: Zap,
  send: MessageSquare,
  wait: Hourglass,
  branch: Split,
  action: Tag,
}

const outcomes: Record<Run["outcome"], { label: string; variant: React.ComponentProps<typeof Badge>["variant"] }> = {
  recovered: { label: "Recovered", variant: "success" },
  offer: { label: "Got offer", variant: "info" },
  waiting: { label: "Waiting", variant: "secondary" },
  failed: { label: "Failed", variant: "destructive" },
  exited: { label: "Opted out", variant: "outline" },
}

/* ------------------------------------------------------------------ */
/* Drop-off funnel                                                     */
/* ------------------------------------------------------------------ */

function Funnel() {
  const top = steps[0].reached
  return (
    <Card className="p-0">
      <div className="flex items-center justify-between gap-3 border-b px-4 py-3">
        <div>
          <h2 className="text-sm font-semibold">Where people go, step by step</h2>
          <p className="text-xs text-muted-foreground">Last 7 days · 412 shoppers started</p>
        </div>
        <Button variant="outline" size="sm" asChild>
          <a href="/home/workflows/builder">
            <Pencil data-icon="inline-start" />
            Edit workflow
          </a>
        </Button>
      </div>
      <ol className="divide-y">
        {steps.map((s) => {
          const Icon = stepIcon[s.kind]
          const pct = Math.round((s.reached / top) * 100)
          const failed = s.failed ?? 0
          return (
            <li key={s.id} className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,2fr)_120px] items-center gap-4 px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <Icon className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className={cn("truncate text-sm font-medium", s.kind === "action" && "pl-0")}>
                    {s.id === "recovered" && <span className="mr-1 text-xs text-success-text">Yes →</span>}
                    {s.id === "offer" && <span className="mr-1 text-xs text-muted-foreground">No →</span>}
                    {s.title}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">{s.detail}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-muted">
                  <div className="absolute inset-y-0 left-0 rounded-full bg-primary/70" style={{ width: `${pct}%` }} />
                  {failed > 0 && (
                    <div
                      className="absolute inset-y-0 rounded-r-full bg-destructive"
                      style={{ left: `${pct - (failed / top) * 100}%`, width: `${Math.max(1.5, (failed / top) * 100)}%` }}
                    />
                  )}
                </div>
                <span className="w-9 text-right text-xs text-muted-foreground tabular-nums">{pct}%</span>
              </div>
              <div className="text-right text-sm">
                <span className="font-medium tabular-nums">{s.reached}</span>
                {failed > 0 ? (
                  <a href="#runs" className="ml-1.5 text-xs font-medium text-destructive-text hover:underline">
                    {failed} failed
                  </a>
                ) : (
                  <span className="ml-1.5 text-xs text-muted-foreground">reached</span>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </Card>
  )
}

/* ------------------------------------------------------------------ */
/* Run detail                                                          */
/* ------------------------------------------------------------------ */

type Event = { title: string; at: string; note?: string; state: "done" | "failed" | "waiting" | "skipped" }

function timeline(run: Run): Event[] {
  const start: Event = { title: "Cart abandoned", at: run.started, note: `Cart worth ${run.cart}`, state: "done" }
  switch (run.outcome) {
    case "failed":
      return [
        start,
        {
          title: "Send cart reminder",
          at: "1 hour later",
          note: "Not sent. Meta paused the template “cart_reminder_1” (error 132015).",
          state: "failed",
        },
      ]
    case "waiting":
      return [
        start,
        { title: "Send cart reminder", at: "1 hour later", note: "Delivered · Read", state: "done" },
        { title: "Wait 1 day", at: "Until tomorrow, 11:31 AM", state: "waiting" },
      ]
    case "exited":
      return [
        start,
        { title: "Send cart reminder", at: "1 hour later", note: "Delivered · Read", state: "done" },
        { title: "Replied “STOP”", at: "12 min later", note: "Opted out, so the workflow ended here", state: "skipped" },
      ]
    case "recovered":
      return [
        start,
        { title: "Send cart reminder", at: "1 hour later", note: "Delivered · Read · Tapped “Complete my order”", state: "done" },
        { title: "Wait 1 day", at: "Ended early", note: "Ordered before the wait finished", state: "done" },
        { title: "Did they buy?", at: "Yes", note: `Order #10482 · ${run.cart}`, state: "done" },
        { title: "Tag as recovered", at: "Done", state: "done" },
      ]
    default:
      return [
        start,
        { title: "Send cart reminder", at: "1 hour later", note: "Delivered · Read", state: "done" },
        { title: "Wait 1 day", at: "Done", state: "done" },
        { title: "Did they buy?", at: "No", note: "No order found", state: "done" },
        { title: "Send 10% offer", at: "Done", note: "Delivered", state: "done" },
      ]
  }
}

function RunDetail({ run, onClose }: { run: Run | null; onClose: () => void }) {
  return (
    <Sheet open={!!run} onOpenChange={(o) => !o && onClose()}>
      <SheetContent className="w-full gap-0 sm:max-w-md">
        {run && (
          <>
            <SheetHeader className="border-b">
              <div className="flex items-center gap-2">
                <SheetTitle>{run.name}</SheetTitle>
                <Badge variant={outcomes[run.outcome].variant}>{outcomes[run.outcome].label}</Badge>
              </div>
              <SheetDescription className="flex items-center gap-1.5">
                <WhatsAppIcon className="size-3.5 text-whatsapp" />
                {run.phone} · {run.id}
              </SheetDescription>
            </SheetHeader>
            <div className="flex-1 space-y-6 overflow-y-auto p-4">
              {run.outcome === "failed" && (
                <div className="space-y-3 rounded-lg border border-destructive/20 bg-destructive-soft/60 p-3 text-sm">
                  <p className="flex gap-2">
                    <TriangleAlert className="mt-0.5 size-4 shrink-0 text-destructive-text" />
                    <span>
                      <span className="font-medium">This shopper didn't get the reminder.</span> Swap the template, then
                      retry. They'll pick up from this step.
                    </span>
                  </p>
                  <div className="flex gap-2 pl-6">
                    <Button size="sm" asChild>
                      <a href="/home/workflows/builder?step=reminder">Swap template</a>
                    </Button>
                    <Button variant="outline" size="sm">
                      <RotateCcw data-icon="inline-start" />
                      Retry
                    </Button>
                  </div>
                </div>
              )}

              <section className="space-y-3">
                <h3 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">What happened</h3>
                <ol className="relative space-y-4 before:absolute before:top-2 before:bottom-2 before:left-[9px] before:w-px before:bg-border">
                  {timeline(run).map((e) => (
                    <li key={e.title} className="relative flex gap-3">
                      <span
                        className={cn(
                          "z-10 flex size-5 shrink-0 items-center justify-center rounded-full ring-4 ring-background",
                          e.state === "done" && "bg-success text-white",
                          e.state === "failed" && "bg-destructive text-white",
                          e.state === "waiting" && "bg-primary-soft text-primary-text",
                          e.state === "skipped" && "bg-muted text-muted-foreground",
                        )}
                      >
                        {e.state === "done" && <Check className="size-3" />}
                        {e.state === "failed" && <CircleAlert className="size-3" />}
                        {e.state === "waiting" && <Clock className="size-3" />}
                        {e.state === "skipped" && <LogOut className="size-3" />}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium">
                          {e.title} <span className="font-normal text-muted-foreground">· {e.at}</span>
                        </p>
                        {e.note && (
                          <p className={cn("text-xs text-muted-foreground", e.state === "failed" && "text-destructive-text")}>
                            {e.note}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="space-y-3">
                <h3 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Started by this cart</h3>
                <dl className="divide-y rounded-lg border text-sm">
                  {[
                    ["Customer", run.name],
                    ["Cart value", run.cart],
                    ["Items", run.cart === "₹899" ? "Cotton tee" : "Linen shirt, Canvas tote"],
                    ["Abandoned", run.started],
                    ["Store", "Shopify · checkout link"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-3 px-3 py-2">
                      <dt className="text-muted-foreground">{k}</dt>
                      <dd className="text-right">{v}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const kpis = [
  { label: "Started", value: "412", note: "last 7 days" },
  { label: "Recovered", value: "86", note: "20.9% of carts" },
  { label: "Revenue", value: "₹31,450", note: "from recovered carts" },
  { label: "Failed", value: "15", note: "13 waiting on a fix", danger: true },
]

export function WorkflowRunsPage() {
  const initial = new URLSearchParams(window.location.search).get("status") ?? "all"
  const [tab, setTab] = React.useState(initial)
  const [q, setQ] = React.useState("")
  const [open, setOpen] = React.useState<Run | null>(null)
  const [live, setLive] = React.useState(true)

  const shown = runs
    .filter((r) => tab === "all" || r.outcome === tab)
    .filter((r) => r.name.toLowerCase().includes(q.trim().toLowerCase()))

  return (
    <>
      <div className="space-y-3">
        <a
          href="/home/workflows?demo=running"
          className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          Workflows
        </a>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl border bg-card shadow-xs">
              <WhatsAppIcon className="size-5 text-whatsapp" />
            </span>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">{flowName}</h1>
              <p className="flex items-center gap-1 text-sm text-muted-foreground">
                <Zap className="size-3.5" />
                When a cart is left for 1 hour
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 text-sm">
              <Switch checked={live} onCheckedChange={setLive} />
              {live ? "Live" : "Paused"}
            </label>
            <Button variant="outline" size="sm" asChild>
              <a href="/home/workflows/builder">
                <Pencil data-icon="inline-start" />
                Edit
              </a>
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-start gap-3 rounded-xl border border-destructive/20 bg-destructive-soft/60 p-4">
        <TriangleAlert className="mt-0.5 size-4 shrink-0 text-destructive-text" />
        <p className="min-w-0 flex-1 text-sm">
          <span className="font-semibold">13 shoppers are stuck at “Send cart reminder”.</span>{" "}
          <span className="text-muted-foreground">
            Meta paused the template “cart_reminder_1”. Swap it and they'll get the message right away.
          </span>
        </p>
        <Button size="sm" asChild>
          <a href="/home/workflows/builder?step=reminder">Swap template</a>
        </Button>
      </div>

      <Card className="p-0">
        <dl className="grid grid-cols-2 md:grid-cols-4 md:divide-x [&>div:nth-child(-n+2)]:border-b md:[&>div:nth-child(-n+2)]:border-b-0">
          {kpis.map((k) => (
            <div key={k.label} className="p-4">
              <dt className="text-sm text-muted-foreground">{k.label}</dt>
              <dd className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-semibold tracking-tight tabular-nums">{k.value}</span>
                <span className={cn("text-xs text-muted-foreground", k.danger && "text-destructive-text")}>{k.note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Card>

      <Funnel />

      <section id="runs" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList>
              <TabsTrigger value="all">All runs</TabsTrigger>
              <TabsTrigger value="failed">Failed</TabsTrigger>
              <TabsTrigger value="waiting">Waiting</TabsTrigger>
              <TabsTrigger value="recovered">Recovered</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name"
              className="h-8 w-52 pl-8 text-sm"
            />
          </div>
        </div>
        <Card className="p-0">
          <div className="hidden grid-cols-[minmax(0,1.6fr)_minmax(0,1.2fr)_100px_120px_minmax(0,1.3fr)] gap-4 border-b bg-muted/30 px-4 py-2 text-xs font-medium text-muted-foreground lg:grid">
            <span>Shopper</span>
            <span>Started</span>
            <span>Cart</span>
            <span>Outcome</span>
            <span>Where they are</span>
          </div>
          <div className="divide-y">
            {shown.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setOpen(r)}
                className="grid w-full grid-cols-1 items-center gap-1 px-4 py-3 text-left text-sm transition-colors hover:bg-muted/40 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1.2fr)_100px_120px_minmax(0,1.3fr)] lg:gap-4"
              >
                <span className="min-w-0">
                  <span className="block truncate font-medium">{r.name}</span>
                  <span className="block truncate text-xs text-muted-foreground">{r.phone}</span>
                </span>
                <span className="text-muted-foreground">{r.started}</span>
                <span className="tabular-nums">{r.cart}</span>
                <span>
                  <Badge variant={outcomes[r.outcome].variant}>{outcomes[r.outcome].label}</Badge>
                </span>
                <span className={cn("truncate text-muted-foreground", r.outcome === "failed" && "text-destructive-text")}>
                  {r.outcome === "failed" ? "Stuck at " : ""}
                  {r.at}
                </span>
              </button>
            ))}
            {shown.length === 0 && (
              <p className="px-4 py-10 text-center text-sm text-muted-foreground">No runs match.</p>
            )}
          </div>
        </Card>
      </section>

      <RunDetail run={open} onClose={() => setOpen(null)} />
    </>
  )
}
