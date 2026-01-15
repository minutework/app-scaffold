import { Moon, Sun, Menu } from "lucide-react";
import { useTheme, type Theme } from "@/theme";
import { Button } from "@/components/ui/Button";

export function Header() {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    const themes: Theme[] = ["default", "dark", "brand-example"];
    const currentIndex = themes.indexOf(theme);
    const nextTheme = themes[(currentIndex + 1) % themes.length];
    setTheme(nextTheme);
  };

  return (
    <header
      className="fixed right-0 top-0 z-30 flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-bg)] px-6"
      style={{
        left: "var(--sidebar-width)",
        height: "var(--header-height)",
      }}
    >
      {/* Mobile menu button (hidden on desktop) */}
      <Button variant="ghost" size="icon" className="md:hidden">
        <Menu className="h-5 w-5" />
      </Button>

      {/* Page title area */}
      <div className="flex-1" />

      {/* Right side actions */}
      <div className="flex items-center gap-2">
        {/* Theme toggle */}
        <Button variant="ghost" size="icon" onClick={toggleTheme} title={`Theme: ${theme}`}>
          {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>
      </div>
    </header>
  );
}
