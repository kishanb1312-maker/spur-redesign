import * as React from "react"
import {
  Blocks,
  BookOpen,
  LayoutGrid,
  Layers,
  MessageSquare,
  Moon,
  MousePointerClick,
  Navigation as NavIcon,
  Palette,
  Sun,
  Table2,
  TextCursorInput,
  Bell,
  House,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"

import { Actions } from "@/showcase/actions"
import { Chat } from "@/showcase/chat"
import { DataDisplay } from "@/showcase/data"
import { Feedback } from "@/showcase/feedback"
import { Forms } from "@/showcase/forms"
import { Foundations } from "@/showcase/foundations"
import { SpurLogo } from "@/showcase/kit"
import { Navigation } from "@/showcase/navigation"
import { Overlays } from "@/showcase/overlays"
import { HomePage } from "@/home/home-page"
import { useLocation } from "@/lib/router"

const nav = [
  { id: "foundations", label: "Foundations", icon: Palette, items: [["colors", "Colours"], ["typography", "Typography"], ["radius", "Radius"], ["elevation", "Elevation"], ["spacing", "Spacing"]] },
  { id: "actions", label: "Actions", icon: MousePointerClick, items: [["button", "Button"], ["button-group", "Button group"], ["badge", "Badge"], ["toggle", "Toggle"]] },
  { id: "forms", label: "Forms", icon: TextCursorInput, items: [["input", "Input & field"], ["input-group", "Input group"], ["select", "Select & combobox"], ["choice", "Checkbox, radio, switch"], ["textarea-slider", "Textarea & slider"], ["otp-date", "OTP & date picker"]] },
  { id: "feedback", label: "Feedback", icon: Bell, items: [["alert", "Alert"], ["toast", "Toast"], ["progress", "Progress & spinner"], ["skeleton", "Skeleton"], ["empty", "Empty state"]] },
  { id: "overlays", label: "Overlays", icon: Layers, items: [["dialog", "Dialog & sheet"], ["menus", "Menus & popover"], ["tooltip", "Tooltip & hover card"], ["command", "Command"]] },
  { id: "navigation", label: "Navigation", icon: NavIcon, items: [["tabs", "Tabs"], ["breadcrumb", "Breadcrumb"], ["pagination", "Pagination"], ["navigation-menu", "Navigation menu"], ["menubar", "Menubar"]] },
  { id: "data", label: "Data display", icon: Table2, items: [["table", "Table"], ["accordion", "Accordion"], ["avatar", "Avatar & more"], ["scroll-area", "Scroll area"], ["resizable", "Resizable"], ["carousel", "Carousel"]] },
  { id: "chat", label: "Inbox & chat", icon: MessageSquare, items: [["bubble", "Conversation"], ["bubble-variants", "Bubbles"], ["attachment", "Attachment"], ["trace", "Trace"], ["conversation-list", "Conversation list"]] },
] as const

function useActiveSection() {
  const [active, setActive] = React.useState<string>("foundations")
  React.useEffect(() => {
    const els = nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[]
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (vis[0]) setActive(vis[0].target.id)
      },
      { rootMargin: "-15% 0px -70% 0px" }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])
  return active
}

type Theme = "light" | "dark"
const ThemeContext = React.createContext<{ theme: Theme; setTheme: (t: Theme) => void }>({
  theme: "light",
  setTheme: () => {},
})

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = React.useState<Theme>(
    () => (localStorage.getItem("spur-ds-theme") as Theme) || "light"
  )
  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
    localStorage.setItem("spur-ds-theme", theme)
  }, [theme])
  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>
}

function ThemeToggle() {
  const { theme, setTheme } = React.useContext(ThemeContext)
  const dark = theme === "dark"
  return (
    <Button variant="outline" size="sm" onClick={() => setTheme(dark ? "light" : "dark")}>
      {dark ? <Sun data-icon="inline-start" /> : <Moon data-icon="inline-start" />}
      {dark ? "Light" : "Dark"}
    </Button>
  )
}

function AppSidebar({ active }: { active: string }) {
  return (
    <Sidebar>
      <SidebarHeader className="border-b px-3 py-3">
        <a href="#top" className="flex items-center gap-2 px-1">
          <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <SpurLogo className="size-4.5" />
          </span>
          <span className="font-semibold tracking-tight">Spur</span>
          <Badge variant="info" className="ml-auto">DS</Badge>
        </a>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Design system</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {nav.map((n) => (
                <SidebarMenuItem key={n.id}>
                  <SidebarMenuButton asChild isActive={active === n.id}>
                    <a href={`#${n.id}`}>
                      <n.icon />
                      <span>{n.label}</span>
                    </a>
                  </SidebarMenuButton>
                  {active === n.id && (
                    <SidebarMenuSub>
                      {n.items.map(([id, label]) => (
                        <SidebarMenuSubItem key={id}>
                          <SidebarMenuSubButton asChild>
                            <a href={`#${id}`}>{label}</a>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t">
        <div className="flex items-center gap-2 px-2 py-1 text-xs text-muted-foreground">
          <Blocks className="size-3.5" /> shadcn/ui · radix-nova · Tailwind v4
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}

function Page() {
  const active = useActiveSection()
  return (
    <SidebarProvider>
      <AppSidebar active={active} />
      <SidebarInset id="top">
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b bg-background/85 px-4 backdrop-blur">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-5" />
          <div className="flex items-center gap-2 text-sm">
            <LayoutGrid className="size-4 text-muted-foreground" />
            <span className="font-medium">Spur Design System</span>
            <span className="text-muted-foreground">/ {nav.find((n) => n.id === active)?.label}</span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <a href="/home">
                <House data-icon="inline-start" />
                Home draft
              </a>
            </Button>
            <ThemeToggle />
            <Button variant="ghost" size="icon-sm" asChild aria-label="shadcn docs">
              <a href="https://ui.shadcn.com/docs/components" target="_blank" rel="noreferrer">
                <BookOpen />
              </a>
            </Button>
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl space-y-16 px-6 py-10">
          <div className="space-y-3">
            <Badge variant="info">v0.1 · Redesign kit</Badge>
            <h1 className="text-4xl font-semibold tracking-tight">Spur Design System</h1>
            <p className="max-w-2xl text-muted-foreground">
              Stock shadcn/ui components (default sizes, radius and motion) with BoardUI's colour system: pure neutral greys,
              a blue accent with gradient buttons, lime/rose/amber status colours, plus Spur's Geist type and channel colours. Every component on this page is live; click, type and open them.
            </p>
          </div>
          <Foundations />
          <Actions />
          <Forms />
          <Feedback />
          <Overlays />
          <Navigation />
          <DataDisplay />
          <Chat />
          <footer className="border-t pt-6 text-sm text-muted-foreground">
            Tokens live in <code className="font-mono">src/index.css</code>. Component tweaks live in{" "}
            <code className="font-mono">src/components/ui</code>.
          </footer>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}

function ThemedToaster() {
  const { theme } = React.useContext(ThemeContext)
  return <Toaster theme={theme} position="bottom-right" />
}

export default function App() {
  const { pathname } = useLocation()
  return (
    <ThemeProvider>
      <TooltipProvider>
        {pathname.startsWith("/home") ? <HomePage /> : <Page />}
        <ThemedToaster />
      </TooltipProvider>
    </ThemeProvider>
  )
}
