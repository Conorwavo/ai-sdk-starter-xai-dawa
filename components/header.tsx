import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Music, Settings, User } from "lucide-react"

export default function Header() {
  return (
    <header className="border-b">
      <div className="container flex items-center justify-between h-16 px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <Music className="h-6 w-6" />
          <span>Ableton AI Assistant</span>
        </Link>
        <nav className="hidden md:flex gap-6">
          <Link href="/dashboard" className="text-sm font-medium hover:underline underline-offset-4">
            Dashboard
          </Link>
          <Link href="/audio-analysis" className="text-sm font-medium hover:underline underline-offset-4">
            Audio Analysis
          </Link>
          <Link href="/chat" className="text-sm font-medium hover:underline underline-offset-4">
            Chat
          </Link>
          <Link href="/projects" className="text-sm font-medium hover:underline underline-offset-4">
            Projects
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon">
            <Settings className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
