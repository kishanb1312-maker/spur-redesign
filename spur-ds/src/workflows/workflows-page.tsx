import * as React from "react"
import {
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  BellRing,
  Clock,
  CreditCard,
  Ellipsis,
  IndianRupee,
  MessageSquareReply,
  PackageCheck,
  Plus,
  Search,
  Send,
  ShoppingCart,
  Sparkles,
  Star,
  TriangleAlert,
  Truck,
  Workflow,
  Zap,
} from "lucide-react"

import { navigate } from "@/lib/router"
import { cn } from "@/lib/utils"
import { Card } from "@/home/home-page"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { InstagramIcon, MessengerIcon, WhatsAppIcon } from "@/showcase/kit"
import { CreateWorkflowDialog, type Start } from "@/workflows/create-dialog"

/*
 * Workflows, redesigned from the competitor research:
 *  - Silent failures are the loudest complaint (WATI, Interakt). Failing runs surface at the top with the
 *    reason and a fix, and every row shows its own success rate.
 *  - Nobody shows run health at a glance. A health strip sums up live flows, runs, delivery and revenue.
 *  - Builders feel rigid and need tutorials. Start from a plain-language prompt (Cheerio) or a ready-made
 *    template that shows its steps up front, instead of an empty list.
 *  - Triggers read like developer settings. Each flow says, in a sentence, when it runs.
 *
 * Two states: a new store (matches the live account: no channel, nothing built yet) and a running store,
 * shown with ?demo=running.
 */

type Channel = "whatsapp" | "instagram" | "messenger"

const channelIcon: Record<Channel, { icon: React.ComponentType<{ className?: string }>; className: string; label: string }> =
  {
    whatsapp: { icon: WhatsAppIcon, className: "text-whatsapp", label: "WhatsApp" },
    instagram: { icon: InstagramIcon, className: "text-instagram", label: "Instagram" },
    messenger: { icon: MessengerIcon, className: "text-facebook", label: "Messenger" },
  }

function ChannelGlyph({ channel, className }: { channel: Channel; className?: string }) {
  const c = channelIcon[channel]
  return <c.icon aria-label={c.label} className={cn("size-3.5", c.className, className)} />
}

/* ------------------------------------------------------------------ */
/* Workflow ideas: one row of ready-made flows above the list           */
/* ------------------------------------------------------------------ */

type Icon = React.ComponentType<{ className?: string }>
type Idea = { title: string; from: { icon: Icon; tile: string }; to: { icon: Icon; tile: string } }

const shopify = (icon: Icon) => ({ icon, tile: "bg-success-soft text-success-text" })
const wa = { icon: WhatsAppIcon, tile: "bg-whatsapp/10 text-whatsapp" }
const ig = { icon: InstagramIcon, tile: "bg-instagram/10 text-instagram" }

const ideasNew: Idea[] = [
  { title: "Remind shoppers who left their cart, then send 10% off", from: shopify(ShoppingCart), to: wa },
  { title: "Ask COD buyers to confirm before you ship", from: shopify(PackageCheck), to: wa },
  { title: "Send the tracking link when an order ships", from: shopify(Truck), to: wa },
  { title: "DM the product link when someone comments “price”", from: { icon: MessageSquareReply, tile: "bg-instagram/10 text-instagram" }, to: ig },
]

const ideasRunning: Idea[] = [
  { title: "Offer ₹50 off to COD buyers who pay online", from: shopify(CreditCard), to: wa },
  { title: "Ask for a review 3 days after delivery", from: shopify(Star), to: wa },
  { title: "Win back customers who haven't ordered in 60 days", from: shopify(Clock), to: wa },
  { title: "Tell shoppers when a product is back in stock", from: shopify(PackageCheck), to: wa },
]

function IdeaCard({ idea }: { idea: Idea }) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border bg-card p-3 shadow-xs">
      <div className="flex items-center gap-1.5">
        <span className={cn("flex size-7 items-center justify-center rounded-md", idea.from.tile)}>
          <idea.from.icon className="size-3.5" />
        </span>
        <ArrowRight className="size-3 text-muted-foreground" />
        <span className={cn("flex size-7 items-center justify-center rounded-md", idea.to.tile)}>
          <idea.to.icon className="size-3.5" />
        </span>
      </div>
      <p className="text-sm leading-snug">{idea.title}</p>
      <Button variant="outline" size="xs" className="mt-auto self-start" asChild>
        <a href="/home/workflows/builder">Use template</a>
      </Button>
    </div>
  )
}

