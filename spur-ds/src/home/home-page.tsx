import * as React from "react"
import {
  ArrowLeftRight,
  Bell,
  Bot,
  CalendarClock,
  ChartColumn,
  CircleHelp,
  Contact,
  Crown,
  Funnel,
  House,
  Inbox,
  LogOut,
  Megaphone,
  MessageCircle,
  MessageSquareText,
  PanelLeft,
  Plug,
  Receipt,
  Rocket,
  Search,
  Settings,
  ShoppingBag,
  Sparkles,
  UserRound,
  Workflow,
  Activity,
  ArrowUpRight,
  CircleCheck,
  CircleDashed,
  IndianRupee,
  PackageCheck,
  Users,
  X,
  BotMessageSquare,
  Headset,
  MessageCircleMore,
  MessageCircleReply,
  MessageSquareReply,
  MessagesSquare,
  MousePointerClick,
  ShoppingCart,
  Truck,
} from "lucide-react"
import { Line, LineChart, XAxis } from "recharts"

import { useInterceptLinks, useLocation } from "@/lib/router"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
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
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { Kbd } from "@/components/ui/kbd"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { InstagramIcon, MessengerIcon, SpurLogo, WhatsAppIcon } from "@/showcase/kit"
import { WorkflowBuilder } from "@/workflows/builder"
import { WorkflowRunsPage } from "@/workflows/runs-page"
import { WorkflowsPage } from "@/workflows/workflows-page"

/**
 * Spur home (use.spurnow.com/home), restyled.
 * Only what the live dashboard shows today: sidebar (with search, Ask Spur AI and account menu), trial banner, greeting,
 * "needs you" card (view-only upsell now sits in the sidebar), Results, Running now, Worth a look, Resources and the status line.
 */

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

export function SectionHeader({ title, sub, children }: { title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-base font-semibold tracking-tight">
        {title}
        {sub && <span className="font-normal text-muted-foreground"> · {sub}</span>}
      </h2>
      {children}
    </div>
  )
}

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("relative overflow-hidden rounded-xl border bg-card p-5 shadow-xs", className)}>{children}</div>
  )
}

/* ------------------------------------------------------------------ */
/* Sidebar: Spur's navigation, collapsible to an icon rail              */
/* ------------------------------------------------------------------ */

const SidebarCollapsed = React.createContext(false)

/** Shows a right-side tooltip with the label, only while the sidebar is collapsed. */
function RailTip({ label, children }: { label: string; children: React.ReactElement }) {
  const collapsed = React.useContext(SidebarCollapsed)
  if (!collapsed) return children
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  )
}

function NavItem({ icon: Icon, label, href }: { icon: React.ElementType; label: string; href?: string }) {
  const collapsed = React.useContext(SidebarCollapsed)
  const path = useLocation().pathname.replace(/\/$/, "")
  const active = !!href && (path === href || (href !== "/home" && path.startsWith(href + "/")))
  return (
    <RailTip label={label}>
      <a
        href={href ?? "#"}
        aria-label={collapsed ? label : undefined}
        aria-current={active ? "page" : undefined}
        onClick={href ? undefined : (e) => e.preventDefault()}
        className={cn(
          "flex h-8 items-center gap-2.5 rounded-lg px-2.5 text-sm text-foreground/80 transition-colors hover:bg-background/70 hover:text-foreground",
          collapsed && "size-9 justify-center px-0",
          active && "bg-background font-medium text-foreground shadow-xs ring-1 ring-border",
        )}
      >
        <Icon className={cn("size-4 shrink-0 text-muted-foreground", active && "text-foreground")} />
        {!collapsed && <span className="truncate">{label}</span>}
      </a>
    </RailTip>
  )
}

function NavGroup({ label, children }: { label: string; children: React.ReactNode }) {
  const collapsed = React.useContext(SidebarCollapsed)
  return (
    <div className="space-y-0.5">
      {collapsed ? (
        <div aria-hidden className="mb-2 h-px w-6 bg-border" />
      ) : (
        <div className="px-2.5 pb-1 text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
          {label}
        </div>
      )}
      {children}
    </div>
  )
}

