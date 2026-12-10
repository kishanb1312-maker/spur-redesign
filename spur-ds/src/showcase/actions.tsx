import * as React from "react"
import {
  ArrowRight,
  Bold,
  ChevronDown,
  Copy,
  Italic,
  Plus,
  Send,
  Settings2,
  Trash2,
  Underline,
  Zap,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Spinner } from "@/components/ui/spinner"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import { Demo, InstagramIcon, Label2, MessengerIcon, Section, WhatsAppIcon } from "./kit"

export function Actions() {
  const [loading, setLoading] = React.useState(false)

  return (
    <Section
      id="actions"
      title="Actions"
      description="Stock shadcn sizes, radius and motion. Colours follow BoardUI: gradient primary and danger buttons, a soft (ghost) blue variant, plus success."
    >
      <Demo id="button" title="Button · variants">
        <Button>
          Send sign-in code <ArrowRight data-icon="inline-end" />
        </Button>
        <Button variant="soft">
          <Zap data-icon="inline-start" /> Try AI agent
        </Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="success">Connected</Button>
        <Button variant="destructive">
          <Trash2 data-icon="inline-start" /> Delete
        </Button>
        <Button variant="link">Create an account</Button>
      </Demo>

      <Demo id="button-sizes" title="Button · sizes & states">
        <Label2>Sizes</Label2>
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button>Default</Button>
        <Button size="lg">Large</Button>
        <Button size="icon-xs" variant="outline" aria-label="Add">
          <Plus />
        </Button>
        <Button size="icon-sm" variant="outline" aria-label="Add">
          <Plus />
        </Button>
        <Button size="icon" variant="outline" aria-label="Add">
          <Plus />
        </Button>
        <Button size="icon-lg" variant="outline" aria-label="Add">
          <Plus />
        </Button>
        <Label2>States</Label2>
        <Button
          disabled={loading}
          onClick={() => {
            setLoading(true)
            setTimeout(() => setLoading(false), 1500)
          }}
        >
          {loading ? <Spinner data-icon="inline-start" /> : <Send data-icon="inline-start" />}
          {loading ? "Sending…" : "Click to load"}
        </Button>
        <Button disabled>Disabled</Button>
        <Button variant="outline" disabled>
          Disabled outline
        </Button>
      </Demo>

      <Demo id="button-group" title="Button group">
        <ButtonGroup>
          <Button variant="outline">Today</Button>
          <Button variant="outline">7 days</Button>
          <Button variant="outline">30 days</Button>
        </ButtonGroup>
        <ButtonGroup>
          <Button>Publish flow</Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="icon" aria-label="More publish options">
                <ChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Schedule publish</DropdownMenuItem>
              <DropdownMenuItem>Save as draft</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </ButtonGroup>
        <ButtonGroup>
          <Button variant="outline" size="icon" aria-label="Copy">
            <Copy />
          </Button>
          <Button variant="outline" size="icon" aria-label="Settings">
            <Settings2 />
          </Button>
        </ButtonGroup>
      </Demo>

      <Demo id="badge" title="Badge">
        <Label2>Base</Label2>
        <Badge>New</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="destructive">Destructive</Badge>
        <Label2>Status (Spur)</Label2>
        <Badge variant="info">In review</Badge>
        <Badge variant="success">Connected</Badge>
        <Badge variant="warning">Action needed</Badge>
        <Badge variant="danger">Failed</Badge>
        <Badge variant="neutral">Draft</Badge>
        <Label2>Channels (Spur)</Label2>
        <Badge variant="whatsapp">
          <WhatsAppIcon data-icon="inline-start" /> WhatsApp
        </Badge>
        <Badge variant="instagram">
          <InstagramIcon data-icon="inline-start" /> Instagram
        </Badge>
        <Badge variant="facebook">
          <MessengerIcon data-icon="inline-start" /> Messenger
        </Badge>
        <Badge variant="livechat">Live chat</Badge>
      </Demo>

      <Demo id="toggle" title="Toggle & toggle group">
        <Toggle aria-label="Bold">
          <Bold />
        </Toggle>
        <Toggle variant="outline" aria-label="Italic">
          <Italic />
        </Toggle>
        <ToggleGroup type="multiple" variant="outline">
          <ToggleGroupItem value="b" aria-label="Bold">
            <Bold />
          </ToggleGroupItem>
          <ToggleGroupItem value="i" aria-label="Italic">
            <Italic />
          </ToggleGroupItem>
          <ToggleGroupItem value="u" aria-label="Underline">
            <Underline />
          </ToggleGroupItem>
        </ToggleGroup>
        <ToggleGroup type="single" defaultValue="all" variant="outline">
          <ToggleGroupItem value="all">All</ToggleGroupItem>
          <ToggleGroupItem value="open">Open</ToggleGroupItem>
          <ToggleGroupItem value="closed">Closed</ToggleGroupItem>
        </ToggleGroup>
      </Demo>
    </Section>
  )
}
