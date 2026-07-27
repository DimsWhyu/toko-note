import {
  Wallet,
  Truck,
  TrendingUp,
  AlertTriangle,
  PackagePlus,
  NotebookPen,
  Package,
  Calendar,
  ChevronRight,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  PieChart,
  Pie,
} from "recharts";
import { Barang, Kasbon, PiutangSupplier, TabActive } from "../types/toko";
import { rupiah, today } from "../lib/storage";

interface DashboardScreenProps {
  barang: Barang[];
  kasbon: Kasbon[];
  supplier: PiutangSupplier[];
  onNavigate: (tab: TabActive, action?: string) => void;
}

export function DashboardScreen({
  barang,
  kasbon,
  supplier,
  onNavigate,
}: DashboardScreenProps) {
  const kasbonBelum = kasbon.filter((k) => !k.lunas);
  const totalKasbon = kasbonBelum.reduce((s, k) => s + k.sisaKasbon, 0);

  const supplierBelum = supplier.filter((s) => !s.lunas);
  const totalPiutangSupplier = supplierBelum.reduce((s, item) => s + item.sisaTagihan, 0);

  const lowStockItems = barang.filter((b) => b.stok <= b.minStok);
  const totalEstimasiStok = barang.reduce((s, b) => s + b.stok * b.modal, 0);
  const totalEstimasiJual = barang.reduce((s, b) => s + b.stok * b.jual, 0);
  const totalPotensiUntung = totalEstimasiJual - totalEstimasiStok;

  // Chart data for debts comparison
  const comparisonData = [
    { name: "Kasbon Pelanggan", nominal: totalKasbon, color: "#ef4444" },
    { name: "Hutang Supplier", nominal: totalPiutangSupplier, color: "#f59e0b" },
    { name: "Estimasi Modal Stok", nominal: totalEstimasiStok, color: "#10b981" },
  ];

  // Financial pie summary
  const pieData = [
    { name: "Kasbon Pelanggan", value: totalKasbon, fill: "#ef4444" },
    { name: "Tagihan Supplier", value: totalPiutangSupplier, fill: "#f59e0b" },
  ];

  return (
    <div className="space-y-6 px-4 pb-28 pt-4">
      {/* Header Greeting */}
      <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 p-4 text-white shadow-md">
        <div>
          <p className="text-xs font-medium text-emerald-100 opacity-90">
            Hari ini, {today()}
          </p>
          <h2 className="text-xl font-extrabold tracking-tight">Halo, Juragan Toko! 👋</h2>
          <p className="mt-0.5 text-xs text-emerald-100">
            Arus kas & pembukuan operasional hari ini
          </p>
        </div>
        <div className="flex size-11 items-center justify-center rounded-xl bg-white/10 backdrop-blur">
          <Calendar className="size-6 text-white" />
        </div>
      </div>

      {/* Low Stock Warning Banner */}
      {lowStockItems.length > 0 && (
        <div
          onClick={() => onNavigate("katalog", "stok-menipis")}
          className="flex cursor-pointer items-center justify-between rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-amber-500 shadow-sm transition-all hover:bg-amber-500/20 active:scale-[0.99]"
        >
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-xl bg-amber-500/20">
              <AlertTriangle className="size-5 text-amber-500 animate-bounce" />
            </span>
            <div>
              <p className="text-xs font-bold">Peringatan Stok Menipis!</p>
              <p className="text-[11px] text-muted-foreground">
                {lowStockItems.length} item perlu segera ditambah stoknya.
              </p>
            </div>
          </div>
          <ChevronRight className="size-5 text-amber-500" />
        </div>
      )}

      {/* Main Metric Cards Grid */}
      <div className="grid grid-cols-2 gap-3">
        {/* Kasbon Pelanggan Card */}
        <div
          onClick={() => onNavigate("kasbon")}
          className="group cursor-pointer rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:border-primary/50 hover:shadow-md active:scale-95"
        >
          <div className="flex items-center justify-between">
            <span className="flex size-9 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
              <Wallet className="size-5" />
            </span>
            <span className="rounded-full bg-red-500/10 px-2 py-0.5 text-[10px] font-bold text-red-500">
              {kasbonBelum.length} Orang
            </span>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">Kasbon Pelanggan</p>
          <p className="mt-0.5 text-lg font-bold text-foreground">{rupiah(totalKasbon)}</p>
          <p className="mt-1 text-[11px] font-medium text-red-500 flex items-center gap-1">
            Belum lunas <ChevronRight className="size-3 group-hover:translate-x-0.5 transition-transform" />
          </p>
        </div>

        {/* Tagihan Supplier Card */}
        <div
          onClick={() => onNavigate("supplier")}
          className="group cursor-pointer rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:border-primary/50 hover:shadow-md active:scale-95"
        >
          <div className="flex items-center justify-between">
            <span className="flex size-9 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
              <Truck className="size-5" />
            </span>
            <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-500">
              {supplierBelum.length} Tagihan
            </span>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">Hutang Ke Supplier</p>
          <p className="mt-0.5 text-lg font-bold text-foreground">
            {rupiah(totalPiutangSupplier)}
          </p>
          <p className="mt-1 text-[11px] font-medium text-amber-500 flex items-center gap-1">
            Jadwal pelunasan <ChevronRight className="size-3 group-hover:translate-x-0.5 transition-transform" />
          </p>
        </div>

        {/* Total Item & Margin Card */}
        <div
          onClick={() => onNavigate("katalog")}
          className="group cursor-pointer rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:border-primary/50 hover:shadow-md active:scale-95"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
            <Package className="size-5" />
          </span>
          <p className="mt-3 text-xs text-muted-foreground">Katalog Barang</p>
          <p className="mt-0.5 text-lg font-bold text-foreground">{barang.length} Item</p>
          <p className="mt-1 text-[11px] font-medium text-emerald-500">
            Estimasi Untung {rupiah(totalPotensiUntung)}
          </p>
        </div>

        {/* Modal Stok Card */}
        <div
          onClick={() => onNavigate("katalog")}
          className="group cursor-pointer rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:border-primary/50 hover:shadow-md active:scale-95"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
            <TrendingUp className="size-5" />
          </span>
          <p className="mt-3 text-xs text-muted-foreground">Nilai Modal Stok</p>
          <p className="mt-0.5 text-lg font-bold text-foreground">{rupiah(totalEstimasiStok)}</p>
          <p className="mt-1 text-[11px] font-medium text-blue-500">
            {barang.reduce((s, b) => s + b.stok, 0)} total unit
          </p>
        </div>
      </div>

      {/* Quick Action Buttons */}
      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Aksi Cepat
        </h3>
        <div className="grid grid-cols-3 gap-2.5">
          <button
            onClick={() => onNavigate("katalog", "tambah")}
            className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3 shadow-sm transition-all hover:border-primary active:scale-95"
          >
            <span className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
              <PackagePlus className="size-5" />
            </span>
            <span className="text-[11px] font-semibold text-foreground">Tambah Barang</span>
          </button>

          <button
            onClick={() => onNavigate("kasbon", "tambah")}
            className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3 shadow-sm transition-all hover:border-primary active:scale-95"
          >
            <span className="flex size-11 items-center justify-center rounded-full bg-red-500 text-white shadow-md">
              <NotebookPen className="size-5" />
            </span>
            <span className="text-[11px] font-semibold text-foreground">Catat Kasbon</span>
          </button>

          <button
            onClick={() => onNavigate("supplier", "tambah")}
            className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3 shadow-sm transition-all hover:border-primary active:scale-95"
          >
            <span className="flex size-11 items-center justify-center rounded-full bg-amber-500 text-white shadow-md">
              <Truck className="size-5" />
            </span>
            <span className="text-[11px] font-semibold text-foreground">Hutang Supplier</span>
          </button>
        </div>
      </div>

      {/* Visual Analytics Chart */}
      <div className="rounded-2xl border border-border bg-card p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-foreground">Analitik Keuangan Toko</h3>
            <p className="text-[11px] text-muted-foreground">
              Perbandingan Kasbon Pelanggan vs Tagihan Supplier & Modal
            </p>
          </div>
        </div>

        <div className="h-44 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={comparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip
                formatter={(val: number) => [rupiah(val), "Nominal"]}
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  borderColor: "var(--color-border)",
                  borderRadius: "12px",
                  fontSize: "12px",
                  color: "var(--color-foreground)",
                }}
              />
              <Bar dataKey="nominal" radius={[8, 8, 0, 0]}>
                {comparisonData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {totalKasbon + totalPiutangSupplier > 0 && (
          <div className="flex items-center justify-around border-t border-border pt-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-red-500" />
              <div>
                <p className="text-muted-foreground text-[10px]">Kasbon Pelanggan</p>
                <p className="font-bold">{rupiah(totalKasbon)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-amber-500" />
              <div>
                <p className="text-muted-foreground text-[10px]">Tagihan Supplier</p>
                <p className="font-bold">{rupiah(totalPiutangSupplier)}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Urgent Kasbon List Preview */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Kasbon Pelanggan Belum Lunas
          </h3>
          <button
            onClick={() => onNavigate("kasbon")}
            className="text-xs font-semibold text-primary hover:underline"
          >
            Lihat Semua ({kasbonBelum.length})
          </button>
        </div>

        <div className="rounded-2xl border border-border bg-card divide-y divide-border overflow-hidden shadow-sm">
          {kasbonBelum.slice(0, 3).map((item) => (
            <div
              key={item.id}
              onClick={() => onNavigate("kasbon")}
              className="flex items-center justify-between p-3.5 hover:bg-secondary/50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-red-500/10 text-xs font-bold text-red-500">
                  {item.nama.substring(0, 2).toUpperCase()}
                </span>
                <div>
                  <p className="text-sm font-bold text-foreground">{item.nama}</p>
                  <p className="text-[11px] text-muted-foreground">
                    Dicatat: {item.tgl} • {item.riwayatCicilan.length} cicilan
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-red-500">{rupiah(item.sisaKasbon)}</p>
                <span className="text-[10px] font-semibold text-muted-foreground">
                  Awal: {rupiah(item.nominalAwal)}
                </span>
              </div>
            </div>
          ))}

          {kasbonBelum.length === 0 && (
            <div className="p-6 text-center text-xs text-muted-foreground">
              🎉 Semua kasbon pelanggan sudah lunas!
            </div>
          )}
        </div>
      </div>

      {/* Urgent Supplier Bills Preview */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Tagihan Supplier Jatuh Tempo
          </h3>
          <button
            onClick={() => onNavigate("supplier")}
            className="text-xs font-semibold text-primary hover:underline"
          >
            Lihat Semua ({supplierBelum.length})
          </button>
        </div>

        <div className="rounded-2xl border border-border bg-card divide-y divide-border overflow-hidden shadow-sm">
          {supplierBelum.slice(0, 3).map((item) => (
            <div
              key={item.id}
              onClick={() => onNavigate("supplier")}
              className="flex items-center justify-between p-3.5 hover:bg-secondary/50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-amber-500/10 text-xs font-bold text-amber-500">
                  <Truck className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-foreground">{item.namaSupplier}</p>
                  <p className="text-[11px] text-muted-foreground truncate max-w-[160px]">
                    {item.noNota}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-amber-500">{rupiah(item.sisaTagihan)}</p>
                <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-500">
                  Jatuh Tempo: {item.tglJatuhTempo}
                </span>
              </div>
            </div>
          ))}

          {supplierBelum.length === 0 && (
            <div className="p-6 text-center text-xs text-muted-foreground">
              👍 Tidak ada tagihan supplier yang tertunda.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