function WorkflowIdeas({ ideas, onBrowse }: { ideas: Idea[]; onBrowse: () => void }) {
  return (
    <section className="rounded-xl border bg-muted/40 p-3">
      <div className="mb-3 flex items-center justify-between gap-2 px-1">
        <p className="text-sm font-medium">
          Workflow ideas <span className="font-normal text-muted-foreground">· picked for D2C stores</span>
        </p>
        <Button variant="ghost" size="xs" onClick={onBrowse}>
          Browse all
          <ArrowRight data-icon="inline-end" />
        </Button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {ideas.map((i) => (
          <IdeaCard key={i.title} idea={i} />
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Prompt bar, pinned to the bottom of the screen                       */
/* ------------------------------------------------------------------ */

const examples = ["Remind people who left their cart", "Confirm COD orders", "Reply to Instagram comments"]

function PromptBar() {
  const [text, setText] = React.useState("")
  return (
    <div className="sticky bottom-0 -mx-4 mt-auto bg-linear-to-t from-background from-60% to-transparent px-4 pt-6 pb-4 lg:-mx-5 lg:px-5 lg:pb-5">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-2">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            navigate("/home/workflows/builder")
          }}
          className="flex w-full items-center gap-2 rounded-full border bg-card py-1.5 pr-1.5 pl-4 shadow-lg focus-within:border-primary-soft-border focus-within:ring-3 focus-within:ring-ring/30"
        >
          <Sparkles className="size-4 shrink-0 text-primary-text" />
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-label="Describe a workflow"
            placeholder="Describe a workflow and Spur drafts the steps…"
            className="h-8 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0 dark:bg-transparent"
          />
          <Button
            type="submit"
            size="icon-sm"
            aria-label="Draft workflow"
            className="shrink-0 rounded-full border-0 bg-linear-to-b from-primary to-[color-mix(in_oklch,var(--primary),black_28%)] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.28),0_0_0_1px_color-mix(in_oklch,var(--primary),black_38%)] hover:brightness-110"
          >
            <ArrowUp />
          </Button>
        </form>
        <div className="flex flex-wrap justify-center gap-1.5">
          {examples.map((e) => (
            <button
              key={e}
              type="button"
              onClick={() => setText(e)}
              className="rounded-full border bg-card px-2.5 py-0.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              {e}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Running store: needs attention, health and the list                 */
/* ------------------------------------------------------------------ */

type Flow = {
  name: string
  trigger: string
  channel: Channel
  status: "live" | "paused" | "draft"
  runs: number[]
  success?: number
  failed?: number
  lastRun: string
  result?: string
}

const flows: Flow[] = [
  {
    name: "Recover abandoned carts",
    trigger: "When a cart is left for 1 hour",
    channel: "whatsapp",
    status: "live",
    runs: [52, 61, 58, 66, 49, 63, 63],
    success: 96.8,
    failed: 13,
    lastRun: "4 min ago",
    result: "₹31,450 recovered",
  },
  {
    name: "Confirm COD orders",
    trigger: "When a COD order is placed",
    channel: "whatsapp",
    status: "live",
    runs: [48, 55, 60, 51, 57, 59, 56],
    success: 99.7,
    failed: 1,
    lastRun: "2 min ago",
    result: "312 orders confirmed",
  },
  {
    name: "Send shipping updates",
    trigger: "When an order is fulfilled in Shopify",
    channel: "whatsapp",
    status: "live",
    runs: [38, 41, 45, 40, 44, 46, 44],
    success: 100,
    failed: 0,
    lastRun: "18 min ago",
    result: "298 customers updated",
  },
  {
    name: "Reply to comments in DMs",
    trigger: "When someone comments “price” on a post",
    channel: "instagram",
    status: "live",
    runs: [12, 30, 26, 18, 22, 31, 25],
    success: 99.4,
    failed: 1,
    lastRun: "1 hr ago",
    result: "41 link clicks",
  },
  {
    name: "Welcome new subscribers",
    trigger: "When a contact opts in from the pop-up",
    channel: "whatsapp",
    status: "live",
    runs: [2, 4, 3, 5, 3, 4, 3],
    success: 100,
    failed: 0,
    lastRun: "3 hr ago",
    result: "6 first orders",
  },
  {
    name: "Back-in-stock alerts",
    trigger: "When a product is restocked",
    channel: "whatsapp",
    status: "paused",
    runs: [0, 0, 0, 0, 0, 0, 0],
    lastRun: "Paused 2 days ago",
  },
  {
    name: "Page message hand-off",
    trigger: "When a Page message mentions “refund”",
    channel: "messenger",
    status: "draft",
    runs: [],
    lastRun: "Edited yesterday",
  },
]

function NeedsAttention() {
  return (
    <div className="flex flex-wrap items-start gap-3 rounded-xl border border-destructive/20 bg-destructive-soft/60 p-4">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-card text-destructive-text shadow-xs ring-1 ring-border">
        <TriangleAlert className="size-4" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">Recover abandoned carts: 13 messages didn’t send since 10:42 AM</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Meta paused the template “cart_reminder_1” for low quality. Shoppers at this step are waiting, not lost.
          Swap the template and they’ll get it right away.
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <Button variant="outline" size="sm" asChild>
          <a href="/home/workflows/runs?status=failed">View failed runs</a>
        </Button>
        <Button size="sm" asChild>
          <a href="/home/workflows/builder?step=reminder">Swap template</a>
        </Button>
      </div>
    </div>
  )
}

const health = [
  { label: "Live workflows", value: "5", note: "of 7", icon: Workflow },
  { label: "Runs this week", value: "1,284", note: "+12% vs last week", icon: Zap },
  { label: "Delivered", value: "98.8%", note: "15 failed", tone: "danger" as const, icon: Send },
  { label: "Revenue from workflows", value: "₹48,200", note: "+₹6,100 vs last week", icon: IndianRupee },
]

function Health() {
  return (
    <Card className="p-0">
      <dl className="grid grid-cols-2 md:grid-cols-4 md:divide-x [&>div:nth-child(-n+2)]:border-b md:[&>div:nth-child(-n+2)]:border-b-0">
        {health.map((h) => (
          <div key={h.label} className="p-4">
            <dt className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <h.icon className="size-3.5" />
              {h.label}
            </dt>
            <dd className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-semibold tracking-tight tabular-nums">{h.value}</span>
              <span className={cn("text-xs text-muted-foreground", h.tone === "danger" && "text-destructive-text")}>
                {h.note}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}

function RunBars({ runs }: { runs: number[] }) {
  if (!runs.length || runs.every((r) => r === 0)) return <span className="text-xs text-muted-foreground">—</span>
  const max = Math.max(...runs)
  const total = runs.reduce((a, b) => a + b, 0)
  return (
    <div className="flex items-center gap-2">
      <div aria-hidden className="flex h-5 items-end gap-0.5">
        {runs.map((r, i) => (
          <span key={i} className="w-1 rounded-sm bg-primary/70" style={{ height: `${Math.max(12, (r / max) * 100)}%` }} />
        ))}
      </div>
      <span className="text-sm tabular-nums">{total.toLocaleString("en-IN")}</span>
    </div>
  )
}

function FlowStatus({ flow }: { flow: Flow }) {
  const [on, setOn] = React.useState(flow.status === "live")
  if (flow.status === "draft")
    return (
      <Badge variant="secondary" className="text-muted-foreground">
        Draft
      </Badge>
    )
  return (
    <label className="flex items-center gap-2 text-sm">
      <Switch size="sm" checked={on} onCheckedChange={setOn} aria-label={`${flow.name} is ${on ? "live" : "paused"}`} />
      <span className={cn(on ? "text-foreground" : "text-muted-foreground")}>{on ? "Live" : "Paused"}</span>
    </label>
  )
}

/* written out in full so Tailwind can see the class */
const cols = "lg:grid-cols-[minmax(0,2.4fr)_110px_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.3fr)_36px]"

function FlowRow({ f }: { f: Flow }) {
  const failing = (f.failed ?? 0) > 5
  return (
    <div
      className={cn(
        "grid grid-cols-1 items-center gap-4 px-4 py-3 text-sm transition-colors hover:bg-muted/40",
        cols,
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        <span className="relative flex size-9 shrink-0 items-center justify-center rounded-lg border bg-background">
          <ChannelGlyph channel={f.channel} className="size-4" />
          {failing && (
            <span className="absolute -top-1 -right-1 size-2.5 rounded-full bg-destructive ring-2 ring-card" />
          )}
        </span>
        <div className="min-w-0">
          <a href="/home/workflows/runs" className="block truncate font-medium hover:underline">
            {f.name}
          </a>
          <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
            <Zap className="size-3 shrink-0" />
            {f.trigger}
          </p>
        </div>
      </div>
      <FlowStatus flow={f} />
      <RunBars runs={f.runs} />
      <div>
        {f.success === undefined ? (
          <span className="text-xs text-muted-foreground">—</span>
        ) : (
          <>
            <span className="tabular-nums">{f.success}%</span>
            {f.failed ? (
              <span className={cn("ml-1.5 text-xs", failing ? "text-destructive-text" : "text-muted-foreground")}>
                {f.failed} failed
              </span>
            ) : null}
          </>
        )}
      </div>
      <div className="min-w-0">
        <p className="truncate">{f.result ?? <span className="text-muted-foreground">—</span>}</p>
        <p className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="size-3" />
          {f.lastRun}
        </p>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon-sm" aria-label={`More for ${f.name}`}>
            <Ellipsis />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuItem asChild>
            <a href="/home/workflows/builder">Edit</a>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <a href="/home/workflows/runs">View runs</a>
          </DropdownMenuItem>
          <DropdownMenuItem>Duplicate</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

const sorts = [
  { value: "updated", label: "Recently updated" },
  { value: "runs", label: "Most runs" },
  { value: "failed", label: "Most failures" },
  { value: "name", label: "Name" },
]

function FlowList({ items, onCreate }: { items: Flow[]; onCreate: () => void }) {
  const [tab, setTab] = React.useState("all")
  const [sort, setSort] = React.useState("updated")
  const [q, setQ] = React.useState("")
  const count = (s?: Flow["status"]) => items.filter((f) => !s || f.status === s).length
  const shown = items
    .filter((f) => tab === "all" || f.status === tab)
    .filter((f) => f.name.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) =>
      sort === "runs"
        ? b.runs.reduce((x, y) => x + y, 0) - a.runs.reduce((x, y) => x + y, 0)
        : sort === "failed"
          ? (b.failed ?? 0) - (a.failed ?? 0)
          : sort === "name"
            ? a.name.localeCompare(b.name)
            : 0,
    )
  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            <TabsTrigger value="all">All {count()}</TabsTrigger>
            <TabsTrigger value="live">Live {count("live")}</TabsTrigger>
            <TabsTrigger value="paused">Paused {count("paused")}</TabsTrigger>
            <TabsTrigger value="draft">Drafts {count("draft")}</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <ArrowUpDown data-icon="inline-start" />
                {sorts.find((s) => s.value === sort)?.label}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuLabel>Sort by</DropdownMenuLabel>
              <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
                {sorts.map((s) => (
                  <DropdownMenuRadioItem key={s.value} value={s.value}>
                    {s.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search workflows"
              className="h-8 w-52 pl-8 text-sm"
            />
          </div>
        </div>
      </div>
      <Card className="p-0">
        <div
          className={cn(
            "hidden gap-4 border-b bg-muted/30 px-4 py-2 text-xs font-medium text-muted-foreground lg:grid",
            cols,
          )}
        >
          <span>Workflow</span>
          <span>Status</span>
          <span>Runs, last 7 days</span>
          <span>Success</span>
          <span>Result</span>
          <span className="sr-only">Actions</span>
        </div>
        <div className="divide-y">
          {shown.map((f) => (
            <FlowRow key={f.name} f={f} />
          ))}
          {items.length === 0 ? (
            <div className="flex flex-col items-center gap-2 px-4 py-14 text-center">
              <span className="flex size-10 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                <Workflow className="size-5" />
              </span>
              <p className="mt-1 text-sm font-semibold">Automate your store</p>
              <p className="max-w-sm text-sm text-muted-foreground">
                Workflows message shoppers for you when something happens in Shopify, Instagram or WhatsApp. Pick an
                idea above, describe one below, or build your own.
              </p>
              <Button size="sm" className="mt-2" onClick={onCreate}>
                <Plus data-icon="inline-start" />
                New workflow
              </Button>
            </div>
          ) : (
            shown.length === 0 && (
              <p className="px-4 py-10 text-center text-sm text-muted-foreground">No workflows match “{q}”.</p>
            )
          )}
        </div>
      </Card>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

/** Trial status as a quiet pill beside the title; the full sentence sits in the tooltip. */
function TrialNote() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span
            tabIndex={0}
            className="inline-flex h-6 items-center gap-1.5 rounded-full border border-primary-soft-border bg-primary-soft px-2.5 text-xs font-medium text-primary-text"
          >
            <BellRing className="size-3" />
            Goes live when your trial starts
          </span>
        </TooltipTrigger>
        <TooltipContent side="bottom" className="max-w-60">
          Build and test workflows now. They switch on when your 14-day trial starts.
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export function WorkflowsPage() {
  const running = new URLSearchParams(window.location.search).get("demo") === "running"
  const [creating, setCreating] = React.useState<Start | null>(null)
  const create = (start: Start = "template") => setCreating(start)
  return (
    <>
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight">Workflows</h1>
            {!running && <TrialNote />}
          </div>
          <Button size="sm" onClick={() => create("blank")}>
            <Plus data-icon="inline-start" />
            New workflow
          </Button>
          <CreateWorkflowDialog
            open={creating !== null}
            defaultStart={creating ?? "template"}
            onOpenChange={(o) => !o && setCreating(null)}
          />
        </div>
      </div>
      {running && (
        <>
          <NeedsAttention />
          <Health />
        </>
      )}
      <WorkflowIdeas ideas={running ? ideasRunning : ideasNew} onBrowse={() => create("template")} />
      <FlowList items={running ? flows : []} onCreate={() => create("blank")} />
      <PromptBar />
    </>
  )
}
