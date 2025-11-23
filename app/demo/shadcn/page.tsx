import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function ShadcnPage() {
    return (
        <div className="flex items-center gap-2">
            <Button>Click me</Button>
            <ThemeToggle />
            <Link href="/demo">Demo Page</Link>
        </div>
    )
}