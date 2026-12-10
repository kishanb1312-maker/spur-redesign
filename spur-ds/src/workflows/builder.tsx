import * as React from "react"
import {
  Background,
  BackgroundVariant,
  BaseEdge,
  Controls,
  EdgeLabelRenderer,
  Handle,
  NodeToolbar,
  Panel,
  Position,
  ReactFlow,
  ReactFlowProvider,
  getSmoothStepPath,
  useEdgesState,
  useNodesState,
  useReactFlow,
  type Edge,
  type EdgeProps,
  type Node,
  type NodeProps,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import {
  ArrowLeft,
  Bot,
  Check,
  ChevronRight,
  CircleDashed,
  Clock,
  FlaskConical,
  Hourglass,
  Loader,
  MessageSquare,
  Plus,
  ShoppingBag,
  Split,
  Tag,
  Trash2,
  TriangleAlert,
  UserRound,
  X,
  Zap,
} from "lucide-react"
import { toast } from "sonner"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { InstagramIcon, WhatsAppIcon } from "@/showcase/kit"
import { flowName, offerPreview, reminderPreview, steps, type Step, type StepKind } from "@/workflows/data"

/*
 * Builder, reworked from the research:
 *  - Steps read in plain words ("Send cart reminder", "Wait 1 day"), not block IDs.
 *  - "Show results" overlays how many people reached each step and where messages failed (DoubleTick's per-node
 *    drop-off), so editing and debugging happen on the same canvas.
 *  - Re-entry is a visible setting on the trigger (DoubleTick users had to find it by trial and error).
 *  - A real Test panel: send the flow to your own number with waits skipped and watch each step tick off.
 *    Spur's help docs have no test screen today.
 * Canvas: React Flow (@xyflow/react, MIT).
 */

type TestState = "running" | "done" | "skipped" | "off-path"

type StepData = {
  step: Step
  showResults: boolean
  test?: TestState
}

type StepNodeType = Node<StepData, "step">

const kinds: Record<StepKind, { label: string; icon: React.ComponentType<{ className?: string }>; tile: string }> = {
  trigger: { label: "Trigger", icon: Zap, tile: "bg-warning-soft text-warning-text" },
  send: { label: "Send message", icon: MessageSquare, tile: "bg-success-soft text-success-text" },
  wait: { label: "Wait", icon: Hourglass, tile: "bg-muted text-muted-foreground" },
  branch: { label: "Condition", icon: Split, tile: "bg-primary-soft text-primary-text" },
  action: { label: "Action", icon: Tag, tile: "bg-secondary text-foreground/70 ring-1 ring-border" },
}

/* ------------------------------------------------------------------ */
/* Nodes                                                               */
/* ------------------------------------------------------------------ */

const handle = "size-2! min-h-0! min-w-0! border-0! bg-muted-foreground/40!"

function TestMark({ state }: { state?: TestState }) {
  if (!state) return null
  if (state === "running")
    return (
      <span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-card shadow-xs ring-1 ring-border">
        <Loader className="size-3 animate-spin text-primary" />
      </span>
    )
  if (state === "off-path") return null
  return (
    <span
      className={cn(
        "absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full text-white shadow-xs",
        state === "done" ? "bg-success" : "bg-muted-foreground",
      )}
    >
      {state === "done" ? <Check className="size-3" /> : <ChevronRight className="size-3" />}
    </span>
  )
}

function StepNode({ data, selected }: NodeProps<StepNodeType>) {
  const { step, showResults, test } = data
  const k = kinds[step.kind]
  const failed = step.failed ?? 0
  return (
    <div
      className={cn(
        "relative w-64 rounded-xl border bg-card shadow-xs transition-[box-shadow,opacity]",
        selected && "border-primary ring-2 ring-primary/30",
        test === "off-path" && "opacity-40",
      )}
    >
      {step.kind !== "trigger" && <Handle type="target" position={Position.Top} className={handle} />}
      <TestMark state={test} />
      <div className="flex items-start gap-3 p-3">
        <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg", k.tile)}>
          <k.icon className="size-4" />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">{k.label}</p>
          <p className="truncate text-sm font-semibold">{step.title}</p>
          <p className="truncate text-xs text-muted-foreground">{step.detail}</p>
        </div>
      </div>
      {showResults && (
        <div className="flex items-center justify-between border-t px-3 py-2 text-xs">
          <span className="flex items-center gap-1 text-muted-foreground">
            <UserRound className="size-3" />
            <span className="font-medium text-foreground tabular-nums">{step.reached}</span> reached
          </span>
          {failed > 0 && (
            <span className="flex items-center gap-1 font-medium text-destructive-text">
              <TriangleAlert className="size-3" />
              {failed} failed
            </span>
          )}
        </div>
      )}
      {step.kind === "branch" ? (
        <>
          <Handle id="yes" type="source" position={Position.Bottom} style={{ left: "25%" }} className={handle} />
          <Handle id="no" type="source" position={Position.Bottom} style={{ left: "75%" }} className={handle} />
        </>
      ) : (
        step.id !== "recovered" &&
        step.id !== "offer" && <Handle type="source" position={Position.Bottom} className={handle} />
      )}
    </div>
  )
}

const nodeTypes = { step: StepNode }

/* ------------------------------------------------------------------ */
/* Edges: a "+" in the middle of every line opens the add-step menu     */
/* ------------------------------------------------------------------ */

type AddEdgeData = { label?: "Yes" | "No"; onAdd?: (edgeId: string, kind: StepKind, title: string) => void }
type AddEdgeType = Edge<AddEdgeData, "add">

const menu: { group: string; items: { kind: StepKind; title: string; icon: React.ComponentType<{ className?: string }> }[] }[] =
  [
    {
      group: "Messages",
      items: [
        { kind: "send", title: "Send WhatsApp message", icon: WhatsAppIcon },
        { kind: "send", title: "Send Instagram DM", icon: InstagramIcon },
      ],
    },
    {
      group: "Timing",
      items: [
        { kind: "wait", title: "Wait", icon: Hourglass },
        { kind: "wait", title: "Wait until a time of day", icon: Clock },
      ],
    },
    {
      group: "Logic",
      items: [
        { kind: "branch", title: "Condition (yes / no)", icon: Split },
        { kind: "branch", title: "Split test (A / B)", icon: CircleDashed },
      ],
    },
    {
      group: "Actions",
      items: [
        { kind: "action", title: "Add a tag", icon: Tag },
        { kind: "action", title: "Update Shopify order", icon: ShoppingBag },
        { kind: "action", title: "Hand off to AI agent", icon: Bot },
        { kind: "action", title: "Assign to a teammate", icon: UserRound },
      ],
    },
  ]

function AddStepMenu({ onPick }: { onPick: (kind: StepKind, title: string) => void }) {
  return (
    <Command className="w-64">
      <CommandInput placeholder="Add a step…" />
      <CommandList className="max-h-72">
        <CommandEmpty>No steps match.</CommandEmpty>
        {menu.map((g) => (
          <CommandGroup key={g.group} heading={g.group}>
            {g.items.map((i) => (
              <CommandItem key={i.title} onSelect={() => onPick(i.kind, i.title)}>
                <i.icon className="size-4 text-muted-foreground" />
                {i.title}
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </Command>
  )
}

function AddEdge({ id, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, data, markerEnd }: EdgeProps<AddEdgeType>) {
  const [path, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    borderRadius: 12,
  })
  const [open, setOpen] = React.useState(false)
  const menu = React.useRef<HTMLDivElement>(null)
  const plus = React.useRef<HTMLButtonElement>(null)
  // the canvas stops pointer events for panning, so the popover never hears an outside click: listen in capture phase
  React.useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      const t = e.target instanceof Element ? e.target : null
      // the + itself toggles through Radix, so leave it alone
      if (t && (menu.current?.contains(t) || plus.current?.contains(t))) return
      setOpen(false)
    }
    window.addEventListener("pointerdown", onDown, true)
    return () => window.removeEventListener("pointerdown", onDown, true)
  }, [open])
  return (
    <>
      {/* no invisible hit area: when a step is selected its lines are lifted above the +, and that area ate the click */}
      <BaseEdge
        id={id}
        path={path}
        markerEnd={markerEnd}
        interactionWidth={0}
        style={{ stroke: "var(--border)", strokeWidth: 1.5 }}
      />
      <EdgeLabelRenderer>
        <div
          className="nodrag nopan pointer-events-auto absolute z-[1001] flex flex-col items-center gap-1"
          style={{ transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)` }}
        >
          {data?.label && (
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-[11px] font-medium ring-1",
                data.label === "Yes"
                  ? "bg-success-soft text-success-text ring-success/20"
                  : "bg-muted text-muted-foreground ring-border",
              )}
            >
              {data.label}
            </span>
          )}
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <button
                ref={plus}
                type="button"
                aria-label="Add a step here"
                className="flex size-7 items-center justify-center rounded-full border bg-card text-muted-foreground shadow-xs transition-colors hover:border-primary hover:text-primary"
              >
                <Plus className="size-3.5" />
              </button>
            </PopoverTrigger>
            <PopoverContent ref={menu} className="w-auto p-0" align="center">
              <AddStepMenu
                onPick={(kind, title) => {
                  setOpen(false)
                  data?.onAdd?.(id, kind, title)
                }}
              />
            </PopoverContent>
          </Popover>
        </div>
      </EdgeLabelRenderer>
    </>
  )
}

const edgeTypes = { add: AddEdge }

/* ------------------------------------------------------------------ */
/* Initial graph                                                       */
/* ------------------------------------------------------------------ */

// one row per step; the gap between rows leaves room for the + (and Yes/No) on each line
const ROW = 220

const positions: Record<string, { x: number; y: number }> = {
  trigger: { x: 0, y: 0 },
  reminder: { x: 0, y: ROW },
  wait: { x: 0, y: ROW * 2 },
  branch: { x: 0, y: ROW * 3 },
  recovered: { x: -190, y: ROW * 4 + 40 },
  offer: { x: 190, y: ROW * 4 + 40 },
}

const initialEdges: AddEdgeType[] = [
  { id: "e1", source: "trigger", target: "reminder", type: "add" },
  { id: "e2", source: "reminder", target: "wait", type: "add" },
  { id: "e3", source: "wait", target: "branch", type: "add" },
  { id: "e4", source: "branch", sourceHandle: "yes", target: "recovered", type: "add", data: { label: "Yes" } },
  { id: "e5", source: "branch", sourceHandle: "no", target: "offer", type: "add", data: { label: "No" } },
]

/* ------------------------------------------------------------------ */
/* Side panel: edit the selected step                                  */
/* ------------------------------------------------------------------ */

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium">{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}

function WhatsAppPreview({ p }: { p: { header: string; body: string; button: string } }) {
  const parts = p.body.split(/(\{\{[^}]+\}\})/)
  return (
    <div className="rounded-xl bg-[#efeae2] p-3 dark:bg-muted">
      <div className="max-w-[260px] rounded-lg rounded-tl-none bg-white text-[13px] shadow-xs dark:bg-card">
        <div className="space-y-1 p-2.5">
          <p className="font-semibold">{p.header}</p>
          <p className="leading-snug">
            {parts.map((part, i) =>
              part.startsWith("{{") ? (
                <span key={i} className="rounded bg-primary-soft px-1 text-primary-text">
                  {part.slice(2, -2)}
                </span>
              ) : (
                part
              ),
            )}
          </p>
          <p className="text-right text-[10px] text-muted-foreground">10:42 AM</p>
        </div>
        <div className="border-t py-2 text-center text-[13px] font-medium text-[#0a7cff]">{p.button}</div>
      </div>
    </div>
  )
}

const templateOptions = [
  { value: "cart_reminder_1", label: "cart_reminder_1", status: "paused" },
  { value: "cart_reminder_2", label: "cart_reminder_2", status: "approved" },
  { value: "cart_offer_10", label: "cart_offer_10", status: "approved" },
]

function SendPanel({ step }: { step: Step }) {
  const [tpl, setTpl] = React.useState(
    step.id === "offer" ? "cart_offer_10" : step.id === "reminder" ? "cart_reminder_1" : "cart_reminder_2",
  )
  const paused = templateOptions.find((t) => t.value === tpl)?.status === "paused"
  return (
    <>
      <Field label="Channel">
        <div className="flex h-9 items-center gap-2 rounded-md border bg-muted/40 px-3 text-sm">
          <WhatsAppIcon className="size-4 text-whatsapp" />
          WhatsApp · +91 98200 14138
        </div>
      </Field>
      <Field label="Message template">
        <Select value={tpl} onValueChange={setTpl}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {templateOptions.map((t) => (
              <SelectItem key={t.value} value={t.value}>
                {t.label}
                <span className={cn("text-xs", t.status === "paused" ? "text-destructive-text" : "text-success-text")}>
                  {t.status === "paused" ? "Paused by Meta" : "Approved"}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      {paused && (
        <div className="flex gap-2 rounded-lg border border-destructive/20 bg-destructive-soft/60 p-3 text-xs">
          <TriangleAlert className="mt-0.5 size-3.5 shrink-0 text-destructive-text" />
          <p>
            <span className="font-medium">Meta paused this template for low quality.</span> 13 shoppers are waiting at
            this step. Pick another template and they'll get it right away.
          </p>
        </div>
      )}
      <Field label="Preview">
        <WhatsAppPreview p={tpl === "cart_offer_10" ? offerPreview : reminderPreview} />
      </Field>
      <Field label="Fill in the blanks" hint="Taken from the cart that started this workflow.">
        <div className="divide-y rounded-lg border text-sm">
          {[
            ["first name", "Contact's first name"],
            ["product name", "First item in the cart"],
          ].map(([v, src]) => (
            <div key={v} className="flex items-center justify-between gap-2 px-3 py-2">
              <span className="rounded bg-primary-soft px-1.5 text-xs text-primary-text">{v}</span>
              <span className="text-xs text-muted-foreground">{src}</span>
            </div>
          ))}
        </div>
      </Field>
    </>
  )
}

function TriggerPanel() {
  return (
    <>
      <Field label="Starts when">
        <Select defaultValue="cart">
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="cart">A cart is abandoned</SelectItem>
            <SelectItem value="checkout">A checkout is abandoned</SelectItem>
            <SelectItem value="order">An order is placed</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field label="After" hint="How long a cart sits untouched before this starts.">
        <div className="flex gap-2">
          <Input defaultValue="1" className="w-20" inputMode="numeric" />
          <Select defaultValue="hours">
            <SelectTrigger className="flex-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="minutes">minutes</SelectItem>
              <SelectItem value="hours">hours</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Field>
      <Field label="Only for carts over">
        <div className="relative">
          <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground">
            ₹
          </span>
          <Input defaultValue="500" className="pl-7" inputMode="numeric" />
        </div>
      </Field>
      <Field label="If someone is already in this workflow">
        <RadioGroup defaultValue="skip" className="gap-2">
          {[
            ["skip", "Don't start it again", "Stops duplicate reminders for the same shopper."],
            ["restart", "Start again from the beginning", "Use when every new cart should get the full sequence."],
          ].map(([v, t, d]) => (
            <label key={v} className="flex gap-2.5 rounded-lg border p-3 has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary-soft/30">
              <RadioGroupItem value={v} className="mt-0.5" />
              <span>
                <span className="block text-sm font-medium">{t}</span>
                <span className="block text-xs text-muted-foreground">{d}</span>
              </span>
            </label>
          ))}
        </RadioGroup>
      </Field>
      <label className="flex items-center justify-between gap-3 rounded-lg border p-3 text-sm">
        <span>
          <span className="block font-medium">Skip contacts who opted out</span>
          <span className="block text-xs text-muted-foreground">Keeps your WhatsApp quality rating healthy.</span>
        </span>
        <Switch defaultChecked />
      </label>
    </>
  )
}

function WaitPanel() {
  return (
    <>
      <Field label="Wait for">
        <div className="flex gap-2">
          <Input defaultValue="1" className="w-20" inputMode="numeric" />
          <Select defaultValue="days">
            <SelectTrigger className="flex-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="hours">hours</SelectItem>
              <SelectItem value="days">days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Field>
      <label className="flex items-center justify-between gap-3 rounded-lg border p-3 text-sm">
        <span>
          <span className="block font-medium">Only send between 9 AM and 9 PM</span>
          <span className="block text-xs text-muted-foreground">Messages due at night go out at 9 AM instead.</span>
        </span>
        <Switch defaultChecked />
      </label>
    </>
  )
}

function BranchPanel() {
  return (
    <>
      <Field label="Check if they">
        <Select defaultValue="ordered">
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ordered">Placed an order</SelectItem>
            <SelectItem value="clicked">Tapped the message button</SelectItem>
            <SelectItem value="replied">Replied to the message</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field label="Since">
        <Select defaultValue="reminder">
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="reminder">The cart reminder was sent</SelectItem>
            <SelectItem value="start">The workflow started</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <div className="space-y-2 rounded-lg border p-3 text-sm">
        <p className="flex items-center gap-2">
          <Badge variant="success">Yes</Badge> Tag as recovered
        </p>
        <p className="flex items-center gap-2">
          <Badge variant="secondary">No</Badge> Send 10% offer
        </p>
      </div>
    </>
  )
}

function ActionPanel() {
  return (
    <Field label="Add tag" hint="Use it to filter recovered shoppers in Contacts.">
      <div className="flex h-9 items-center gap-1.5 rounded-md border px-2">
        <Badge variant="secondary">
          cart-recovered
          <X className="size-3" />
        </Badge>
      </div>
    </Field>
  )
}

const CARD_W = 340

/* editors float on the canvas: beside the selected step, or top-right for the test run */
const floatingCard =
  "nowheel nodrag nopan flex h-(--card-h) w-(--card-w) cursor-default flex-col overflow-hidden rounded-xl border bg-card text-left shadow-xl"

function StepPanel({ step, onClose, onDelete }: { step: Step; onClose: () => void; onDelete: () => void }) {
  const k = kinds[step.kind]
  return (
    <div className={floatingCard}>
      <div className="flex items-center gap-3 border-b p-4">
        <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg", k.tile)}>
          <k.icon className="size-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">{k.label}</p>
          <p className="truncate text-sm font-semibold">{step.title}</p>
        </div>
        <Button variant="ghost" size="icon-sm" aria-label="Close" onClick={onClose}>
          <X />
        </Button>
      </div>
      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-4">
        {step.kind === "trigger" && <TriggerPanel />}
        {step.kind === "send" && <SendPanel key={step.id} step={step} />}
        {step.kind === "wait" && <WaitPanel />}
        {step.kind === "branch" && <BranchPanel />}
        {step.kind === "action" && <ActionPanel />}
      </div>
      <div className="flex items-center gap-2 border-t p-3">
        {step.kind !== "trigger" && (
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Delete step"
            title="Delete step"
            className="text-destructive-text hover:bg-destructive-soft hover:text-destructive-text"
            onClick={onDelete}
          >
            <Trash2 />
          </Button>
        )}
        <Button
          size="sm"
          className="ml-auto"
          onClick={() => {
            toast("Step saved", { description: step.title })
            onClose()
          }}
        >
          Save
        </Button>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Test panel                                                          */
/* ------------------------------------------------------------------ */

const testPath: { id: string; state: TestState; note: string }[] = [
  { id: "trigger", state: "done", note: "Matched the sample cart · ₹1,899" },
  { id: "reminder", state: "done", note: "Sent · Delivered" },
  { id: "wait", state: "skipped", note: "Skipped for the test" },
  { id: "branch", state: "done", note: "No order found, so it took the No path" },
  { id: "offer", state: "done", note: "Sent cart_offer_10 · Delivered" },
]

function TestPanel({
  onClose,
  onProgress,
}: {
  onClose: () => void
  onProgress: (states: Record<string, TestState>) => void
}) {
  const [phase, setPhase] = React.useState<"idle" | "running" | "done">("idle")
  const [shown, setShown] = React.useState(0)

  const run = () => {
    setPhase("running")
    setShown(0)
    testPath.forEach((_, i) => {
      window.setTimeout(() => {
        setShown(i + 1)
        const states: Record<string, TestState> = { recovered: "off-path" }
        testPath.forEach((p, j) => {
          if (j < i) states[p.id] = p.state
          if (j === i) states[p.id] = "running"
        })
        if (i === testPath.length - 1) {
          window.setTimeout(() => {
            onProgress(Object.fromEntries([...testPath.map((p) => [p.id, p.state]), ["recovered", "off-path"]]))
            setPhase("done")
          }, 700)
        }
        onProgress(states)
      }, i * 800)
    })
  }

  return (
    <div className={floatingCard}>
      <div className="flex items-center gap-3 border-b p-4">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary-text">
          <FlaskConical className="size-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">Test this workflow</p>
          <p className="text-xs text-muted-foreground">Runs for real, but only on your number</p>
        </div>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Close test"
          onClick={() => {
            onProgress({})
            onClose()
          }}
        >
          <X />
        </Button>
      </div>
      <div className="flex-1 space-y-5 overflow-y-auto p-4">
        <Field label="Send to">
          <Input defaultValue="+91 98200 14138" />
        </Field>
        <Field label="Pretend this cart was abandoned">
          <Select defaultValue="sample">
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sample">Sample cart · Linen shirt · ₹1,899</SelectItem>
              <SelectItem value="recent">Latest real cart · ₹2,340</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <label className="flex items-center justify-between gap-3 rounded-lg border p-3 text-sm">
          <span>
            <span className="block font-medium">Skip waits</span>
            <span className="block text-xs text-muted-foreground">See every step now instead of in a day.</span>
          </span>
          <Switch defaultChecked />
        </label>
        <Button className="w-full" size="sm" onClick={run} disabled={phase === "running"}>
          {phase === "idle" ? "Send test" : phase === "running" ? "Testing…" : "Test again"}
        </Button>

        {phase !== "idle" && (
          <ol className="space-y-3">
            {testPath.slice(0, shown).map((p, i) => {
              const step = steps.find((s) => s.id === p.id)!
              const live = phase === "running" && i === shown - 1
              return (
                <li key={p.id} className="flex gap-3">
                  <span
                    className={cn(
                      "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full",
                      live ? "bg-primary-soft" : p.state === "done" ? "bg-success text-white" : "bg-muted text-muted-foreground",
                    )}
                  >
                    {live ? (
                      <Loader className="size-3 animate-spin text-primary" />
                    ) : p.state === "done" ? (
                      <Check className="size-3" />
                    ) : (
                      <ChevronRight className="size-3" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{step.title}</p>
                    <p className="text-xs text-muted-foreground">{live ? "Running…" : p.note}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        )}
        {phase === "done" && (
          <div className="rounded-lg border border-success/20 bg-success-soft/60 p-3 text-xs">
            <p className="font-medium text-success-text">Test passed. Check WhatsApp on +91 98200 14138.</p>
            <p className="mt-0.5 text-muted-foreground">Test runs don't count in results.</p>
          </div>
        )}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Builder                                                             */
/* ------------------------------------------------------------------ */

function Canvas() {
  const initialStep = new URLSearchParams(window.location.search).get("step")
  const [showResults, setShowResults] = React.useState(true)
  const [testing, setTesting] = React.useState(false)
  const [testStates, setTestStates] = React.useState<Record<string, TestState>>({})
  const [stepList, setStepList] = React.useState<Step[]>(steps)
  const [selected, setSelected] = React.useState<string | null>(initialStep)

  const [nodes, setNodes, onNodesChange] = useNodesState<StepNodeType>(
    steps.map((s) => ({
      id: s.id,
      type: "step",
      position: positions[s.id],
      selected: s.id === initialStep,
      data: { step: s, showResults: true },
    })),
  )

  const [edges, setEdges, onEdgesChange] = useEdgesState<AddEdgeType>(initialEdges)

  // every card gets one fixed height that fits the canvas, whatever the screen size
  const canvas = React.useRef<HTMLDivElement>(null)
  const [canvasH, setCanvasH] = React.useState(700)
  React.useEffect(() => {
    const el = canvas.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setCanvasH(e.contentRect.height))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const EDGE = 16
  const cardH = Math.max(280, Math.min(600, canvasH - EDGE * 2))

  // bring the step and its card into view: step's top EDGE below the canvas top, card beside it, so the card fits
  const flow = useReactFlow()
  const focus = React.useCallback(
    (n: { position: { x: number; y: number }; measured?: { width?: number } }) => {
      const w = n.measured?.width ?? 260
      const toward = n.position.x < 0 ? -1 : 1
      const zoom = flow.getZoom()
      const h = canvas.current?.clientHeight ?? 700
      flow.setCenter(n.position.x + w / 2 + (toward * 180) / zoom, n.position.y + (h / 2 - EDGE) / zoom, {
        zoom,
        duration: 300,
      })
    },
    [flow],
  )

  // insert a step on a line: push everything below it down one row, then rewire the line through the new step
  const graph = React.useRef({ nodes, edges })
  React.useLayoutEffect(() => {
    graph.current = { nodes, edges }
  }, [nodes, edges])
  const addStep = React.useCallback((edgeId: string, kind: StepKind, title: string) => {
    const { nodes: ns, edges: es } = graph.current
    const edge = es.find((e) => e.id === edgeId)
    const target = edge && ns.find((n) => n.id === edge.target)
    if (!edge || !target) return
    const id = `step_${Date.now()}`
    const step: Step = { id, kind, title, detail: "Set this step up", reached: 0 }
    const y = target.position.y
    setStepList((l) => [...l, step])
    setNodes([
      ...ns.map((n) => ({
        ...n,
        selected: false,
        position: n.position.y >= y ? { ...n.position, y: n.position.y + ROW } : n.position,
      })),
      { id, type: "step" as const, position: { x: target.position.x, y }, selected: true, data: { step, showResults: true } },
    ])
    setEdges([
      ...es.filter((e) => e.id !== edgeId),
      { ...edge, id: `${edge.id}a`, target: id },
      kind === "branch"
        ? { id: `${edge.id}b`, source: id, sourceHandle: "yes", target: edge.target, type: "add", data: { label: "Yes" } }
        : { id: `${edge.id}b`, source: id, target: edge.target, type: "add" },
    ])
    setSelected(id)
    focus({ position: { x: target.position.x, y } })
  }, [setNodes, setEdges, focus])

  // keep node data in step with toggles and the test run
  const step = stepList.find((s) => s.id === selected)
  const viewNodes = nodes.map((n) => ({
    ...n,
    data: { ...n.data, showResults: showResults && !testing, test: testStates[n.id] },
  }))
  const viewEdges = edges.map((e) => ({ ...e, data: { ...e.data, onAdd: addStep } }))
  const selectedNode = nodes.find((n) => n.id === selected)
  // cards open to the right, except for steps on the left branch, so they don't cover the step next to them
  const side = selectedNode && selectedNode.position.x < 0 ? Position.Left : Position.Right


  const deleteStep = (id: string) => {
    const inbound = edges.find((e) => e.target === id)
    const outbound = edges.find((e) => e.source === id)
    setNodes((ns) => ns.filter((n) => n.id !== id))
    setEdges((es) => {
      const rest = es.filter((e) => e.source !== id && e.target !== id)
      return inbound && outbound ? [...rest, { ...inbound, id: `${inbound.id}j`, target: outbound.target }] : rest
    })
    setSelected(null)
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* header */}
      <header className="flex h-14 shrink-0 items-center gap-3 border-b px-4">
        <Button variant="ghost" size="icon-sm" aria-label="Back to workflows" asChild>
          <a href="/home/workflows">
            <ArrowLeft />
          </a>
        </Button>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="truncate text-sm font-semibold">{flowName}</h1>
            <Badge variant="secondary" className="text-muted-foreground">
              Draft
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">Saved just now</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <label className="mr-2 hidden items-center gap-2 text-sm text-muted-foreground md:flex">
            <Switch size="sm" checked={showResults} onCheckedChange={setShowResults} />
            Show results
          </label>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSelected(null)
              setTesting(true)
            }}
          >
            <FlaskConical data-icon="inline-start" />
            Test
          </Button>
          <Button
            size="sm"
            onClick={() =>
              toast("Ready to go live", { description: "It switches on as soon as your 14-day trial starts." })
            }
          >
            Turn on
          </Button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <div
          ref={canvas}
          className="relative min-w-0 flex-1 bg-muted/30"
          style={{ "--card-h": `${cardH}px`, "--card-w": `${CARD_W}px` } as React.CSSProperties}
        >
          <ReactFlow
            nodes={viewNodes}
            edges={viewEdges}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onNodeClick={(_, n) => {
              setTesting(false)
              setTestStates({})
              setSelected(n.id)
              focus(n)
            }}
            onPaneClick={() => setSelected(null)}
            fitView
            fitViewOptions={{ padding: 0.25, maxZoom: 1 }}
            onInit={(inst) => {
              const n = initialStep && inst.getNode(initialStep)
              if (n) window.setTimeout(() => focus(n), 50)
            }}
            minZoom={0.4}
            maxZoom={1.5}
            nodesConnectable={false}
            deleteKeyCode={null}
            proOptions={{ hideAttribution: true }}
          >
            <Background variant={BackgroundVariant.Dots} gap={18} size={1.2} color="var(--border)" />
            <Controls
              showInteractive={false}
              position="bottom-left"
              className="overflow-hidden rounded-lg border bg-card shadow-xs [&_button]:border-b-border [&_button]:bg-card [&_button:hover]:bg-muted [&_svg]:fill-foreground/70"
            />
            {step && !testing && (
              <NodeToolbar nodeId={step.id} isVisible position={side} align="start" offset={16} style={{ zIndex: 1100 }}>
                <StepPanel
                  key={step.id}
                  step={step}
                  onClose={() => setSelected(null)}
                  onDelete={() => deleteStep(step.id)}
                />
              </NodeToolbar>
            )}
            {testing && (
              <Panel position="top-right">
                <TestPanel onClose={() => setTesting(false)} onProgress={setTestStates} />
              </Panel>
            )}
          </ReactFlow>
        </div>
      </div>
    </div>
  )
}

export function WorkflowBuilder() {
  return (
    <ReactFlowProvider>
      <Canvas />
    </ReactFlowProvider>
  )
}
