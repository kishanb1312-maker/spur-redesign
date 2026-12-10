import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"

import { Demo, Section } from "./kit"

export function Navigation() {
  return (
    <Section id="navigation" title="Navigation" description="Tabs, breadcrumbs and paging. The sidebar on the left is the shadcn Sidebar component, styled with Spur's sidebar tokens.">
      <Demo id="tabs" title="Tabs" bare className="space-y-6">
        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="mine">
              Assigned to me <Badge variant="neutral" className="ml-1">4</Badge>
            </TabsTrigger>
            <TabsTrigger value="ai">AI handled</TabsTrigger>
          </TabsList>
          <TabsContent value="all" className="pt-3 text-sm text-muted-foreground">
            128 open conversations across WhatsApp, Instagram and live chat.
          </TabsContent>
          <TabsContent value="mine" className="pt-3 text-sm text-muted-foreground">
            4 conversations need your reply.
          </TabsContent>
          <TabsContent value="ai" className="pt-3 text-sm text-muted-foreground">
            The AI agent resolved 86% of chats this week.
          </TabsContent>
        </Tabs>
        <Tabs defaultValue="overview">
          <TabsList variant="line">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="knowledge">Knowledge</TabsTrigger>
            <TabsTrigger value="actions">Actions</TabsTrigger>
            <TabsTrigger value="test">Test agent</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="pt-3 text-sm text-muted-foreground">Line variant, for page-level tabs.</TabsContent>
          <TabsContent value="knowledge" className="pt-3 text-sm text-muted-foreground">Upload FAQs, docs and URLs.</TabsContent>
          <TabsContent value="actions" className="pt-3 text-sm text-muted-foreground">Order tracking, returns, discounts.</TabsContent>
          <TabsContent value="test" className="pt-3 text-sm text-muted-foreground">Chat with your agent before going live.</TabsContent>
        </Tabs>
      </Demo>

      <div className="grid gap-5 lg:grid-cols-2">
        <Demo id="breadcrumb" title="Breadcrumb">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#">Settings</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="#">Channels</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>WhatsApp</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Demo>
        <Demo id="pagination" title="Pagination">
          <Pagination className="mx-0 w-auto">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">1</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" isActive>
                  2
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">3</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </Demo>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Demo id="navigation-menu" title="Navigation menu">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Channels</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-72 gap-1">
                    {[
                      ["WhatsApp", "Official API, templates, broadcasts"],
                      ["Instagram", "DMs, comment replies, story mentions"],
                      ["Live chat", "Website widget for your store"],
                    ].map(([t, d]) => (
                      <li key={t}>
                        <NavigationMenuLink href="#">
                          <div className="text-sm font-medium">{t}</div>
                          <div className="text-xs text-muted-foreground">{d}</div>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink href="#" className="px-3 py-2 text-sm font-medium">
                  Pricing
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </Demo>
        <Demo id="menubar" title="Menubar">
          <Menubar>
            <MenubarMenu>
              <MenubarTrigger>Flow</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>
                  New flow <MenubarShortcut>⌘N</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>Duplicate</MenubarItem>
                <MenubarSeparator />
                <MenubarItem>Publish</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>Edit</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>
                  Undo <MenubarShortcut>⌘Z</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut>
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>View</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>Zoom to fit</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        </Demo>
      </div>
    </Section>
  )
}
