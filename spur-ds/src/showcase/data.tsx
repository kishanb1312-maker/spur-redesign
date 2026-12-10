import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import { ChevronsUpDown, MoreHorizontal, ShoppingBag, Store, TrendingUp } from "lucide-react"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Demo, InstagramIcon, MessengerIcon, Section, WhatsAppIcon } from "./kit"

const chartData = [
  { day: "Mon", ai: 186, human: 42 },
  { day: "Tue", ai: 205, human: 38 },
  { day: "Wed", ai: 237, human: 51 },
  { day: "Thu", ai: 173, human: 29 },
  { day: "Fri", ai: 209, human: 46 },
  { day: "Sat", ai: 264, human: 33 },
  { day: "Sun", ai: 241, human: 27 },
]
const chartConfig = {
  ai: { label: "AI resolved", color: "var(--chart-3)" },
  human: { label: "Human", color: "var(--chart-1)" },
} satisfies ChartConfig

const rows = [
  { name: "Priya Sharma", channel: "whatsapp", status: "Open", agent: "AI agent", time: "2m" },
  { name: "Rahul Verma", channel: "instagram", status: "Waiting", agent: "Meera", time: "14m" },
  { name: "Aisha Khan", channel: "facebook", status: "Resolved", agent: "AI agent", time: "1h" },
  { name: "Dev Patel", channel: "livechat", status: "Open", agent: "Aarav", time: "3h" },
] as const

const statusVariant = { Open: "info", Waiting: "warning", Resolved: "success" } as const
const channelIcon = {
  whatsapp: <WhatsAppIcon className="size-3.5 text-whatsapp" />,
  instagram: <InstagramIcon className="size-3.5 text-instagram" />,
  facebook: <MessengerIcon className="size-3.5 text-facebook" />,
  livechat: <span className="size-2 rounded-full bg-livechat" />,
}

