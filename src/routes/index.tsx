import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import logo from "../assets/logo-toko.png";

import { Barang, Kasbon, PiutangSupplier, TabActive, ThemeMode } from "../types/toko";
import {
  loadBarang,
  saveBarang,
  loadKasbon,
  saveKasbon,
  loadPiutangSupplier,
  savePiutangSupplier,
  loadTheme,
  saveTheme,
  today,
} from "../lib/storage";

import { Header } from "../components/Header";
import { BottomNav } from "../components/BottomNav";
import { DashboardScreen } from "../components/DashboardScreen";
import { KatalogScreen } from "../components/KatalogScreen";
import { KasbonScreen } from "../components/KasbonScreen";
import { SupplierScreen } from "../components/SupplierScreen";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Toko Terpadu — Aplikasi Manajemen Toko & Pembukuan Kasbon" },
      {
        name: "description",
        content:
          "Aplikasi manajemen toko terpadu: katalog barang & HPP, pembukuan kasbon pelanggan dengan riwayat cicilan, dan hutang piutang supplier.",
      },
      { property: "og:title", content: "Toko Terpadu — Manajemen Harga & Pembukuan Kasbon" },
      {
        property: "og:description",
        content:
          "Aplikasi pencatatan operasional toko mobile-first untuk kelola harga, kasbon pelanggan, dan piutang supplier.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

/* ---------- Splash Component ---------- */
function Splash() {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background px-4">
      <div className="relative flex items-center justify-center">
        <span className="animate-ring-pulse absolute size-32 rounded-[2rem] bg-emerald-500/20" />
        <span
          className="animate-ring-pulse absolute size-32 rounded-[2rem] bg-primary/20"
          style={{ animationDelay: "0.6s" }}
        />
        <img
          src={logo}
          alt="Logo Toko Terpadu"
          width={816}
          height={816}
          className="animate-logo-pop relative size-28 rounded-2xl shadow-2xl"
        />
      </div>
      <h1
        className="animate-rise-in mt-6 text-2xl font-extrabold tracking-tight text-foreground"
        style={{ animationDelay: "0.4s" }}
      >
        Toko Terpadu
      </h1>
      <p
        className="animate-rise-in mt-1 text-xs font-medium text-muted-foreground"
        style={{ animationDelay: "0.55s" }}
      >
        Aplikasi Manajemen Harga & Pembukuan Kasbon
      </p>

      <div
        className="animate-rise-in mt-8 h-1 w-24 overflow-hidden rounded-full bg-secondary"
        style={{ animationDelay: "0.7s" }}
      >
        <div className="animate-rise-in h-full w-full origin-left bg-emerald-500 [animation-duration:1.5s]" />
      </div>
    </div>
  );
}

/* ---------- Toast Feedback Component ---------- */
function Toast({ text }: { text: string }) {
  return (
    <div className="animate-soft-fade pointer-events-none fixed bottom-24 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-xs font-bold text-background shadow-2xl border border-border">
      <CheckCircle2 className="size-4 text-emerald-500" />
      {text}
    </div>
  );
}

