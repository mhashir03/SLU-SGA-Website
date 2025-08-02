import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { InstagramIcon } from "lucide-react"

// Custom TikTok Icon Component
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-.04-.1z"/>
  </svg>
)

// Custom X (formerly Twitter) Icon Component
const XIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
)

export function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="container px-4 py-12 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">SLU SGA</h3>
            <p className="text-sm text-muted-foreground">
              Representing the voice of Saint Louis University students since 1920.
            </p>
            <div className="flex space-x-2">
              <Button variant="ghost" size="icon">
                <TikTokIcon className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <XIcon className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <InstagramIcon className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <nav className="space-y-2">
              <Link href="/about" className="block text-sm text-muted-foreground hover:text-foreground">
                About
              </Link>
              <Link href="/leadership" className="block text-sm text-muted-foreground hover:text-foreground">
                Leadership
              </Link>
              <Link href="/initiatives" className="block text-sm text-muted-foreground hover:text-foreground">
                Initiatives
              </Link>
              <Link href="/events" className="block text-sm text-muted-foreground hover:text-foreground">
                Events
              </Link>
            </nav>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Resources</h3>
            <nav className="space-y-2">
              <Link href="/resources" className="block text-sm text-muted-foreground hover:text-foreground">
                Documents
              </Link>
              <Link href="/contact" className="block text-sm text-muted-foreground hover:text-foreground">
                Contact
              </Link>
              <Link href="#" className="block text-sm text-muted-foreground hover:text-foreground">
                Meeting Minutes
              </Link>
              <Link href="#" className="block text-sm text-muted-foreground hover:text-foreground">
                Constitution
              </Link>
            </nav>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Stay Updated</h3>
            <p className="text-sm text-muted-foreground">
              Subscribe to our newsletter for the latest updates.
            </p>
            <div className="flex space-x-2">
              <Input placeholder="Your email" type="email" />
              <Button type="submit">Subscribe</Button>
            </div>
          </div>
        </div>
        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Saint Louis University Student Government Association. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
