"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { MenuIcon } from "lucide-react"

export function SiteHeader() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="flex items-center space-x-2">
            <img src="/sga-logo.png" alt="SLU SGA Logo" className="h-10 w-10" />
            <span className="hidden font-bold sm:inline-block">SLU Student Government</span>
          </Link>
        </div>

        <div className="hidden md:flex md:flex-1">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/" className={navigationMenuTriggerStyle()}>Home</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger>About</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-2">
                    <li className="row-span-3">
                      <NavigationMenuLink asChild>
                        <Link
                          className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-blue-700 to-blue-800 p-6 no-underline outline-none focus:shadow-md"
                          href="/about"
                        >
                          <div className="mt-4 mb-2 text-lg font-medium text-white">About SGA</div>
                          <p className="text-sm leading-tight text-white/90">
                            Learn about our mission, history, and how we serve the SLU community
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    </li>
                    <ListItem href="/about/mission" title="Mission & Vision">
                      Our guiding principles and goals
                    </ListItem>
                    <ListItem href="/about/constitution" title="Constitution & Bylaws">
                      Governing documents of the SGA
                    </ListItem>
                    <ListItem href="/about/history" title="History">
                      The legacy of student governance at SLU
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Leadership</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    <ListItem href="/leadership#executive" title="Executive Board">
                      President, Vice President, and cabinet members
                    </ListItem>
                    <ListItem href="/leadership#senate" title="Student Senate">
                      Elected representatives from each college
                    </ListItem>
                    <ListItem href="/leadership#committees" title="Committees">
                      Specialized working groups focused on specific issues
                    </ListItem>
                    <ListItem href="/leadership#judicial" title="Judicial Board">
                      Interpreters of the SGA constitution and bylaws
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/initiatives" className={navigationMenuTriggerStyle()}>Initiatives</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/events" className={navigationMenuTriggerStyle()}>Events</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/resources" className={navigationMenuTriggerStyle()}>Resources</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/contact" className={navigationMenuTriggerStyle()}>Contact</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="flex flex-1 items-center justify-between md:justify-end">
          <div className="md:hidden flex items-center">
            <Link href="/" className="flex items-center mr-6">
              <img src="/sga-logo.png" alt="SLU SGA Logo" className="h-8 w-8" />
              <span className="ml-2 font-bold text-sm">SLU SGA</span>
            </Link>
          </div>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="outline" size="icon">
                <MenuIcon className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <nav className="flex flex-col gap-4 mt-8">
                <Link
                  href="/"
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-lg font-medium transition-colors hover:text-primary",
                    pathname === "/" ? "text-blue-700" : "text-muted-foreground",
                  )}
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-lg font-medium transition-colors hover:text-primary",
                    pathname === "/about" ? "text-blue-700" : "text-muted-foreground",
                  )}
                >
                  About
                </Link>
                <Link
                  href="/leadership"
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-lg font-medium transition-colors hover:text-primary",
                    pathname === "/leadership" ? "text-blue-700" : "text-muted-foreground",
                  )}
                >
                  Leadership
                </Link>
                <Link
                  href="/initiatives"
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-lg font-medium transition-colors hover:text-primary",
                    pathname === "/initiatives" ? "text-blue-700" : "text-muted-foreground",
                  )}
                >
                  Initiatives
                </Link>
                <Link
                  href="/events"
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-lg font-medium transition-colors hover:text-primary",
                    pathname === "/events" ? "text-blue-700" : "text-muted-foreground",
                  )}
                >
                  Events
                </Link>
                <Link
                  href="/resources"
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-lg font-medium transition-colors hover:text-primary",
                    pathname === "/resources" ? "text-blue-700" : "text-muted-foreground",
                  )}
                >
                  Resources
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-lg font-medium transition-colors hover:text-primary",
                    pathname === "/contact" ? "text-blue-700" : "text-muted-foreground",
                  )}
                >
                  Contact
                </Link>
              </nav>
            </SheetContent>
          </Sheet>

          <Button asChild className="hidden md:inline-flex">
            <Link href="/contact">Get Involved</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}

const ListItem = React.forwardRef<React.ElementRef<typeof Link>, React.ComponentPropsWithoutRef<typeof Link> & { title: string }>(
  ({ className, title, children, ...props }, ref) => {
    return (
      <li>
        <NavigationMenuLink asChild>
          <Link
            ref={ref}
            className={cn(
              "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
              className,
            )}
            {...props}
          >
            <div className="text-sm font-medium leading-none">{title}</div>
            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">{children}</p>
          </Link>
        </NavigationMenuLink>
      </li>
    )
  },
)
ListItem.displayName = "ListItem"