function SidebarSearch() {
  const collapsed = React.useContext(SidebarCollapsed)
  return (
    <RailTip label="Search ⌘K">
      <button
        aria-label="Search"
        className={cn(
          "flex h-8 w-full items-center gap-2 rounded-lg bg-background px-2.5 text-sm text-muted-foreground shadow-xs ring-1 ring-border transition-colors hover:text-foreground",
          collapsed && "size-9 justify-center px-0",
        )}
      >
        <Search className="size-4 shrink-0" />
        {!collapsed && (
          <>
            <span className="truncate">Search</span>
            <Kbd className="ml-auto">⌘K</Kbd>
          </>
        )}
      </button>
    </RailTip>
  )
}

function UserMenu() {
  const collapsed = React.useContext(SidebarCollapsed)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          aria-label="Account menu"
          className="flex size-8 items-center justify-center rounded-full transition-shadow hover:ring-2 hover:ring-border data-[state=open]:ring-2 data-[state=open]:ring-primary/40"
        >
          <Avatar className="size-7">
            <AvatarFallback className="bg-teal-600 text-xs font-medium text-white">K</AvatarFallback>
          </Avatar>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side={collapsed ? "right" : "top"} align={collapsed ? "end" : "start"} className="w-60">
        <DropdownMenuLabel className="font-normal">
          <span className="block text-sm font-medium text-foreground">Kishan Bhalani</span>
          <span className="block text-xs text-muted-foreground">Workspace 14138 · Free plan</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <UserRound />
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Settings />
          Settings
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CircleHelp />
          Help & support
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <ArrowLeftRight />
          Switch to legacy
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOut />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/* Notifications. Product updates ("What's new") live here now, next to account and workspace alerts.
   Sample items for the prototype: the first two mirror real state, the rest are placeholders. */
type Notice = {
  id: string
  kind: "update" | "account"
  title: string
  body: string
  time: string
  action?: string
  hero?: boolean
}

const notices: Notice[] = [
  {
    id: "trial",
    kind: "account",
    title: "Your trial hasn't started",
    body: "Connect a channel to start your 14-day trial and begin receiving messages.",
    time: "Today",
    action: "Connect a channel",
  },
  {
    id: "new-spur",
    kind: "update",
    title: "Welcome to the new Spur",
    body: "Rebuilt from the ground up: a home page that tells you what needs you, a faster inbox, and every channel in one calm place. Same account, same data.",
    time: "21 Oct",
    hero: true,
  },
  {
    id: "templates",
    kind: "update",
    title: "Template approval status in one list",
    body: "See which message templates Meta approved, rejected or is still reviewing, without opening each one.",
    time: "14 Oct",
  },
  {
    id: "workspace",
    kind: "account",
    title: "Workspace 14138 is ready",
    body: "You're on the Free plan. Choose a plan any time to turn on automations and broadcasts.",
    time: "9 Oct",
  },
]

function NoticeHero() {
  return (
    <div className="relative mt-2.5 flex h-16 items-center gap-3 overflow-hidden rounded-lg bg-linear-to-br from-primary-soft to-secondary px-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-linear-to-b from-primary-from to-primary text-primary-foreground shadow-sm">
        <SpurLogo className="size-4.5" />
      </span>
      <div className="flex flex-1 items-end gap-0.5 rounded-md border bg-card p-1.5 shadow-xs">
        {[30, 55, 40, 70, 60, 85, 75].map((h, i) => (
          <span key={i} className="w-1.5 rounded-sm bg-primary" style={{ height: h * 0.28 }} />
        ))}
      </div>
    </div>
  )
}

function NoticeItem({ n, unread }: { n: Notice; unread: boolean }) {
  const Icon = n.kind === "update" ? Sparkles : Rocket
  return (
    <li className="relative flex gap-3 px-4 py-3.5 transition-colors hover:bg-secondary/60">
      <span
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-lg ring-1",
          n.kind === "update"
            ? "bg-primary-soft text-primary-text ring-primary-soft-border"
            : "bg-secondary text-muted-foreground ring-border",
        )}
      >
        <Icon className="size-4" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-start gap-2">
          <p className={cn("flex-1 text-sm leading-snug", unread ? "font-semibold" : "font-medium")}>{n.title}</p>
          <span className="shrink-0 pt-0.5 text-xs text-muted-foreground">{n.time}</span>
        </div>
        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{n.body}</p>
        {n.hero && <NoticeHero />}
        {n.action && (
          <Button size="xs" variant="outline" className="mt-2">
            {n.action}
          </Button>
        )}
      </div>
      {unread && <span aria-label="Unread" className="absolute top-5 left-1.5 size-1.5 rounded-full bg-primary" />}
    </li>
  )
}

