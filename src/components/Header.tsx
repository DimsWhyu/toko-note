import { Moon, Sun } from "lucide-react";
import logo from "../assets/logo-toko.png";
import { ThemeMode } from "../types/toko";

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const isDark = theme === "dark";

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-card/90 px-5 py-3.5 backdrop-blur-md">
      <div className="flex items-center gap-3">
        <div className="relative">
          <img
            src={logo}
            alt="Logo Toko Terpadu"
            width={40}
            height={40}
            className="size-10 rounded-xl shadow-sm transition-transform active:scale-95"
          />
          <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full bg-emerald-500 ring-2 ring-card" />
        </div>
        <div>
          <h1 className="text-base font-bold tracking-tight text-foreground">Toko Terpadu</h1>
          <p className="text-[11px] font-medium text-muted-foreground">Manajemen Harga & Kasbon</p>
        </div>
      </div>

      <button
        onClick={onToggleTheme}
        aria-label={isDark ? "Aktifkan Mode Terang" : "Aktifkan Mode Gelap"}
        title={isDark ? "Mode Terang" : "Mode Gelap (Sangat Nyaman di Mata)"}
        className="flex size-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground ring-1 ring-border transition-all hover:scale-105 active:scale-95"
      >
        {isDark ? (
          <Sun className="size-5 text-amber-400 animate-soft-fade" />
        ) : (
          <Moon className="size-5 text-indigo-600 animate-soft-fade" />
        )}
      </button>
    </header>
  );
}
