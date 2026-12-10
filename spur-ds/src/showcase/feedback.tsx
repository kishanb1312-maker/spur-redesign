import * as React from "react"
import { AlertCircle, CheckCircle2, Info, Inbox, TriangleAlert } from "lucide-react"
import { toast } from "sonner"

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"

import { Demo, Section, WhatsAppIcon } from "./kit"

export function Feedback() {
  const [progress, setProgress] = React.useState(35)

  return (
    <Section
      id="feedback"
      title="Feedback"
      description="Status colours use BoardUI-style soft fill + dark text pairs (lime, amber, rose) (success-soft / success-text, and so on) so they stay readable in both themes."
    >
      <Demo id="alert" title="Alert" bare className="grid gap-3">
        <Alert variant="info">
          <Info />
          <AlertTitle>Your WhatsApp number is in review</AlertTitle>
          <AlertDescription>Meta usually approves within 24 hours. You can keep setting up your agent.</AlertDescription>
        </Alert>
        <Alert variant="success">
          <CheckCircle2 />
          <AlertTitle>Shopify connected</AlertTitle>
          <AlertDescription>1,284 products synced. Your agent can now answer order questions.</AlertDescription>
        </Alert>
        <Alert variant="warning">
          <TriangleAlert />
          <AlertTitle>Template needs changes</AlertTitle>
          <AlertDescription>“diwali_offer_v2” was rejected for promotional wording.</AlertDescription>
          <AlertAction>
            <Button size="xs" variant="outline">Fix template</Button>
          </AlertAction>
        </Alert>
        <Alert variant="destructive">
          <AlertCircle />
          <AlertTitle>Payment failed</AlertTitle>
          <AlertDescription>Update your card to keep conversations running.</AlertDescription>
        </Alert>
        <Alert>
          <Info />
          <AlertTitle>Default</AlertTitle>
          <AlertDescription>Neutral information on a card surface.</AlertDescription>
        </Alert>
      </Demo>

      <Demo id="toast" title="Toast (Sonner)" description="Click to fire">
        <Button variant="outline" onClick={() => toast("Draft saved")}>
          Default
        </Button>
        <Button variant="outline" onClick={() => toast.success("Broadcast scheduled", { description: "Goes out Fri, 7:00 PM to 2,340 contacts." })}>
          Success
        </Button>
        <Button variant="outline" onClick={() => toast.info("Agent is learning from your FAQ")}>
          Info
        </Button>
        <Button variant="outline" onClick={() => toast.warning("You're at 90% of monthly conversations")}>
          Warning
        </Button>
        <Button variant="outline" onClick={() => toast.error("Couldn't connect Instagram", { description: "Try again or reconnect from Settings." })}>
          Error
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.promise(new Promise((r) => setTimeout(r, 1500)), {
              loading: "Connecting WhatsApp…",
              success: "WhatsApp connected",
              error: "Failed",
            })
          }
        >
          Promise
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast("Conversation closed", {
              action: { label: "Undo", onClick: () => toast("Reopened") },
            })
          }
        >
          With action
        </Button>
      </Demo>

      <div className="grid gap-5 lg:grid-cols-2">
        <Demo id="progress" title="Progress & spinner" bare className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-medium">Setup progress</span>
              <span className="text-muted-foreground">{progress}%</span>
            </div>
            <Progress value={progress} />
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => setProgress((p) => Math.max(0, p - 15))}>
                −15
              </Button>
              <Button size="sm" variant="outline" onClick={() => setProgress((p) => Math.min(100, p + 15))}>
                +15
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <Spinner className="size-4" />
            <Spinner className="size-5 text-primary" />
            <Spinner className="size-6" />
            <span>Syncing catalogue…</span>
          </div>
        </Demo>

        <Demo id="skeleton" title="Skeleton" bare className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-3">
              <Skeleton className="size-9 rounded-full" />
              <div className="flex-1 space-y-1.5">
                <Skeleton className="h-3.5 w-1/3" />
                <Skeleton className="h-3 w-2/3" />
              </div>
              <Skeleton className="h-3 w-10" />
            </div>
          ))}
        </Demo>
      </div>

      <Demo id="empty" title="Empty state" bare>
        <Empty className="border border-dashed">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Inbox />
            </EmptyMedia>
            <EmptyTitle>No conversations yet</EmptyTitle>
            <EmptyDescription>
              Connect a channel and messages from your customers will show up here.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent className="flex-row justify-center">
            <Button>
              <WhatsAppIcon data-icon="inline-start" /> Connect WhatsApp
            </Button>
            <Button variant="outline">Add live chat</Button>
          </EmptyContent>
        </Empty>
      </Demo>
    </Section>
  )
}
