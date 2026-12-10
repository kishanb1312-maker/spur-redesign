import { Demo, Label2, Section } from "./kit"

const colorGroups: { name: string; tokens: string[] }[] = [
  {
    name: "Surface",
    tokens: ["background", "card", "popover", "muted", "accent", "secondary", "sidebar"],
  },
  {
    name: "Text",
    tokens: ["foreground", "muted-foreground", "primary-text", "secondary-foreground"],
  },
  {
    name: "Brand",
    tokens: ["primary", "primary-hover", "primary-soft", "primary-soft-border", "ring"],
  },
  {
    name: "Status",
    tokens: [
      "success",
      "success-soft",
      "success-text",
      "warning",
      "warning-soft",
      "warning-text",
      "destructive",
      "destructive-soft",
      "destructive-text",
    ],
  },
  {
    name: "Lines",
    tokens: ["border", "input"],
  },
  {
    name: "Channels",
    tokens: ["brand-whatsapp", "brand-instagram", "brand-facebook", "brand-livechat"],
  },
  {
    name: "Inbox bubbles",
    tokens: ["bubble-outbound", "bubble-outbound-wa", "bubble-outbound-ig"],
  },
  {
    name: "Chart",
    tokens: ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"],
  },
]

function Swatch({ token }: { token: string }) {
  return (
    <div className="w-36 space-y-1.5">
      <div
        className="h-14 rounded-lg border shadow-xs"
        style={{ background: `var(--${token})` }}
      />
      <div className="font-mono text-xs font-medium">--{token}</div>
    </div>
  )
}

const typeScale = [
  { name: "Display", cls: "text-4xl font-semibold tracking-tight", sample: "Sign in to Spur" },
  { name: "H1", cls: "text-2xl font-semibold tracking-tight", sample: "Conversations" },
  { name: "H2", cls: "text-xl font-semibold tracking-tight", sample: "Connect WhatsApp" },
  { name: "H3", cls: "text-base font-semibold", sample: "Business profile" },
  { name: "Body", cls: "text-sm", sample: "Your AI agent replies within seconds, 24/7." },
  { name: "Small", cls: "text-xs text-muted-foreground", sample: "Last synced 2 minutes ago" },
  { name: "Label", cls: "text-sm font-medium", sample: "Phone number" },
  { name: "Mono", cls: "font-mono text-sm", sample: "+91 98765 43210" },
]

export function Foundations() {
  return (
    <Section
      id="foundations"
      title="Foundations"
      description="Colours follow BoardUI (boardui.com) and type is Spur's Geist; radius, sizes, shadows and motion are shadcn defaults. Change a value in src/index.css and every component below follows. Use the theme switch at the top to check dark mode."
    >
      <Demo id="colors" title="Colour tokens" description="Live values from CSS variables" bare>
        <div className="space-y-6">
          {colorGroups.map((g) => (
            <div key={g.name} className="space-y-3">
              <Label2>{g.name}</Label2>
              <div className="flex flex-wrap gap-4">
                {g.tokens.map((t) => (
                  <Swatch key={t} token={t} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Demo>

      <Demo id="typography" title="Typography" description="Geist Variable · tight tracking on headings" bare>
        <div className="divide-y">
          {typeScale.map((t) => (
            <div key={t.name} className="grid grid-cols-[120px_1fr_auto] items-baseline gap-4 py-3">
              <span className="text-xs text-muted-foreground">{t.name}</span>
              <span className={t.cls}>{t.sample}</span>
              <code className="hidden font-mono text-[11px] text-muted-foreground md:block">{t.cls}</code>
            </div>
          ))}
        </div>
      </Demo>

      <div className="grid gap-5 md:grid-cols-2">
        <Demo id="radius" title="Radius" description="--radius: 0.625rem (shadcn default)">
          {[
            ["sm", "rounded-sm"],
            ["md", "rounded-md"],
            ["lg · controls", "rounded-lg"],
            ["xl · cards", "rounded-xl"],
            ["full · pills", "rounded-full"],
          ].map(([n, c]) => (
            <div key={n} className="space-y-1.5 text-center">
              <div className={`size-16 border-2 border-primary/60 bg-primary-soft ${c}`} />
              <div className="text-xs text-muted-foreground">{n}</div>
            </div>
          ))}
        </Demo>
        <Demo id="elevation" title="Elevation" description="Tailwind shadow scale">
          {[
            ["none", "shadow-none"],
            ["xs", "shadow-xs"],
            ["sm", "shadow-sm"],
            ["md", "shadow-md"],
            ["lg", "shadow-lg"],
          ].map(([n, c]) => (
            <div key={n} className="space-y-1.5 text-center">
              <div className={`size-16 rounded-lg border bg-card ${c}`} />
              <div className="text-xs text-muted-foreground">{n}</div>
            </div>
          ))}
        </Demo>
      </div>

      <Demo id="spacing" title="Spacing" description="4px base grid" className="items-end">
        {[1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12].map((n) => (
          <div key={n} className="space-y-1.5 text-center">
            <div className="mx-auto bg-primary/70" style={{ width: `${n * 4}px`, height: `${n * 4}px` }} />
            <div className="font-mono text-[11px] text-muted-foreground">{n * 4}px</div>
          </div>
        ))}
      </Demo>
    </Section>
  )
}
