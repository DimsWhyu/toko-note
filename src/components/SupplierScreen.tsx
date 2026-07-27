import { useState, useMemo, useEffect } from "react";
import {
  Search,
  Plus,
  Truck,
  Calendar,
  CheckCircle2,
  Trash2,
  X,
  CreditCard,
  History,
  AlertCircle,
  ArrowDownRight,
  FileText,
} from "lucide-react";
import { PiutangSupplier } from "../types/toko";
import { rupiah, today } from "../lib/storage";

interface SupplierScreenProps {
  supplier: PiutangSupplier[];
  openAdd: boolean;
  setOpenAdd: (open: boolean) => void;
  onAddSupplierBill: (s: {
    namaSupplier: string;
    noNota: string;
    nominal: number;
    tglJatuhTempo: string;
  }) => void;
  onAddBayarSupplier: (id: string, nominal: number, catatan?: string) => void;
  onToggleLunas: (id: string) => void;
  onDeleteSupplierBill: (id: string) => void;
}

export function SupplierScreen({
  supplier,
  openAdd,
  setOpenAdd,
  onAddSupplierBill,
  onAddBayarSupplier,
  onToggleLunas,
  onDeleteSupplierBill,
}: SupplierScreenProps) {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<"belum" | "lunas">("belum");
  const [selectedSupplier, setSelectedSupplier] = useState<PiutangSupplier | null>(null);

  // Forms
  const [addForm, setAddForm] = useState({
    namaSupplier: "",
    noNota: "",
    nominal: "",
    tglJatuhTempo: "",
  });
  const [bayarForm, setBayarForm] = useState({ nominal: "", catatan: "" });

  useEffect(() => {
    if (openAdd) {
      setAddForm({
        namaSupplier: "",
        noNota: "",
        nominal: "",
        tglJatuhTempo: "",
      });
    }
  }, [openAdd]);

  useEffect(() => {
    if (selectedSupplier) {
      const updated = supplier.find((s) => s.id === selectedSupplier.id);
      if (updated) setSelectedSupplier(updated);
    }
  }, [supplier]);

  const filtered = useMemo(() => {
    return supplier.filter((item) => {
      const matchTab = tab === "lunas" ? item.lunas : !item.lunas;
      const matchQ =
        item.namaSupplier.toLowerCase().includes(q.toLowerCase()) ||
        item.noNota.toLowerCase().includes(q.toLowerCase());
      return matchTab && matchQ;
    });
  }, [supplier, tab, q]);

  const totalBelum = supplier.filter((s) => !s.lunas).reduce((sum, item) => sum + item.sisaTagihan, 0);
  const totalLunas = supplier.filter((s) => s.lunas).reduce((sum, item) => sum + item.nominalAwal, 0);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addForm.namaSupplier.trim() || Number(addForm.nominal) <= 0) return;
    onAddSupplierBill({
      namaSupplier: addForm.namaSupplier.trim(),
      noNota: addForm.noNota.trim() || "Nota Barang Masuk",
      nominal: Number(addForm.nominal),
      tglJatuhTempo: addForm.tglJatuhTempo || "30 Jul",
    });
    setOpenAdd(false);
  };

  const handleBayarSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSupplier || Number(bayarForm.nominal) <= 0) return;
    const nominalPay = Math.min(Number(bayarForm.nominal), selectedSupplier.sisaTagihan);
    onAddBayarSupplier(selectedSupplier.id, nominalPay, bayarForm.catatan.trim());
    setBayarForm({ nominal: "", catatan: "" });
  };

  return (
    <div className="space-y-4 px-4 pb-28 pt-4">
      {/* Header Title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-foreground">Buku Piutang Supplier</h2>
          <p className="text-xs text-muted-foreground">
            Catatan tagihan pemasok/agen & jadwal pelunasan barang masuk
          </p>
        </div>
        <button
          onClick={() => setOpenAdd(true)}
          className="flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-amber-600 active:scale-95"
        >
          <Plus className="size-4" strokeWidth={2.5} />
          Catat Tagihan
        </button>
      </div>

      {/* Summary Card */}
      <div className="rounded-2xl border border-border bg-card p-4 shadow-sm flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-muted-foreground">
            Total {tab === "belum" ? "Hutang Supplier Belum Lunas" : "Hutang Supplier Lunas"}
          </p>
          <p
            className={`mt-1 text-xl font-extrabold ${
              tab === "belum" ? "text-amber-500" : "text-emerald-500"
            }`}
          >
            {rupiah(tab === "belum" ? totalBelum : totalLunas)}
          </p>
        </div>
        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-foreground border border-border">
          {filtered.length} Tagihan
        </span>
      </div>

      {/* Search Bar */}
      <div className="relative flex items-center rounded-xl border border-border bg-card px-3.5 py-2.5 shadow-sm focus-within:ring-2 focus-within:ring-primary">
        <Search className="size-4 text-muted-foreground mr-2.5 shrink-0" />
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cari nama supplier / no nota..."
          className="w-full bg-transparent text-xs text-foreground outline-none placeholder:text-muted-foreground"
        />
        {q && (
          <button onClick={() => setQ("")} className="text-muted-foreground hover:text-foreground">
            <X className="size-4" />
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex rounded-xl bg-secondary/80 p-1 border border-border">
        <button
          onClick={() => setTab("belum")}
          className={`flex-1 rounded-lg py-1.5 text-xs font-semibold transition-all ${
            tab === "belum"
              ? "bg-amber-500 text-white shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Belum Lunas ({supplier.filter((s) => !s.lunas).length})
        </button>
        <button
          onClick={() => setTab("lunas")}
          className={`flex-1 rounded-lg py-1.5 text-xs font-semibold transition-all ${
            tab === "lunas"
              ? "bg-emerald-600 text-white shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Sudah Lunas ({supplier.filter((s) => s.lunas).length})
        </button>
      </div>

      {/* Supplier Bills List */}
      <div className="space-y-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedSupplier(item)}
            className="group cursor-pointer rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:border-primary/50 hover:shadow-md active:scale-[0.99]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
                  <Truck className="size-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                    {item.namaSupplier}
                  </h3>
                  <p className="text-[11px] text-muted-foreground truncate max-w-[180px]">
                    {item.noNota}
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-500">
                      <Calendar className="size-3" /> Jatuh Tempo: {item.tglJatuhTempo}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-right shrink-0">
                <p
                  className={`text-base font-extrabold ${
                    item.lunas ? "text-emerald-500" : "text-amber-500"
                  }`}
                >
                  {item.lunas ? "LUNAS" : rupiah(item.sisaTagihan)}
                </p>
                {!item.lunas && (
                  <p className="text-[10px] text-muted-foreground">
                    Total: {rupiah(item.nominalAwal)}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-2.5">
              <span className="text-[11px] font-semibold text-primary flex items-center gap-1">
                <History className="size-3.5" /> Detail & Riwayat Pembayaran
              </span>

              <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => onToggleLunas(item.id)}
                  className={`rounded-xl px-2.5 py-1 text-xs font-semibold transition-all ${
                    item.lunas
                      ? "bg-secondary text-foreground hover:bg-muted"
                      : "bg-emerald-600 text-white hover:bg-emerald-700"
                  }`}
                >
                  {item.lunas ? "Batalkan Lunas" : "Lunasi Langsung"}
                </button>
                <button
                  onClick={() => onDeleteSupplierBill(item.id)}
                  className="flex size-7 items-center justify-center rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500/20"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border p-8 text-center text-xs text-muted-foreground space-y-2">
            <Truck className="mx-auto size-8 text-muted-foreground/50" />
            <p className="font-semibold">
              {tab === "belum"
                ? "Tidak ada tagihan supplier yang tertunda 🎉"
                : "Belum ada tagihan supplier yang lunas"}
            </p>
          </div>
        )}
      </div>

      {/* Add Supplier Bill Sheet Modal */}
      {openAdd && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm animate-soft-fade">
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-3xl border-t border-border bg-card p-5 shadow-2xl animate-sheet-up space-y-4 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-foreground">Catat Tagihan Supplier Baru</h3>
              <button
                onClick={() => setOpenAdd(false)}
                className="flex size-8 items-center justify-center rounded-full bg-secondary text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">
                  Nama Supplier / Pemasok *
                </label>
                <input
                  type="text"
                  required
                  value={addForm.namaSupplier}
                  onChange={(e) => setAddForm({ ...addForm, namaSupplier: e.target.value })}
                  placeholder="Contoh: Agen Sembako Berkah"
                  className="w-full rounded-xl bg-secondary px-3.5 py-2.5 text-xs text-foreground border border-border outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">
                  Nomor Nota / Deskripsi Barang Masuk
                </label>
                <input
                  type="text"
                  value={addForm.noNota}
                  onChange={(e) => setAddForm({ ...addForm, noNota: e.target.value })}
                  placeholder="Contoh: INV-2026/07/002 (Beras & Minyak)"
                  className="w-full rounded-xl bg-secondary px-3.5 py-2.5 text-xs text-foreground border border-border outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Nominal Tagihan (Rp) *
                  </label>
                  <input
                    type="number"
                    required
                    value={addForm.nominal}
                    onChange={(e) => setAddForm({ ...addForm, nominal: e.target.value })}
                    placeholder="1500000"
                    className="w-full rounded-xl bg-secondary px-3.5 py-2.5 text-xs text-foreground border border-border outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Tanggal Jatuh Tempo
                  </label>
                  <input
                    type="text"
                    value={addForm.tglJatuhTempo}
                    onChange={(e) => setAddForm({ ...addForm, tglJatuhTempo: e.target.value })}
                    placeholder="Contoh: 30 Jul"
                    className="w-full rounded-xl bg-secondary px-3.5 py-2.5 text-xs text-foreground border border-border outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={!addForm.namaSupplier.trim() || Number(addForm.nominal) <= 0}
                  className="w-full rounded-xl bg-amber-500 py-3 text-xs font-bold text-white shadow-md transition-all hover:bg-amber-600 active:scale-95 disabled:opacity-40"
                >
                  Simpan Tagihan Supplier
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail Tagihan Supplier & Riwayat Cicilan Sheet Modal */}
      {selectedSupplier && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm animate-soft-fade">
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-3xl border-t border-border bg-card p-5 shadow-2xl animate-sheet-up space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-foreground">
                  {selectedSupplier.namaSupplier}
                </h3>
                <p className="text-xs text-muted-foreground">{selectedSupplier.noNota}</p>
              </div>
              <button
                onClick={() => setSelectedSupplier(null)}
                className="flex size-8 items-center justify-center rounded-full bg-secondary text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Total Balance Card */}
            <div className="rounded-2xl bg-secondary p-4 border border-border flex justify-between items-center">
              <div>
                <p className="text-[11px] text-muted-foreground">Sisa Hutang Ke Supplier</p>
                <p
                  className={`text-xl font-extrabold ${
                    selectedSupplier.lunas ? "text-emerald-500" : "text-amber-500"
                  }`}
                >
                  {selectedSupplier.lunas ? "LUNAS (Rp 0)" : rupiah(selectedSupplier.sisaTagihan)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-muted-foreground">Jatuh Tempo</p>
                <p className="text-xs font-bold text-foreground">{selectedSupplier.tglJatuhTempo}</p>
              </div>
            </div>

            {/* Form Bayar Tagihan (If not fully paid) */}
            {!selectedSupplier.lunas && (
              <form
                onSubmit={handleBayarSubmit}
                className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-3.5 space-y-2.5"
              >
                <h4 className="text-xs font-bold text-amber-500 flex items-center gap-1.5">
                  <CreditCard className="size-4" /> Bayar Tagihan Supplier / Cicilan
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    required
                    value={bayarForm.nominal}
                    onChange={(e) => setBayarForm({ ...bayarForm, nominal: e.target.value })}
                    placeholder={`Nominal (Maks: ${selectedSupplier.sisaTagihan})`}
                    className="w-full rounded-xl bg-card px-3 py-2 text-xs text-foreground border border-border outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  <input
                    type="text"
                    value={bayarForm.catatan}
                    onChange={(e) => setBayarForm({ ...bayarForm, catatan: e.target.value })}
                    placeholder="Catatan (DP/Transfer)"
                    className="w-full rounded-xl bg-card px-3 py-2 text-xs text-foreground border border-border outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <button
                  type="submit"
                  disabled={Number(bayarForm.nominal) <= 0}
                  className="w-full rounded-xl bg-amber-500 py-2 text-xs font-bold text-white shadow-sm hover:bg-amber-600 active:scale-95 disabled:opacity-40"
                >
                  + Catat Pembayaran Tagihan
                </button>
              </form>
            )}

            {/* Riwayat Bayar Timeline */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                Riwayat Pembayaran Ke Supplier ({selectedSupplier.riwayatBayar.length})
              </h4>

              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {selectedSupplier.riwayatBayar.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between rounded-xl bg-secondary/60 p-3 border border-border/60 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <ArrowDownRight className="size-4 text-emerald-500 shrink-0" />
                      <div>
                        <p className="font-bold text-foreground">{rupiah(p.nominal)}</p>
                        <p className="text-[10px] text-muted-foreground">
                          {p.catatan || "Pembayaran tagihan"}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-muted-foreground">{p.tgl}</span>
                  </div>
                ))}

                {selectedSupplier.riwayatBayar.length === 0 && (
                  <p className="py-4 text-center text-xs text-muted-foreground">
                    Belum ada riwayat pembayaran ke supplier.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