export function DataDisplay() {
  const [open, setOpen] = React.useState(false)

  return (
    <Section id="data" title="Data display" description="Cards, tables, lists and charts. Cards are white with a neutral-200 border on the white page.">
      <div className="grid gap-5 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardDescription>Conversations this week</CardDescription>
            <CardTitle className="text-2xl tabular-nums">1,842</CardTitle>
            <CardAction>
              <Badge variant="success">
                <TrendingUp /> +12.4%
              </Badge>
            </CardAction>
          </CardHeader>
          <CardFooter className="text-sm text-muted-foreground">vs. 1,639 last week</CardFooter>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Resolved by AI</CardDescription>
            <CardTitle className="text-2xl tabular-nums">86%</CardTitle>
            <CardAction>
              <Badge variant="info">Goal 80%</Badge>
            </CardAction>
          </CardHeader>
          <CardFooter className="text-sm text-muted-foreground">1,584 of 1,842 chats</CardFooter>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Revenue from chats</CardDescription>
            <CardTitle className="text-2xl tabular-nums">₹4.2L</CardTitle>
            <CardAction>
              <Badge variant="warning">-3.1%</Badge>
            </CardAction>
          </CardHeader>
          <CardFooter className="text-sm text-muted-foreground">Attributed via Shopify</CardFooter>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Connect your store</CardTitle>
            <CardDescription>Let the AI agent answer order and product questions.</CardDescription>
          </CardHeader>
          <CardContent>
            <ItemGroup className="rounded-lg border">
              <Item size="sm">
                <ItemMedia variant="icon">
                  <ShoppingBag />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>Shopify</ItemTitle>
                  <ItemDescription>Orders, products, customers</ItemDescription>
                </ItemContent>
                <ItemActions>
                  <Badge variant="success">Connected</Badge>
                </ItemActions>
              </Item>
              <ItemSeparator />
              <Item size="sm">
                <ItemMedia variant="icon">
                  <Store />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>WooCommerce</ItemTitle>
                  <ItemDescription>Orders and products</ItemDescription>
                </ItemContent>
                <ItemActions>
                  <Button size="sm" variant="outline">Connect</Button>
                </ItemActions>
              </Item>
            </ItemGroup>
          </CardContent>
          <CardFooter className="justify-end gap-2 border-t">
            <Button variant="ghost">Skip for now</Button>
            <Button>Continue</Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Chats resolved</CardTitle>
            <CardDescription>AI vs. human, last 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-52 w-full">
              <BarChart data={chartData} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="ai" stackId="a" fill="var(--color-ai)" radius={[0, 0, 4, 4]} />
                <Bar dataKey="human" stackId="a" fill="var(--color-human)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Demo id="table" title="Table" bare className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-5">Contact</TableHead>
              <TableHead>Channel</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Assignee</TableHead>
              <TableHead className="text-right">Last message</TableHead>
              <TableHead className="w-10 pr-5" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((r) => (
              <TableRow key={r.name}>
                <TableCell className="pl-5">
                  <div className="flex items-center gap-2.5">
                    <Avatar size="sm">
                      <AvatarFallback>
                        {r.name.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{r.name}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="inline-flex items-center gap-1.5 capitalize">
                    {channelIcon[r.channel]} {r.channel === "livechat" ? "Live chat" : r.channel}
                  </span>
                </TableCell>
                <TableCell>
                  <Badge variant={statusVariant[r.status]}>{r.status}</Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">{r.agent}</TableCell>
                <TableCell className="text-right text-muted-foreground tabular-nums">{r.time} ago</TableCell>
                <TableCell className="pr-5">
                  <Button variant="ghost" size="icon-sm" aria-label="Row actions">
                    <MoreHorizontal />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Demo>

      <div className="grid gap-5 lg:grid-cols-2">
        <Demo id="accordion" title="Accordion" bare>
          <Accordion type="single" collapsible defaultValue="a">
            <AccordionItem value="a">
              <AccordionTrigger>How does the AI agent learn about my store?</AccordionTrigger>
              <AccordionContent>
                It reads your product catalogue, policies and any FAQs or URLs you add under Knowledge.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="b">
              <AccordionTrigger>Can my team take over a chat?</AccordionTrigger>
              <AccordionContent>Yes. Any teammate can reply and the AI pauses for that conversation.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="c">
              <AccordionTrigger>Do I need a WhatsApp Business API number?</AccordionTrigger>
              <AccordionContent>Spur sets one up with Meta for you during onboarding.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </Demo>

        <Demo id="avatar" title="Avatar, kbd, separator, collapsible" bare className="space-y-5">
          <div className="flex items-center gap-4">
            <Avatar>
              <AvatarFallback>AK</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback className="bg-primary-soft text-primary-text">MS</AvatarFallback>
            </Avatar>
            <AvatarGroup>
              <Avatar>
                <AvatarFallback>AR</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>ME</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>DV</AvatarFallback>
              </Avatar>
              <AvatarGroupCount>+3</AvatarGroupCount>
            </AvatarGroup>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
            <span>search</span>
            <Separator orientation="vertical" className="h-4" />
            <Kbd>E</Kbd>
            <span>close chat</span>
          </div>
          <Collapsible open={open} onOpenChange={setOpen} className="rounded-lg border">
            <div className="flex items-center justify-between px-3 py-2">
              <span className="text-sm font-medium">Advanced settings</span>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="icon-sm" aria-label="Toggle">
                  <ChevronsUpDown />
                </Button>
              </CollapsibleTrigger>
            </div>
            <CollapsibleContent className="space-y-3 border-t px-3 py-3">
              <div className="flex items-center justify-between text-sm">
                Typing indicator <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between text-sm">
                Read receipts <Switch />
              </div>
            </CollapsibleContent>
          </Collapsible>
        </Demo>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Demo id="scroll-area" title="Scroll area" bare>
          <ScrollArea className="h-48 rounded-lg border">
            <div className="p-3">
              <h4 className="mb-2 text-sm font-medium">Saved replies</h4>
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i}>
                  <div className="py-1.5 text-sm">/reply-{i + 1} · Thanks for reaching out!</div>
                  <Separator />
                </div>
              ))}
            </div>
          </ScrollArea>
        </Demo>
        <Demo id="resizable" title="Resizable" bare>
          <ResizablePanelGroup orientation="horizontal" className="h-48 rounded-lg border">
            <ResizablePanel defaultSize="35%">
              <div className="flex h-full items-center justify-center text-sm text-muted-foreground">Conversation list</div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize="65%">
              <div className="flex h-full items-center justify-center text-sm text-muted-foreground">Chat</div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </Demo>
      </div>

      <Demo id="carousel" title="Carousel & aspect ratio" bare>
        <div className="mx-auto w-full max-w-md px-12">
          <Carousel>
            <CarouselContent>
              {["Welcome flow", "Abandoned cart", "Order update", "COD confirmation"].map((t, i) => (
                <CarouselItem key={t} className="basis-1/2">
                  <AspectRatio ratio={4 / 3}>
                    <div
                      className="flex h-full flex-col justify-end rounded-lg border p-3"
                      style={{ background: `color-mix(in oklch, var(--chart-${(i % 5) + 1}) 18%, var(--card))` }}
                    >
                      <span className="text-sm font-medium">{t}</span>
                      <span className="text-xs text-muted-foreground">Template</span>
                    </div>
                  </AspectRatio>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </Demo>
    </Section>
  )
}