function NotificationsButton() {
  const collapsed = React.useContext(SidebarCollapsed)
  const [unread, setUnread] = React.useState<Set<string>>(() => new Set(["trial", "new-spur"]))
  const [tab, setTab] = React.useState("all")
  const list = tab === "updates" ? notices.filter((n) => n.kind === "update") : notices
  return (
    <Popover>
      <RailTip label="Notifications">
        <PopoverTrigger asChild>
          <button
            aria-label={`Notifications${unread.size ? `, ${unread.size} unread` : ""}`}
            className="relative flex size-8 items-center justify-center rounded-lg bg-background text-muted-foreground shadow-xs ring-1 ring-border transition-colors hover:text-foreground data-[state=open]:text-foreground data-[state=open]:ring-primary/40"
          >
            <Bell className="size-4" />
            {unread.size > 0 && (
              <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground ring-2 ring-secondary tabular-nums">
                {unread.size}
              </span>
            )}
          </button>
        </PopoverTrigger>
      </RailTip>
      <PopoverContent
        side="right"
        align="end"
        sideOffset={collapsed ? 14 : 18}
        className="w-96 gap-0 overflow-hidden p-0"
      >
        <div className="flex items-center justify-between border-b px-4 py-3">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-semibold">Notifications</h2>
            {unread.size > 0 && <Badge variant="info">{unread.size} new</Badge>}
          </div>
          <button
            onClick={() => setUnread(new Set())}
            disabled={unread.size === 0}
            className="text-xs font-medium text-primary-text hover:underline disabled:pointer-events-none disabled:text-muted-foreground"
          >
            Mark all as read
          </button>
        </div>
        <Tabs value={tab} onValueChange={setTab} className="gap-0">
          <div className="border-b px-4 py-2">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="updates">Product updates</TabsTrigger>
            </TabsList>
          </div>
        </Tabs>
        <ul className="max-h-[420px] divide-y overflow-y-auto">
          {list.map((n) => (
            <NoticeItem key={n.id} n={n} unread={unread.has(n.id)} />
          ))}
        </ul>
        <div className="border-t px-4 py-2.5 text-center">
          <a href="#" className="text-xs font-medium text-primary-text hover:underline">
            See all updates
          </a>
        </div>
      </PopoverContent>
    </Popover>
  )
}

