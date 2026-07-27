import { Home, Package, BookUser, Truck } from "lucide-react";
import { TabActive } from "../types/toko";

interface BottomNavProps {
  active: TabActive;
  onSelect: (tab: TabActive) => void;
  kasbonCount: number;
  supplierCount: number;
  lowStockCount: number;
}

export function BottomNav({
  active,
  onSelect,
  kasbonCount,
  supplierCount,
  lowStockCount,
}: BottomNavProps) {
  const tabs = [
    { id: "dashboard" as TabActive, label: "Beranda", icon: Home, badge: 0 },
    { id: "katalog" as TabActive, label: "Katalog", icon: Package, badge: lowStockCount },
    { id: "kasbon" as TabActive, label: "Kasbon", icon: BookUser, badge: kasbonCount },
    { id: "supplier" as TabActive, label: "Supplier", icon: Truck, badge: supplierCount },
  ];

  return (
    <nav aria-label="Navigasi Utama" className="fixed bottom-0 left-1/2 z-40 w-full max-w-md -translate-x-1/2 border-t border-border bg-card/95 px-3 pb-6 pt-2 shadow-lg backdrop-blur-lg">
      <div className="flex justify-around items-center">
        {tabs.map(({ id, label, icon: Icon, badge }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => onSelect(id)}
              className={`relative flex flex-1 flex-col items-center gap-1 py-1.5 transition-all ${
                isActive
                  ? "text-primary scale-105 font-bold"
                  : "text-muted-foreground hover:text-foreground active:scale-95"
              }`}
            >
              <div className="relative">
                <Icon className="size-5" strokeWidth={isActive ? 2.5 : 1.8} />
                {badge > 0 && (
                  <span className="absolute -right-2.5 -top-1.5 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
                    {badge > 9 ? "9+" : badge}
                  </span>
                )}
              </div>
              <span className="text-[11px] tracking-tight">{label}</span>
              {isActive && (
                <span className="absolute -bottom-1 size-1 rounded-full bg-primary" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
