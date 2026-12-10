import { Bot, Check, CheckCheck, FileText, Package, Search, ShoppingCart } from "lucide-react"

import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@/components/ui/bubble"
import { Marker, MarkerContent } from "@/components/ui/marker"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message"
import { Spinner } from "@/components/ui/spinner"
import {
  Trace,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"

import { Demo, InstagramIcon, Section, WhatsAppIcon } from "./kit"

function Time({ t, read }: { t: string; read?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1">
      {t}
      {read === undefined ? null : read ? (
        <CheckCheck className="size-3.5 text-primary" />
      ) : (
        <Check className="size-3.5" />
      )}
    </span>
  )
}

export function Chat() {
  return (
    <Section
      id="chat"
      title="Inbox & chat"
      description="Spur's core surface. Bubble colours use the theme's bubble tokens: blue for the agent, green for WhatsApp, pink for Instagram."
    >
      <div className="grid gap-5 xl:grid-cols-2">
        <Demo id="bubble" title="Conversation · WhatsApp" bare className="bg-background/60">
          <MessageGroup className="gap-4">
            <Marker variant="separator">
              <MarkerContent>Today</MarkerContent>
            </Marker>
            <Message>
              <MessageAvatar>
                <Avatar>
                  <AvatarFallback>PS</AvatarFallback>
                </Avatar>
              </MessageAvatar>
              <MessageContent>
                <MessageHeader>Priya Sharma</MessageHeader>
                <Bubble variant="inbound">
                  <BubbleContent>Hi! Where is my order #4471? It was supposed to arrive yesterday.</BubbleContent>
                </Bubble>
                <MessageFooter>10:42</MessageFooter>
              </MessageContent>
            </Message>
            <Message align="end">
              <MessageContent>
                <MessageHeader>
                  <Bot className="mr-1 size-3.5" /> AI agent
                </MessageHeader>
                <Trace className="self-end">
                  <TraceLine>
                    <TraceIcon>
                      <Package />
                    </TraceIcon>
                    <TraceTitle>Looked up order #4471</TraceTitle>
                    <TraceDescription>Shopify</TraceDescription>
                  </TraceLine>
                </Trace>
                <BubbleGroup>
                  <Bubble variant="whatsapp" align="end">
                    <BubbleContent>
                      Hi Priya! Your order is out for delivery and should reach you by 6 PM today. 🚚
                    </BubbleContent>
                  </Bubble>
                  <Bubble variant="whatsapp" align="end">
                    <BubbleContent>Track it here: shiprocket.in/t/8XK2</BubbleContent>
                    <BubbleReactions>❤️</BubbleReactions>
                  </Bubble>
                </BubbleGroup>
                <MessageFooter>
                  <Time t="10:42" read />
                </MessageFooter>
              </MessageContent>
            </Message>
            <Marker variant="separator">
              <MarkerContent>Meera joined the conversation</MarkerContent>
            </Marker>
            <Message align="end">
              <MessageContent>
                <Bubble variant="outbound" align="end">
                  <BubbleContent>I've also added a 10% coupon for the delay: SORRY10</BubbleContent>
                </Bubble>
                <MessageFooter>
                  <Time t="10:45" read={false} />
                </MessageFooter>
              </MessageContent>
            </Message>
          </MessageGroup>
        </Demo>

        <div className="space-y-5">
          <Demo id="bubble-variants" title="Bubble variants" bare className="space-y-3">
            {(
              [
                ["inbound", "Customer message (inbound)"],
                ["outbound", "Agent reply, default channel"],
                ["whatsapp", "Agent reply on WhatsApp"],
                ["instagram", "Agent reply on Instagram"],
                ["default", "Primary"],
                ["muted", "Muted / internal note"],
                ["destructive", "Failed to send"],
              ] as const
            ).map(([v, label]) => (
              <div key={v} className="flex items-center justify-between gap-4">
                <code className="font-mono text-xs text-muted-foreground">{v}</code>
                <Bubble variant={v} align="end">
                  <BubbleContent>{label}</BubbleContent>
                </Bubble>
              </div>
            ))}
          </Demo>

          <Demo id="attachment" title="Attachment" bare>
            <AttachmentGroup>
              <Attachment>
                <AttachmentMedia>
                  <FileText />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>invoice_4471.pdf</AttachmentTitle>
                  <AttachmentDescription>128 KB</AttachmentDescription>
                </AttachmentContent>
              </Attachment>
              <Attachment state="uploading">
                <AttachmentMedia>
                  <Spinner />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>catalogue.csv</AttachmentTitle>
                  <AttachmentDescription>Uploading… 62%</AttachmentDescription>
                </AttachmentContent>
              </Attachment>
              <Attachment state="error">
                <AttachmentMedia>
                  <FileText />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>video.mov</AttachmentTitle>
                  <AttachmentDescription>Over 16 MB limit</AttachmentDescription>
                </AttachmentContent>
              </Attachment>
            </AttachmentGroup>
          </Demo>

          <Demo id="trace" title="Trace · AI agent steps" bare>
            <Trace>
              <TraceLine>
                <TraceIcon>
                  <Search />
                </TraceIcon>
                <TraceTitle>Searched knowledge base</TraceTitle>
                <TraceDescription>3 matches</TraceDescription>
              </TraceLine>
              <TraceLine>
                <TraceIcon>
                  <ShoppingCart />
                </TraceIcon>
                <TraceTitle>Checked cart for +91 98765 43210</TraceTitle>
              </TraceLine>
              <TraceLine status="running">
                <TraceIcon>
                  <Bot />
                </TraceIcon>
                <TraceTitle>Writing reply…</TraceTitle>
              </TraceLine>
              <TraceLine status="pending">
                <TraceIcon>
                  <Check />
                </TraceIcon>
                <TraceTitle>Send on WhatsApp</TraceTitle>
              </TraceLine>
            </Trace>
          </Demo>
        </div>
      </div>

      <Demo id="conversation-list" title="Conversation list item" bare className="p-0">
        {[
          { n: "Priya Sharma", m: "Hi! Where is my order #4471?", t: "2m", c: "wa", unread: 2, ai: true },
          { n: "rahul.v", m: "Do you have this in size M?", t: "14m", c: "ig", unread: 0, ai: false },
          { n: "Aisha Khan", m: "Thanks, that solved it 🙏", t: "1h", c: "wa", unread: 0, ai: true },
        ].map((r, i) => (
          <div
            key={r.n}
            className={`flex items-center gap-3 border-b px-5 py-3 last:border-0 ${i === 0 ? "bg-primary-soft/60" : "hover:bg-muted/50"}`}
          >
            <div className="relative">
              <Avatar>
                <AvatarFallback>{r.n.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <span className="absolute -right-0.5 -bottom-0.5 flex size-4 items-center justify-center rounded-full bg-card ring-2 ring-card">
                {r.c === "wa" ? (
                  <WhatsAppIcon className="size-3.5 text-whatsapp" />
                ) : (
                  <InstagramIcon className="size-3 text-instagram" />
                )}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="truncate text-sm font-medium">{r.n}</span>
                {r.ai && (
                  <Badge variant="info">
                    <Bot /> AI
                  </Badge>
                )}
              </div>
              <p className="truncate text-sm text-muted-foreground">{r.m}</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="text-xs text-muted-foreground">{r.t}</span>
              {r.unread > 0 && (
                <span className="flex size-5 items-center justify-center rounded-full bg-primary text-[11px] font-medium text-primary-foreground">
                  {r.unread}
                </span>
              )}
            </div>
          </div>
        ))}
      </Demo>
    </Section>
  )
}