/** Upsell, moved from the "needs you" row into the sidebar foot. Compact gradient card, left-aligned, one small action. */
function PlanCard() {
  const collapsed = React.useContext(SidebarCollapsed)
  // the collapsed rail stays icons-only: no plan card there
  if (collapsed) return null
  return (
    <div className="relative overflow-hidden rounded-xl bg-linear-to-b from-primary-soft/70 to-background p-3 shadow-xs ring-1 ring-primary-soft-border">
      {/* faint grid, fading out downwards */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-size-[16px_16px] mask-[linear-gradient(to_bottom,black,transparent)] opacity-60"
      />
      <div className="relative">
        <span className="flex size-7 items-center justify-center rounded-lg bg-background text-primary-text shadow-xs ring-1 ring-border">
          <Crown className="size-3.5" />
        </span>
        <h3 className="mt-2.5 text-[13px] leading-snug font-semibold">Spur is in view-only mode</h3>
        <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
          Automations, AI replies and broadcasts are off until you choose a plan.
        </p>
        <Button size="sm" className="mt-2.5">
          Choose a plan
        </Button>
      </div>
    </div>
  )
}

/** B + C: no top bar. Search and Ask Spur AI live at the top of the sidebar, the account menu at its foot.
 *  Collapses to a 64px icon rail (button or ⌘B / Ctrl+B); the choice is remembered. */
function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  return (
    <SidebarCollapsed.Provider value={collapsed}>
      <aside
        className={cn(
          "hidden shrink-0 flex-col overflow-hidden transition-[width] duration-200 ease-out lg:flex",
          collapsed ? "w-16" : "w-60",
        )}
      >
        <div className={cn("flex h-14 items-center gap-2 px-3", collapsed && "justify-center px-0")}>
          {collapsed ? (
            <RailTip label="Expand sidebar  ⌘B">
              <button
                onClick={onToggle}
                aria-label="Expand sidebar"
                className="group relative flex size-8 items-center justify-center rounded-lg bg-linear-to-b from-primary-from to-primary text-primary-foreground shadow-sm"
              >
                <SpurLogo className="size-5 transition-opacity group-hover:opacity-0" />
                <PanelLeft className="absolute size-4 opacity-0 transition-opacity group-hover:opacity-100" />
              </button>
            </RailTip>
          ) : (
            <>
              <span className="flex size-8 items-center justify-center rounded-lg bg-linear-to-b from-primary-from to-primary text-primary-foreground shadow-sm">
                <SpurLogo className="size-5" />
              </span>
              <span className="text-lg font-semibold tracking-tight">Spur</span>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={onToggle}
                aria-label="Collapse sidebar"
                title="Collapse sidebar (⌘B)"
                className="ml-auto text-muted-foreground"
              >
                <PanelLeft />
              </Button>
            </>
          )}
        </div>

        <div className={cn("space-y-0.5 px-3 pb-3", collapsed && "flex flex-col items-center px-0")}>
          <SidebarSearch />
          <div className="pt-1.5">
            <NavItem icon={Sparkles} label="Ask Spur AI" />
          </div>
        </div>

        <div
          className={cn(
            "flex-1 space-y-5 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border-t border-border/70 px-3 pt-4 pb-2",
            collapsed && "flex flex-col items-center space-y-3 px-0 [&>div]:flex [&>div]:flex-col [&>div]:items-center",
          )}
        >
          <div className="space-y-0.5">
            <NavItem icon={House} label="Home" href="/home" />
            <NavItem icon={Inbox} label="Inbox" />
            <NavItem icon={ChartColumn} label="Analytics" />
          </div>
          <NavGroup label="Engage">
            <NavItem icon={Megaphone} label="Broadcasts" />
            <NavItem icon={MessageSquareText} label="Message Templates" />
          </NavGroup>
          <NavGroup label="Automate">
            <NavItem icon={Bot} label="AI Agents" />
            <NavItem icon={Workflow} label="Workflows" href="/home/workflows" />
            <NavItem icon={MessageCircle} label="Comment to DM" />
          </NavGroup>
          <NavGroup label="Audience">
            <NavItem icon={Contact} label="Contacts" />
            <NavItem icon={Funnel} label="Segments & Tags" />
            <NavItem icon={ShoppingBag} label="Orders" />
            <NavItem icon={Receipt} label="Payments" />
          </NavGroup>
        </div>

        {!collapsed && (
          <div className="px-3 pb-3">
            <PlanCard />
          </div>
        )}

        {/* compact footer: avatar (account menu) left, notifications right; stacked when collapsed */}
        <div
          className={cn(
            "flex items-center justify-between border-t border-border/70 px-3 pt-3 pb-1",
            collapsed && "flex-col-reverse gap-1 px-0",
          )}
        >
          <UserMenu />
          <NotificationsButton />
        </div>
      </aside>
    </SidebarCollapsed.Provider>
  )
}

function useSidebarCollapsed() {
  const [collapsed, setCollapsed] = React.useState(() => localStorage.getItem("spur-sidebar") === "collapsed")
  const toggle = React.useCallback(() => {
    setCollapsed((c) => {
      localStorage.setItem("spur-sidebar", c ? "expanded" : "collapsed")
      return !c
    })
  }, [])
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "b") {
        e.preventDefault()
        toggle()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [toggle])
  return [collapsed, toggle] as const
}

/** Small screens only: the sidebar is hidden, so keep logo, search and account in a compact bar. */
function MobileBar() {
  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4 lg:hidden">
      <span className="flex size-8 items-center justify-center rounded-lg bg-linear-to-b from-primary-from to-primary text-primary-foreground shadow-sm">
        <SpurLogo className="size-5" />
      </span>
      <span className="font-semibold tracking-tight">Spur</span>
      <div className="ml-auto flex items-center gap-1">
        <Button variant="ghost" size="icon-sm" aria-label="Search">
          <Search />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Ask Spur AI">
          <Sparkles />
        </Button>
        <Avatar className="size-8">
          <AvatarFallback className="bg-teal-600 text-sm font-medium text-white">K</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}

