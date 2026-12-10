import * as React from "react"
import {
  Archive,
  BarChart3,
  Bot,
  CreditCard,
  Inbox,
  LogOut,
  MoreHorizontal,
  Settings,
  Tag,
  User,
  UserPlus,
} from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Input } from "@/components/ui/input"
import { Kbd } from "@/components/ui/kbd"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

import { Demo, Section } from "./kit"

export function Overlays() {
  const [cmdOpen, setCmdOpen] = React.useState(false)
  const [showUnread, setShowUnread] = React.useState(true)
  // Controlled + empty so cmdk does not auto-select (and scroll to) the first item on page load.
  const [cmdValue, setCmdValue] = React.useState("")

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setCmdOpen((o) => !o)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  return (
    <Section id="overlays" title="Overlays" description="Everything that floats above the page. Open each one to check it.">
      <Demo id="dialog" title="Dialog, alert dialog, sheet, drawer">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Dialog</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Invite a teammate</DialogTitle>
              <DialogDescription>They'll get an email to join your Spur workspace.</DialogDescription>
            </DialogHeader>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="inv-email">Email</FieldLabel>
                <Input id="inv-email" placeholder="teammate@yourstore.com" />
              </Field>
            </FieldGroup>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button>Send invite</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive">Alert dialog</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Disconnect WhatsApp?</AlertDialogTitle>
              <AlertDialogDescription>
                Your AI agent will stop replying on WhatsApp. Past conversations stay in your inbox.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction variant="destructive">Disconnect</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">Sheet</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Contact details</SheetTitle>
              <SheetDescription>Priya Sharma · +91 98765 43210</SheetDescription>
            </SheetHeader>
            <div className="grid gap-4 px-4">
              <Field>
                <FieldLabel htmlFor="c-name">Name</FieldLabel>
                <Input id="c-name" defaultValue="Priya Sharma" />
              </Field>
              <Field>
                <FieldLabel htmlFor="c-tag">Tags</FieldLabel>
                <Input id="c-tag" defaultValue="VIP, repeat buyer" />
              </Field>
            </div>
            <SheetFooter>
              <Button>Save</Button>
              <SheetClose asChild>
                <Button variant="outline">Close</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>

        <Drawer>
          <DrawerTrigger asChild>
            <Button variant="outline">Drawer</Button>
          </DrawerTrigger>
          <DrawerContent>
            <div className="mx-auto w-full max-w-sm">
              <DrawerHeader>
                <DrawerTitle>Quick reply</DrawerTitle>
                <DrawerDescription>Mobile-friendly bottom sheet.</DrawerDescription>
              </DrawerHeader>
              <div className="px-4">
                <Input placeholder="Type a reply…" />
              </div>
              <DrawerFooter>
                <Button>Send</Button>
                <DrawerClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DrawerClose>
              </DrawerFooter>
            </div>
          </DrawerContent>
        </Drawer>
      </Demo>

      <Demo id="menus" title="Dropdown, context menu, popover">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              Dropdown <MoreHorizontal data-icon="inline-end" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="start">
            <DropdownMenuLabel>My account</DropdownMenuLabel>
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <User /> Profile <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CreditCard /> Billing
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings /> Settings <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem checked={showUnread} onCheckedChange={setShowUnread}>
              Show unread only
            </DropdownMenuCheckboxItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <UserPlus /> Assign to
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>Aarav</DropdownMenuItem>
                <DropdownMenuItem>Meera</DropdownMenuItem>
                <DropdownMenuItem>AI agent</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <LogOut /> Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <ContextMenu>
          <ContextMenuTrigger className="flex h-20 w-56 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
            Right-click here
          </ContextMenuTrigger>
          <ContextMenuContent className="w-52">
            <ContextMenuItem>
              <Tag /> Add tag
            </ContextMenuItem>
            <ContextMenuItem>
              <UserPlus /> Assign
            </ContextMenuItem>
            <ContextMenuItem>
              <Archive /> Close chat <ContextMenuShortcut>E</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">Block contact</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">Popover</Button>
          </PopoverTrigger>
          <PopoverContent className="w-72">
            <div className="space-y-1">
              <h4 className="text-sm font-medium">Business hours</h4>
              <p className="text-sm text-muted-foreground">Outside these hours the AI agent handles every chat.</p>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Input defaultValue="09:00" />
              <Input defaultValue="19:00" />
            </div>
          </PopoverContent>
        </Popover>
      </Demo>

      <Demo id="tooltip" title="Tooltip & hover card">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline" size="icon" aria-label="Bot">
              <Bot />
            </Button>
          </TooltipTrigger>
          <TooltipContent>AI agent is on</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline">Hover me</Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            Close conversation <Kbd>E</Kbd>
          </TooltipContent>
        </Tooltip>
        <HoverCard>
          <HoverCardTrigger asChild>
            <Button variant="link">@priya.sharma</Button>
          </HoverCardTrigger>
          <HoverCardContent className="w-72">
            <div className="flex gap-3">
              <Avatar>
                <AvatarFallback>PS</AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <h4 className="text-sm font-semibold">Priya Sharma</h4>
                <p className="text-sm text-muted-foreground">4 orders · ₹12,480 lifetime value</p>
                <p className="text-xs text-muted-foreground">Customer since March 2025</p>
              </div>
            </div>
          </HoverCardContent>
        </HoverCard>
      </Demo>

      <Demo id="command" title="Command palette" description="Press ⌘K / Ctrl+K" bare className="space-y-4">
        <Button variant="outline" onClick={() => setCmdOpen(true)}>
          Open command palette <Kbd className="ml-1">⌘K</Kbd>
        </Button>
        <Command value={cmdValue} onValueChange={setCmdValue} className="max-w-md rounded-lg border shadow-xs">
          <CommandInput placeholder="Jump to…" />
          <CommandList>
            <CommandEmpty>No results.</CommandEmpty>
            <CommandGroup heading="Go to">
              <CommandItem>
                <Inbox /> Inbox <CommandShortcut>G I</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <Bot /> AI agent <CommandShortcut>G A</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <BarChart3 /> Analytics
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Settings">
              <CommandItem>
                <Settings /> Channels
              </CommandItem>
              <CommandItem>
                <CreditCard /> Billing
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
        <CommandDialog open={cmdOpen} onOpenChange={setCmdOpen}>
          <Command>
            <CommandInput placeholder="Type a command or search…" />
            <CommandList>
              <CommandEmpty>No results.</CommandEmpty>
              <CommandGroup heading="Go to">
                <CommandItem onSelect={() => setCmdOpen(false)}>
                  <Inbox /> Inbox
                </CommandItem>
                <CommandItem onSelect={() => setCmdOpen(false)}>
                  <Bot /> AI agent
                </CommandItem>
                <CommandItem onSelect={() => setCmdOpen(false)}>
                  <BarChart3 /> Analytics
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
      </Demo>
    </Section>
  )
}