/* ---------- Main Index Component ---------- */
function Index() {
  const [splash, setSplash] = useState(true);
  const [activeTab, setActiveTab] = useState<TabActive>("dashboard");
  const [theme, setTheme] = useState<ThemeMode>("dark");

  const [barang, setBarang] = useState<Barang[]>([]);
  const [kasbon, setKasbon] = useState<Kasbon[]>([]);
  const [supplier, setSupplier] = useState<PiutangSupplier[]>([]);

  // Open modals triggers from quick actions
  const [openAddBarang, setOpenAddBarang] = useState(false);
  const [openAddKasbon, setOpenAddKasbon] = useState(false);
  const [openAddSupplier, setOpenAddSupplier] = useState(false);

  const [toastText, setToastText] = useState("");

  // Initial Data Load
  useEffect(() => {
    setBarang(loadBarang());
    setKasbon(loadKasbon());
    setSupplier(loadPiutangSupplier());

    const savedTheme = loadTheme();
    setTheme(savedTheme);
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    const timer = setTimeout(() => setSplash(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Theme Switcher Handler
  const handleToggleTheme = () => {
    const nextTheme: ThemeMode = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    saveTheme(nextTheme);
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const showToast = (msg: string) => {
    setToastText(msg);
  };

  useEffect(() => {
    if (!toastText) return;
    const t = setTimeout(() => setToastText(""), 2000);
    return () => clearTimeout(t);
  }, [toastText]);

  // Barang Handlers
  const handleAddBarang = (b: Omit<Barang, "id">) => {
    const newItem: Barang = { id: "b_" + Date.now(), ...b };
    const updated = [newItem, ...barang];
    setBarang(updated);
    saveBarang(updated);
    showToast("Barang baru berhasil ditambahkan!");
  };

  const handleEditBarang = (b: Barang) => {
    const updated = barang.map((x) => (x.id === b.id ? b : x));
    setBarang(updated);
    saveBarang(updated);
    showToast("Data barang diperbarui!");
  };

  const handleDeleteBarang = (id: string) => {
    const updated = barang.filter((x) => x.id !== id);
    setBarang(updated);
    saveBarang(updated);
    showToast("Barang dihapus!");
  };

  const handleStockChange = (id: string, delta: number) => {
    const updated = barang.map((x) => {
      if (x.id === id) {
        const newStok = Math.max(0, x.stok + delta);
        return { ...x, stok: newStok };
      }
      return x;
    });
    setBarang(updated);
    saveBarang(updated);
    showToast("Stok barang diperbarui");
  };

  // Kasbon Handlers
  const handleAddKasbon = (k: { nama: string; nominal: number; noHp?: string }) => {
    const newItem: Kasbon = {
      id: "k_" + Date.now(),
      nama: k.nama,
      noHp: k.noHp,
      nominalAwal: k.nominal,
      sisaKasbon: k.nominal,
      tgl: today().slice(0, 6),
      lunas: false,
      riwayatCicilan: [],
    };
    const updated = [newItem, ...kasbon];
    setKasbon(updated);
    saveKasbon(updated);
    showToast("Kasbon pelanggan berhasil dicatat!");
  };

  const handleAddCicilanKasbon = (id: string, nominalPay: number, catatan?: string) => {
    const updated = kasbon.map((k) => {
      if (k.id === id) {
        const newSisa = Math.max(0, k.sisaKasbon - nominalPay);
        const newCicilan = [
          {
            id: "c_" + Date.now(),
            tgl: today().slice(0, 6),
            nominal: nominalPay,
            catatan,
          },
          ...k.riwayatCicilan,
        ];
        return {
          ...k,
          sisaKasbon: newSisa,
          lunas: newSisa === 0,
          riwayatCicilan: newCicilan,
        };
      }
      return k;
    });
    setKasbon(updated);
    saveKasbon(updated);
    showToast("Pembayaran cicilan kasbon berhasil dicatat!");
  };

  const handleToggleLunasKasbon = (id: string) => {
    const updated = kasbon.map((k) => {
      if (k.id === id) {
        const isLunasNow = !k.lunas;
        return {
          ...k,
          lunas: isLunasNow,
          sisaKasbon: isLunasNow ? 0 : k.nominalAwal,
        };
      }
      return k;
    });
    setKasbon(updated);
    saveKasbon(updated);
    showToast("Status kasbon diperbarui!");
  };

  const handleDeleteKasbon = (id: string) => {
    const updated = kasbon.filter((k) => k.id !== id);
    setKasbon(updated);
    saveKasbon(updated);
    showToast("Kasbon dihapus!");
  };

  // Supplier Handlers
  const handleAddSupplierBill = (s: {
    namaSupplier: string;
    noNota: string;
    nominal: number;
    tglJatuhTempo: string;
  }) => {
    const newItem: PiutangSupplier = {
      id: "s_" + Date.now(),
      namaSupplier: s.namaSupplier,
      noNota: s.noNota,
      nominalAwal: s.nominal,
      sisaTagihan: s.nominal,
      tglNota: today().slice(0, 6),
      tglJatuhTempo: s.tglJatuhTempo,
      lunas: false,
      riwayatBayar: [],
    };
    const updated = [newItem, ...supplier];
    setSupplier(updated);
    savePiutangSupplier(updated);
    showToast("Tagihan supplier berhasil dicatat!");
  };

  const handleAddBayarSupplier = (id: string, nominalPay: number, catatan?: string) => {
    const updated = supplier.map((s) => {
      if (s.id === id) {
        const newSisa = Math.max(0, s.sisaTagihan - nominalPay);
        const newBayar = [
          {
            id: "ps_" + Date.now(),
            tgl: today().slice(0, 6),
            nominal: nominalPay,
            catatan,
          },
          ...s.riwayatBayar,
        ];
        return {
          ...s,
          sisaTagihan: newSisa,
          lunas: newSisa === 0,
          riwayatBayar: newBayar,
        };
      }
      return s;
    });
    setSupplier(updated);
    savePiutangSupplier(updated);
    showToast("Pembayaran tagihan supplier dicatat!");
  };

  const handleToggleLunasSupplier = (id: string) => {
    const updated = supplier.map((s) => {
      if (s.id === id) {
        const isLunasNow = !s.lunas;
        return {
          ...s,
          lunas: isLunasNow,
          sisaTagihan: isLunasNow ? 0 : s.nominalAwal,
        };
      }
      return s;
    });
    setSupplier(updated);
    savePiutangSupplier(updated);
    showToast("Status tagihan supplier diperbarui!");
  };

  const handleDeleteSupplierBill = (id: string) => {
    const updated = supplier.filter((s) => s.id !== id);
    setSupplier(updated);
    savePiutangSupplier(updated);
    showToast("Tagihan supplier dihapus!");
  };

  if (splash) return <Splash />;

  const lowStockCount = barang.filter((b) => b.stok <= b.minStok).length;
  const kasbonBelumCount = kasbon.filter((k) => !k.lunas).length;
  const supplierBelumCount = supplier.filter((s) => !s.lunas).length;

  return (
    <div className="min-h-screen bg-background text-foreground flex justify-center selection:bg-primary/20">
      {/* Mobile view container */}
      <main className="relative w-full max-w-md bg-background min-h-screen border-x border-border/40 shadow-2xl flex flex-col">
        <Header theme={theme} onToggleTheme={handleToggleTheme} />

        <div className="flex-1">
          {activeTab === "dashboard" && (
            <DashboardScreen
              barang={barang}
              kasbon={kasbon}
              supplier={supplier}
              onNavigate={(tab, action) => {
                setActiveTab(tab);
                if (action === "tambah") {
                  if (tab === "katalog") setOpenAddBarang(true);
                  if (tab === "kasbon") setOpenAddKasbon(true);
                  if (tab === "supplier") setOpenAddSupplier(true);
                }
              }}
            />
          )}

          {activeTab === "katalog" && (
            <KatalogScreen
              barang={barang}
              openAdd={openAddBarang}
              setOpenAdd={setOpenAddBarang}
              onAdd={handleAddBarang}
              onEdit={handleEditBarang}
              onDelete={handleDeleteBarang}
              onStockChange={handleStockChange}
            />
          )}

          {activeTab === "kasbon" && (
            <KasbonScreen
              kasbon={kasbon}
              openAdd={openAddKasbon}
              setOpenAdd={setOpenAddKasbon}
              onAddKasbon={handleAddKasbon}
              onAddCicilan={handleAddCicilanKasbon}
              onToggleLunas={handleToggleLunasKasbon}
              onDeleteKasbon={handleDeleteKasbon}
            />
          )}

          {activeTab === "supplier" && (
            <SupplierScreen
              supplier={supplier}
              openAdd={openAddSupplier}
              setOpenAdd={setOpenAddSupplier}
              onAddSupplierBill={handleAddSupplierBill}
              onAddBayarSupplier={handleAddBayarSupplier}
              onToggleLunas={handleToggleLunasSupplier}
              onDeleteSupplierBill={handleDeleteSupplierBill}
            />
          )}
        </div>

        {toastText && <Toast text={toastText} />}

        <BottomNav
          active={activeTab}
          onSelect={setActiveTab}
          kasbonCount={kasbonBelumCount}
          supplierCount={supplierBelumCount}
          lowStockCount={lowStockCount}
        />
      </main>
    </div>
  );
}