/* ------------------------------------------------------------------ */
/* Trial banner                                                         */
/* ------------------------------------------------------------------ */

/** Small closable pill in the page header; replaces the full-width trial banner. */
function TrialPill() {
  const [open, setOpen] = React.useState(true)
  if (!open) return null
  return (
    <div className="flex h-8 w-full items-center gap-2 rounded-full border bg-card pr-1 pl-3 text-xs shadow-xs">
      <Rocket className="size-3 shrink-0 text-primary-text" />
      <span className="min-w-0 flex-1 truncate">
        <span className="font-medium text-primary-text">Trial not started.</span>{" "}
        <span className="hidden text-muted-foreground sm:inline">Connect a channel to start your 14 days.</span>
      </span>
      <Button size="xs" className="h-6 rounded-full text-[11px]">
        <Plug data-icon="inline-start" />
        Connect
      </Button>
      <Button
        variant="ghost"
        size="icon-xs"
        className="rounded-full text-muted-foreground"
        aria-label="Dismiss trial notice"
        onClick={() => setOpen(false)}
      >
        <X />
      </Button>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Dashboard sections, reworked from the WhatsApp-tools competitor     */
/* research (WATI, Interakt, AiSensy, Gallabox, DoubleTick, …):         */
/*  1. Setup guide: onboarding and connection confusion is a top        */
/*     complaint; Gallabox's Connect → Configure → Deploy loop works.   */
/*  2. Results: analytics are "shallow" everywhere. Show outcomes       */
/*     (orders, revenue), not just a conversation count.                */
/*  3. Automations: silent failures are complaint #1. Live / runs /     */
/*     failed are always visible, even before anything runs.           */
/*  4. Inbox and channels stay, merged into fewer cards. Product     */
/*     updates moved to the notifications panel (bell, sidebar foot).  */
/* All numbers are this workspace's real values: a new, unconnected     */
/* store, so everything reads zero.                                     */
/* ------------------------------------------------------------------ */

const setupSteps = [
  {
    title: "Connect WhatsApp",
    body: "Recover abandoned carts and confirm orders automatically. Most stores see their first recovered cart within a day.",
    action: "Connect WhatsApp",
    icon: MessageCircle,
  },
  {
    title: "Turn on an automation",
    body: "Start from a ready-made workflow like cart recovery. Every run, and any failure, shows up on this page.",
    action: "Browse templates",
    icon: Workflow,
  },
  {
    title: "Invite your team",
    body: "Seats are unlimited on your plan, so everyone can answer from the same inbox.",
    action: "Invite",
    icon: Users,
  },
]

function SetupGuide() {
  const done = 0
  return (
    <section className="space-y-3">
      <SectionHeader title="Get Spur running" sub={`${done} of ${setupSteps.length} done`}>
        <div className="flex items-center gap-3">
          <Progress
            value={(done / setupSteps.length) * 100}
            aria-label="Setup progress"
            className="h-1.5 w-24 bg-border"
          />
          <Button variant="ghost" size="sm" className="text-muted-foreground">
            Hide
          </Button>
        </div>
      </SectionHeader>
      <Card className="p-0">
        <ol className="grid divide-y md:grid-cols-3 md:divide-x md:divide-y-0">
          {setupSteps.map((step, i) => {
            const current = i === done
            return (
              <li key={step.title} className={cn("relative flex flex-col gap-3 p-5", current && "bg-primary-soft/30")}>
                <div className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums ring-1",
                      current
                        ? "bg-primary text-primary-foreground ring-primary"
                        : "bg-background text-muted-foreground ring-border",
                    )}
                  >
                    {i + 1}
                  </span>
                  <h3 className="text-sm font-semibold">{step.title}</h3>
                </div>
                <p className="flex-1 text-sm text-muted-foreground">{step.body}</p>
                <div>
                  <Button size="sm" variant={current ? "default" : "outline"} disabled={i === 1 && !current}>
                    <step.icon data-icon="inline-start" />
                    {step.action}
                  </Button>
                  {i === 1 && !current && <span className="ml-2 text-xs text-muted-foreground">After step 1</span>}
                </div>
              </li>
            )
          })}
        </ol>
      </Card>
    </section>
  )
}

