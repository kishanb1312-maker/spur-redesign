import * as React from "react"
import {
  ArrowRight,
  MessageCircle,
  PackageCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  SquareDashed,
  Truck,
  LayoutTemplate,
} from "lucide-react"

import { navigate } from "@/lib/router"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { InstagramIcon, WhatsAppIcon } from "@/showcase/kit"

/*
 * One dialog replaces Spur's two pop-ups (pick a channel, then pick how to start).
 * People choose how to start first; the channel follows from the trigger or template,
 * so nobody has to decide on WhatsApp vs Instagram before they know what they're building.
 */

export type Start = "ai" | "template" | "blank"

const starts: { value: Start; title: string; body: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { value: "ai", title: "Describe it", body: "Spur drafts the steps for you", icon: Sparkles },
  { value: "template", title: "Use a template", body: "Proven flows for D2C stores", icon: LayoutTemplate },
  { value: "blank", title: "Start blank", body: "Pick a trigger and build", icon: SquareDashed },
]

const quickTemplates = [
  { name: "Recover abandoned carts", note: "WhatsApp · 5 steps", icon: ShoppingCart, popular: true },
  { name: "Confirm COD orders", note: "WhatsApp · 4 steps", icon: PackageCheck, popular: true },
  { name: "Send shipping updates", note: "WhatsApp · 4 steps", icon: Truck },
  { name: "Reply to comments in DMs", note: "Instagram · 3 steps", icon: MessageCircle },
]

type Icon = React.ComponentType<{ className?: string }>

/* Start blank reads as one sentence: When <source> says <event>, wait <delay>, then message them on <channel> */
const sources: { id: string; name: string; icon: Icon; events: { id: string; phrase: string; hint: string }[] }[] = [
  {
    id: "shopify",
    name: "Shopify",
    icon: ShoppingBag,
    events: [
      { id: "cart", phrase: "a cart is abandoned", hint: "No checkout for a while after adding to cart" },
      { id: "order", phrase: "an order is placed", hint: "Any new order, prepaid or COD" },
      { id: "cod", phrase: "a COD order is placed", hint: "A cash-on-delivery order, before it ships" },
      { id: "fulfilled", phrase: "an order is shipped", hint: "The order is packed and handed to the courier" },
      { id: "delivered", phrase: "an order is delivered", hint: "The courier marks it delivered" },
    ],
  },
  {
    id: "instagram",
    name: "Instagram",
    icon: InstagramIcon,
    events: [
      { id: "comment", phrase: "someone comments on a post", hint: "Optionally only when the comment has a keyword" },
      { id: "story", phrase: "someone replies to a story", hint: "Any reply to one of your stories" },
      { id: "dm", phrase: "someone sends a DM", hint: "A new message to your account" },
    ],
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    icon: WhatsAppIcon,
    events: [
      { id: "keyword", phrase: "a message has a keyword", hint: "A customer sends a word like “order” or “refund”" },
      { id: "optin", phrase: "a contact opts in", hint: "Someone subscribes from a pop-up, link or QR code" },
    ],
  },
]

const delays = ["right away", "15 minutes", "1 hour", "1 day"]

const sendOn: { id: string; name: string; icon: Icon }[] = [
  { id: "whatsapp", name: "WhatsApp", icon: WhatsAppIcon },
  { id: "instagram", name: "Instagram DM", icon: InstagramIcon },
]

/* a compact Select that sits inline in the sentence */
function Blank({
  value,
  onChange,
  label,
  children,
}: {
  value: string
  onChange: (v: string) => void
  label: string
  children: React.ReactNode
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger
        size="sm"
        aria-label={label}
        className="mx-1 inline-flex border-primary-soft-border bg-primary-soft/40 align-middle font-medium text-primary-text hover:bg-primary-soft"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>{children}</SelectContent>
    </Select>
  )
}

