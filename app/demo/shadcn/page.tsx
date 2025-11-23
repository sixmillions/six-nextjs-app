import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"

export default function ShadcnPage() {
    return (
        <div className="flex items-center gap-2">
            <Button>Click me</Button>
            <ThemeToggle />
        </div>
    )
}