/* Daily conversations for the chosen range, ending Wed 9 Dec. All zero for a new store. */
const ranges = [
  { value: "7", label: "Last 7 days" },
  { value: "30", label: "Last 30 days" },
  { value: "90", label: "Last 90 days" },
]
const rangeDays = (n: number) =>
  Array.from({ length: n }, (_, i) => {
    const d = new Date(2026, 11, 9 - (n - 1) + i)
    return {
    day: d
      .toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
      })
      .replace(",", ""),
    conversations: 0,
  }
  })
const chartConfig = {
  conversations: { label: "Conversations", color: "var(--primary)" },
} satisfies ChartConfig

const kpis = [
  { label: "Conversations", value: "0", icon: MessageCircle },
  { label: "Answered by AI", value: "0%", icon: Bot },
  { label: "Orders confirmed", value: "0", icon: PackageCheck },
  { label: "Revenue recovered", value: "₹0", icon: IndianRupee },
]

function Results() {
  const [range, setRange] = React.useState("30")
  const days = React.useMemo(() => rangeDays(Number(range)), [range])
  return (
    <section className="space-y-3">
      <SectionHeader title="Results">
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <CalendarClock data-icon="inline-start" />
                {ranges.find((r) => r.value === range)?.label}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Compared with the period before</DropdownMenuLabel>
              <DropdownMenuRadioGroup value={range} onValueChange={setRange}>
                {ranges.map((r) => (
                  <DropdownMenuRadioItem key={r.value} value={r.value}>
                    {r.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline" size="sm" asChild>
            <a href="#">
              Analytics
              <ArrowUpRight data-icon="inline-end" />
            </a>
          </Button>
        </div>
      </SectionHeader>
      <Card className="p-0">
        <dl className="grid grid-cols-2 divide-border md:grid-cols-4 md:divide-x [&>div:nth-child(-n+2)]:border-b md:[&>div:nth-child(-n+2)]:border-b-0">
          {kpis.map((k) => (
            <div key={k.label} className="p-5">
              <dt className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <k.icon className="size-3.5" />
                {k.label}
              </dt>
              <dd className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-semibold tracking-tight tabular-nums">{k.value}</span>
                <span className="text-xs text-muted-foreground">no change</span>
              </dd>
            </div>
          ))}
        </dl>
        <div className="relative border-t px-5 pt-4 pb-3">
          <ChartContainer config={chartConfig} className="aspect-auto h-32 w-full">
            <LineChart data={days} margin={{ left: 8, right: 8, top: 8 }}>
              <XAxis
                dataKey="day"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                fontSize={11}
                ticks={[days[0].day, days[days.length - 1].day]}
                interval="preserveStartEnd"
              />
              <ChartTooltip cursor={false} content={<ChartTooltipContent hideIndicator />} />
              <Line
                dataKey="conversations"
                type="linear"
                stroke="var(--color-conversations)"
                strokeWidth={2}
                strokeDasharray="6 6"
                strokeOpacity={0.5}
                dot={false}
                activeDot={{ r: 4 }}
              />
            </LineChart>
          </ChartContainer>
          <p className="pointer-events-none absolute inset-x-0 top-8 text-center text-sm text-muted-foreground">
            Numbers start moving once a channel is connected.
          </p>
        </div>
      </Card>
    </section>
  )
}

function Stat({ label, value, tone }: { label: string; value: number; tone?: "danger" }) {
  return (
    <div className="rounded-lg bg-secondary px-3 py-2.5">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div
        className={cn(
          "mt-0.5 text-xl font-semibold tabular-nums",
          tone === "danger" && value > 0 && "text-destructive-text",
        )}
      >
        {value}
      </div>
    </div>
  )
}

function Automations() {
  return (
    <Card className="flex flex-col">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          <Activity className="size-4 text-muted-foreground" />
          Automations
        </h3>
        <Button variant="outline" size="sm" asChild>
          <a href="/home/workflows">Open workflows</a>
        </Button>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        <Stat label="Live" value={0} />
        <Stat label="Runs today" value={0} />
        <Stat label="Failed" value={0} tone="danger" />
      </div>
      <div className="mt-4 flex flex-1 items-start gap-3 rounded-lg border border-dashed p-4">
        <CircleDashed className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
        <div>
          <div className="text-sm font-medium">No automations live yet</div>
          <p className="mt-0.5 text-sm text-muted-foreground">
            When workflows run, failures show up here straight away, so nothing stops silently.
          </p>
        </div>
      </div>
    </Card>
  )
}

function InboxCard() {
  return (
    <Card className="flex flex-col">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          <Inbox className="size-4 text-muted-foreground" />
          Inbox
        </h3>
        <Button variant="outline" size="sm" asChild>
          <a href="#">Open inbox</a>
        </Button>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Stat label="Waiting" value={0} />
        <Stat label="Unread" value={0} />
      </div>
      <div className="mt-auto pt-6">
        <div className="flex items-center gap-2 text-sm font-medium">
          <CircleCheck className="size-4 text-success" />
          You're all caught up
        </div>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Everyone has been answered. New conversations show up here as they arrive.
        </p>
      </div>
    </Card>
  )
}

function RunningNow() {
  return (
    <section className="space-y-3">
      <SectionHeader title="Running now" />
      <div className="grid gap-3 lg:grid-cols-[3fr_2fr]">
        <Automations />
        <InboxCard />
      </div>
    </section>
  )
}

/* The four channels from Spur's onboarding ("Where do customers message you?"), restyled for the new brand. */
type Channel = {
  name: string
  tagline: string
  perk?: string
  logo: React.ComponentType<{ className?: string }>
  tint: string
  glyph: string
  features: { icon: React.ComponentType<{ className?: string }>; text: string }[]
}

const channels: Channel[] = [
  {
    name: "WhatsApp",
    tagline: "Where most customers already are",
    perk: "₹100 free credits",
    logo: WhatsAppIcon,
    tint: "from-whatsapp/15",
    glyph: "text-whatsapp",
    features: [
      { icon: Megaphone, text: "Broadcast offers and launches" },
      { icon: ShoppingCart, text: "Recover abandoned carts" },
      { icon: Truck, text: "Send order and shipping updates" },
    ],
  },
  {
    name: "Instagram",
    tagline: "Turn followers into buyers",
    perk: "Unlimited comment to DM",
    logo: InstagramIcon,
    tint: "from-instagram/12",
    glyph: "text-instagram",
    features: [
      { icon: MessageSquareReply, text: "Auto-DM everyone who comments" },
      { icon: Inbox, text: "Reply to every DM from one inbox" },
      { icon: ShoppingBag, text: "Share products right in the chat" },
    ],
  },
  {
    name: "Live chat",
    tagline: "A chat widget for your website",
    logo: MessageCircleMore,
    tint: "from-primary-soft/70",
    glyph: "text-primary",
    features: [
      { icon: MousePointerClick, text: "Answer shoppers while they browse" },
      { icon: BotMessageSquare, text: "Let AI handle common questions" },
      { icon: Inbox, text: "Every chat lands in one inbox" },
    ],
  },
  {
    name: "Messenger",
    tagline: "Chats from your Facebook Page",
    logo: MessengerIcon,
    tint: "from-facebook/12",
    glyph: "text-facebook",
    features: [
      { icon: MessagesSquare, text: "Reply to every Page message" },
      { icon: MessageCircleReply, text: "Auto-reply to post comments" },
      { icon: Headset, text: "Hand off to your team anytime" },
    ],
  },
]

function ChannelCard({ channel: c, primary }: { channel: Channel; primary?: boolean }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border bg-card shadow-xs">
      <div className={cn("relative flex items-center justify-between gap-2 bg-linear-to-b to-card p-4", c.tint)}>
        {/* faint grid, fading out downwards (same motif as the plan card) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-size-[16px_16px] mask-[linear-gradient(to_bottom,black,transparent)] opacity-60"
        />
        <span className="relative flex size-10 items-center justify-center rounded-xl bg-card shadow-xs ring-1 ring-border">
          <c.logo className={cn("size-5", c.glyph)} />
        </span>
        {c.perk && (
          <Badge variant="outline" className="relative bg-card">
            {c.perk}
          </Badge>
        )}
      </div>
      <div className="flex flex-1 flex-col px-4 pb-4">
        <h3 className="text-sm font-semibold">{c.name}</h3>
        <p className="mt-0.5 text-xs text-muted-foreground">{c.tagline}</p>
        <ul className="mt-4 mb-6 space-y-3 border-t pt-4">
          {c.features.map((f) => (
            <li key={f.text} className="flex items-start gap-2 text-sm">
              <f.icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              {f.text}
            </li>
          ))}
        </ul>
        <Button variant={primary ? "default" : "outline"} size="sm" className="mt-auto w-full">
          Connect {c.name}
        </Button>
      </div>
    </div>
  )
}

function WorthALook() {
  return (
    <section className="space-y-3">
      <SectionHeader title="Where do customers message you?">
        <p className="text-xs text-muted-foreground">Your 14-day trial starts when you connect.</p>
      </SectionHeader>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {channels.map((c, i) => (
          <ChannelCard key={c.name} channel={c} primary={i === 0} />
        ))}
      </div>
    </section>
  )
}

/** Deep blue gradient button with an inner highlight, used for Spur AI entry points. */
export function AskAiButton({ children = "Ask Spur AI", className }: { children?: React.ReactNode; className?: string }) {
  return (
    <Button
      size="sm"
      className={cn(
        "border-0 bg-linear-to-b from-primary to-[color-mix(in_oklch,var(--primary),black_28%)] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.28),inset_0_0_0_1px_rgb(255_255_255/0.08),0_0_0_1px_color-mix(in_oklch,var(--primary),black_38%),0_3px_8px_-2px_color-mix(in_oklch,var(--primary),transparent_45%)] transition-[filter] hover:from-primary hover:to-[color-mix(in_oklch,var(--primary),black_28%)] hover:brightness-110",
        className,
      )}
    >
      <Sparkles data-icon="inline-start" className="fill-white/90" />
      {children}
    </Button>
  )
}

function Dashboard() {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <AskAiButton />
      </div>
      <SetupGuide />
      <Results />
      <RunningNow />
      <WorthALook />
    </>
  )
}

/** Tiny path router: the builder fills the whole content box, every other page gets the usual padding. */
function Route() {
  const path = useLocation().pathname
  if (path.startsWith("/home/workflows/builder")) return <WorkflowBuilder />
  // the list page pins its prompt bar to the bottom, so it fills the scroll area
  if (/^\/home\/workflows\/?$/.test(path))
    return (
      <div className="flex min-h-full flex-col gap-8 p-4 pb-0 lg:p-5 lg:pb-0">
        <WorkflowsPage />
      </div>
    )
  const page = path.startsWith("/home/workflows/runs") ? (
    <WorkflowRunsPage />
  ) : path.startsWith("/home/workflows") ? (
    <WorkflowsPage />
  ) : (
    <Dashboard />
  )
  return <div className="space-y-8 p-4 lg:p-5">{page}</div>
}

export function HomePage() {
  const [collapsed, toggleSidebar] = useSidebarCollapsed()
  // the builder is a focused editor: no app sidebar, its own back arrow leads out
  useInterceptLinks()
  const { pathname, href } = useLocation()
  const focused = pathname.startsWith("/home/workflows/builder")
  // a new page starts at the top
  const main = React.useRef<HTMLElement>(null)
  React.useLayoutEffect(() => {
    main.current?.scrollTo(0, 0)
  }, [pathname])
  return (
    <div className={cn("flex h-svh bg-secondary p-2", !focused && "lg:pl-0")}>
      {!focused && <Sidebar collapsed={collapsed} onToggle={toggleSidebar} />}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <TrialPill />
        <div className="flex min-h-0 min-w-0 flex-1 overflow-hidden rounded-2xl border bg-background shadow-xs">
          <div className="flex min-w-0 flex-1 flex-col">
            {!focused && <MobileBar />}
            <main ref={main} className="min-h-0 flex-1 overflow-y-auto">
              {/* keyed by URL so each page mounts fresh and reads its own ?query */}
              <Route key={href} />
            </main>
          </div>
        </div>
      </div>
    </div>
  )
}