export function CreateWorkflowDialog({
  open,
  onOpenChange,
  defaultStart = "template",
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  defaultStart?: Start
}) {
  const [start, setStart] = React.useState<Start>(defaultStart)
  // reopen on the option the caller asked for
  const [wasOpen, setWasOpen] = React.useState(open)
  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) setStart(defaultStart)
  }
  const [template, setTemplate] = React.useState(quickTemplates[0].name)
  const [source, setSource] = React.useState(sources[0].id)
  const [trigger, setTrigger] = React.useState(sources[0].events[0].id)
  const [delay, setDelay] = React.useState("1 hour")
  const [channel, setChannel] = React.useState("whatsapp")
  const current = sources.find((x) => x.id === source)!
  const event = current.events.find((e) => e.id === trigger) ?? current.events[0]
  const pickSource = (id: string) => {
    setSource(id)
    setTrigger(sources.find((x) => x.id === id)!.events[0].id)
    if (id !== "instagram") setChannel("whatsapp")
  }
  const [prompt, setPrompt] = React.useState("")

  const go = () => {
    navigate("/home/workflows/builder")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 p-0 sm:max-w-xl">
        <DialogHeader className="gap-0.5 border-b p-5">
          <DialogTitle>New workflow</DialogTitle>
          <DialogDescription>Choose how to start. You can change every step later.</DialogDescription>
        </DialogHeader>

        <div className="space-y-5 p-5">
          {/* how to start */}
          <div role="radiogroup" aria-label="How to start" className="grid grid-cols-3 gap-2">
            {starts.map((s) => {
              const on = start === s.value
              return (
                <button
                  key={s.value}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setStart(s.value)}
                  className={cn(
                    "flex flex-col items-start gap-2 rounded-xl border bg-card p-3 text-left transition-colors hover:bg-muted/40",
                    on && "border-primary bg-primary-soft/40 ring-1 ring-primary hover:bg-primary-soft/40",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-8 items-center justify-center rounded-lg bg-muted text-muted-foreground",
                      on && "bg-card text-primary-text shadow-xs ring-1 ring-primary-soft-border",
                    )}
                  >
                    <s.icon className="size-4" />
                  </span>
                  <span>
                    <span className="block text-sm font-medium">{s.title}</span>
                    <span className="block text-xs text-muted-foreground">{s.body}</span>
                  </span>
                </button>
              )
            })}
          </div>

          {start === "ai" && (
            <div className="space-y-2">
              <label htmlFor="wf-prompt" className="block text-sm font-medium">
                What should happen?
              </label>
              <Textarea
                id="wf-prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="When someone leaves their cart, remind them after an hour. If they still haven't bought a day later, send 10% off."
                className="min-h-24"
              />
              <p className="text-xs text-muted-foreground">
                Spur picks the trigger, channel and message templates. Nothing goes live until you turn it on.
              </p>
            </div>
          )}

          {start === "template" && (
            <div role="radiogroup" aria-label="Template" className="divide-y rounded-xl border">
              {quickTemplates.map((t) => {
                const on = template === t.name
                return (
                  <button
                    key={t.name}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setTemplate(t.name)}
                    className={cn(
                      "flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors first:rounded-t-xl last:rounded-b-xl hover:bg-muted/40",
                      on && "bg-primary-soft/40 hover:bg-primary-soft/40",
                    )}
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary-text">
                      <t.icon className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2 text-sm font-medium">
                        {t.name}
                        {t.popular && <Badge variant="info">Popular</Badge>}
                      </span>
                      <span className="block text-xs text-muted-foreground">{t.note}</span>
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "size-4 shrink-0 rounded-full border bg-background",
                        on && "border-[5px] border-primary",
                      )}
                    />
                  </button>
                )
              })}
            </div>
          )}

          {start === "blank" && (
            <div className="space-y-2">
              <p className="text-sm font-medium">When should it start?</p>
              <div className="rounded-xl border bg-muted/30 px-4 py-3.5 text-sm leading-10 text-muted-foreground">
                When
                <Blank value={source} onChange={pickSource} label="Source">
                  {sources.map((x) => (
                    <SelectItem key={x.id} value={x.id}>
                      <x.icon className="size-3.5" />
                      {x.name}
                    </SelectItem>
                  ))}
                </Blank>
                says
                <Blank value={event.id} onChange={setTrigger} label="Event">
                  {current.events.map((e) => (
                    <SelectItem key={e.id} value={e.id}>
                      {e.phrase}
                    </SelectItem>
                  ))}
                </Blank>
                <br />
                wait
                <Blank value={delay} onChange={setDelay} label="Delay">
                  {delays.map((d) => (
                    <SelectItem key={d} value={d}>
                      {d}
                    </SelectItem>
                  ))}
                </Blank>
                then message them on
                <Blank value={channel} onChange={setChannel} label="Send on">
                  {sendOn.map((c) => (
                    <SelectItem key={c.id} value={c.id} disabled={c.id === "instagram" && source !== "instagram"}>
                      <c.icon className="size-3.5" />
                      {c.name}
                    </SelectItem>
                  ))}
                </Blank>
              </div>
              <p className="text-xs text-muted-foreground">{event.hint}. You can add more steps in the builder.</p>
            </div>
          )}
        </div>

        <DialogFooter className="mx-0 mb-0 items-center p-4 sm:justify-between">
          <p className="text-xs text-muted-foreground">Saved as a draft. It runs once you turn it on.</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={go}>
              {start === "ai" ? "Draft workflow" : "Continue"}
              <ArrowRight data-icon="inline-end" />
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
