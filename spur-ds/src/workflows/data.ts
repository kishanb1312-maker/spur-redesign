/*
 * Sample data for the "Recover abandoned carts" workflow, shared by the builder and the runs page.
 * Numbers are illustrative: they show the design, not a real store.
 */

export type StepKind = "trigger" | "send" | "wait" | "branch" | "action"

export type Step = {
  id: string
  kind: StepKind
  title: string
  detail: string
  /** people who reached this step in the last 7 days */
  reached: number
  failed?: number
}

export const flowName = "Recover abandoned carts"

export const steps: Step[] = [
  { id: "trigger", kind: "trigger", title: "Cart abandoned", detail: "When a cart is left for 1 hour", reached: 412 },
  {
    id: "reminder",
    kind: "send",
    title: "Send cart reminder",
    detail: "WhatsApp · cart_reminder_1",
    reached: 412,
    failed: 13,
  },
  { id: "wait", kind: "wait", title: "Wait 1 day", detail: "Only sends between 9 AM and 9 PM", reached: 399 },
  { id: "branch", kind: "branch", title: "Did they buy?", detail: "Placed an order since the reminder", reached: 399 },
  { id: "recovered", kind: "action", title: "Tag as recovered", detail: "Adds the tag “cart-recovered”", reached: 86 },
  {
    id: "offer",
    kind: "send",
    title: "Send 10% offer",
    detail: "WhatsApp · cart_offer_10",
    reached: 313,
    failed: 2,
  },
]

export const reminderPreview = {
  header: "You left something behind",
  body: "Hi {{first name}}, your {{product name}} is still in your cart. It's saved for the next 24 hours.",
  button: "Complete my order",
}

export const offerPreview = {
  header: "10% off, just for you",
  body: "Hi {{first name}}, use code COMEBACK10 for 10% off your cart. Valid till midnight.",
  button: "Use my 10% off",
}

export type Run = {
  id: string
  name: string
  phone: string
  started: string
  cart: string
  outcome: "recovered" | "waiting" | "failed" | "exited" | "offer"
  at: string
}

export const runs: Run[] = [
  { id: "run_8f2a91", name: "Priya Sharma", phone: "+91 98•••• 4521", started: "Today, 10:48 AM", cart: "₹2,340", outcome: "failed", at: "Send cart reminder" },
  { id: "run_8f2a77", name: "Rahul Mehta", phone: "+91 99•••• 1180", started: "Today, 10:31 AM", cart: "₹1,199", outcome: "waiting", at: "Wait 1 day" },
  { id: "run_8f2a52", name: "Ananya Iyer", phone: "+91 97•••• 6604", started: "Today, 9:05 AM", cart: "₹3,870", outcome: "recovered", at: "Tag as recovered" },
  { id: "run_8f2a14", name: "Vikram Singh", phone: "+91 90•••• 7732", started: "Yesterday, 8:12 PM", cart: "₹899", outcome: "offer", at: "Send 10% offer" },
  { id: "run_8f29e0", name: "Neha Kapoor", phone: "+91 88•••• 2291", started: "Yesterday, 6:40 PM", cart: "₹5,450", outcome: "recovered", at: "Tag as recovered" },
  { id: "run_8f29c3", name: "Arjun Nair", phone: "+91 95•••• 0418", started: "Yesterday, 4:02 PM", cart: "₹1,640", outcome: "exited", at: "Opted out" },
  { id: "run_8f29a8", name: "Sneha Rao", phone: "+91 96•••• 3357", started: "Yesterday, 1:15 PM", cart: "₹2,099", outcome: "failed", at: "Send cart reminder" },
  { id: "run_8f2981", name: "Karan Joshi", phone: "+91 93•••• 8840", started: "Mon, 7:22 PM", cart: "₹749", outcome: "offer", at: "Send 10% offer" },
]
