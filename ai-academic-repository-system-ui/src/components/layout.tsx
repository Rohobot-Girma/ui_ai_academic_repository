import { Outlet, Link } from "react-router-dom"
import { useTheme } from "@/components/theme-provider"
import { Sun, Moon, Upload } from "lucide-react"
import { ChatWidget } from "./chat-widget"

export default function Layout() {
    const { setTheme, theme } = useTheme()

    return (
        <div className="min-h-screen bg-background flex flex-col font-sans">
            {/* Navbar */}
            <header className="sticky top-0 z-50 w-full border-b bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/60">
                <div className="container max-w-[1200px] mx-auto flex h-16 items-center justify-between px-4">
                    <div className="flex items-center gap-8">
                        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-primary">
                            <span>ScholarAI</span>
                        </Link>
                        <nav className="hidden md:flex gap-6 text-sm font-medium text-muted-foreground">
                            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                            <Link to="/search" className="hover:text-primary transition-colors">Browse</Link>
                            <Link to="/about" className="hover:text-primary transition-colors">About</Link>
                        </nav>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link to="/submission">
                            <button className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary border border-primary rounded-md hover:bg-primary/5 transition-colors">
                                <Upload className="h-4 w-4" />
                                Submit Paper
                            </button>
                        </Link>

                        <button
                            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                            className="p-2 rounded-md hover:bg-accent/10 text-primary transition-colors"
                            aria-label="Toggle theme"
                        >
                            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                        </button>
                        <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">
                            US
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 container max-w-[1200px] mx-auto py-8 px-4">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="border-t bg-surface py-8 text-center text-sm text-muted-foreground">
                <div className="container mx-auto px-4">
                    <p>© 2025 AI Academic Repository. All rights reserved.</p>
                </div>
            </footer>
            <ChatWidget />
        </div>
    )
}
