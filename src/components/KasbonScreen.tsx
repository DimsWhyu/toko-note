import { useState, useMemo, useEffect } from "react";
import {
  Search,
  Plus,
  BookUser,
  CheckCircle2,
  Trash2,
  X,
  CreditCard,
  History,
  Phone,
  ArrowDownRight,
  UserCheck,
} from "lucide-react";
import { Kasbon } from "../types/toko";
import { rupiah, today } from "../lib/storage";

interface KasbonScreenProps {
  kasbon: Kasbon[];
  openAdd: boolean;
  setOpenAdd: (open: boolean) => void;
  onAddKasbon: (k: { nama: string; nominal: number; noHp?: string }) => void;
  onAddCicilan: (id: string, nominal: number, catatan?: string) => void;
  onToggleLunas: (id: string) => void;
  onDeleteKasbon: (id: string) => void;
}

export function KasbonScreen({
  kasbon,
  openAdd,
  setOpenAdd,
  onAddKasbon,
  onAddCicilan,
  onToggleLunas,
  onDeleteKasbon,
}: KasbonScreenProps) {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<"belum" | "lunas">("belum");
  const [selectedKasbon, setSelectedKasbon] = useState<Kasbon | null>(null);

  // Forms
  const [addForm, setAddForm] = useState({ nama: "", nominal: "", noHp: "" });
  const [cicilanForm, setCicilanForm] = useState({ nominal: "", catatan: "" });

  useEffect(() => {
    if (openAdd) {
      setAddForm({ nama: "", nominal: "", noHp: "" });
    }
  }, [openAdd]);

  // Keep selectedKasbon updated when kasbon array changes
  useEffect(() => {
    if (selectedKasbon) {
      const updated = kasbon.find((k) => k.id === selectedKasbon.id);
      if (updated) setSelectedKasbon(updated);
    }
  }, [kasbon]);

  const filtered = useMemo(() => {
    return kasbon.filter((k) => {
      const matchTab = tab === "lunas" ? k.lunas : !k.lunas;
      const matchQ =
        k.nama.toLowerCase().includes(q.toLowerCase()) ||
        (k.noHp && k.noHp.includes(q));
      return matchTab && matchQ;
    });
  }, [kasbon, tab, q]);

  const totalBelum = kasbon.filter((k) => !k.lunas).reduce((s, k) => s + k.sisaKasbon, 0);
  const totalLunas = kasbon.filter((k) => k.lunas).reduce((s, k) => s + k.nominalAwal, 0);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addForm.nama.trim() || Number(addForm.nominal) <= 0) return;
    onAddKasbon({
      nama: addForm.nama.trim(),
      nominal: Number(addForm.nominal),
      noHp: addForm.noHp.trim() || undefined,
    });
    setOpenAdd(false);
  };

  const handleCicilanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedKasbon || Number(cicilanForm.nominal) <= 0) return;
    const nominalPay = Math.min(Number(cicilanForm.nominal), selectedKasbon.sisaKasbon);
    onAddCicilan(selectedKasbon.id, nominalPay, cicilanForm.catatan.trim());
    setCicilanForm({ nominal: "", catatan: "" });
  };

  return (
    <div className="space-y-4 px-4 pb-28 pt-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-foreground">Buku Kasbon</h2>
          <p className="text-xs text-muted-foreground">
            Pencatatan hutang pelanggan & riwayat pembayaran cicilan
          </p>
        </div>
        <button
          onClick={() => setOpenAdd(true)}
          className="flex items-center gap-1.5 rounded-xl bg-red-500 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-red-600 active:scale-95"
        >
          <Plus className="size-4" strokeWidth={2.5} />
          Catat Kasbon
        </button>
      </div>

      {/* Summary Card */}
      <div className="rounded-2xl border border-border bg-card p-4 shadow-sm flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-muted-foreground">
            Total {tab === "belum" ? "Kasbon Belum Lunas" : "Kasbon Sudah Lunas"}
          </p>
          <p
            className={`mt-1 text-xl font-extrabold ${
              tab === "belum" ? "text-red-500" : "text-emerald-500"
            }`}
          >
            {rupiah(tab === "belum" ? totalBelum : totalLunas)}
          </p>
        </div>
        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-foreground border border-border">
          {filtered.length} Orang
        </span>
      </div>

      {/* Search Bar */}
      <div className="relative flex items-center rounded-xl border border-border bg-card px-3.5 py-2.5 shadow-sm focus-within:ring-2 focus-within:ring-primary">
        <Search className="size-4 text-muted-foreground mr-2.5 shrink-0" />
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cari nama pelanggan / no HP..."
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
              ? "bg-red-500 text-white shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Belum Lunas ({kasbon.filter((k) => !k.lunas).length})
        </button>
        <button
          onClick={() => setTab("lunas")}
          className={`flex-1 rounded-lg py-1.5 text-xs font-semibold transition-all ${
            tab === "lunas"
              ? "bg-emerald-600 text-white shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Sudah Lunas ({kasbon.filter((k) => k.lunas).length})
        </button>
      </div>

      {/* Customer List */}
      <div className="space-y-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedKasbon(item)}
            className="group cursor-pointer rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:border-primary/50 hover:shadow-md active:scale-[0.99]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-xs font-bold text-red-500 border border-red-500/20">
                  {item.nama.substring(0, 2).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                    {item.nama}
                  </h3>
                  {item.noHp && (
                    <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                      <Phone className="size-3" /> {item.noHp}
                    </p>
                  )}
                  <p className="text-[11px] text-muted-foreground">
                    Dicatat: {item.tgl} • {item.riwayatCicilan.length} kali cicilan
                  </p>
                </div>
              </div>

              <div className="text-right shrink-0">
                <p
                  className={`text-base font-extrabold ${
                    item.lunas ? "text-emerald-500" : "text-red-500"
                  }`}
                >
                  {item.lunas ? "LUNAS" : rupiah(item.sisaKasbon)}
                </p>
                {!item.lunas && (
                  <p className="text-[10px] text-muted-foreground">
                    Awal: {rupiah(item.nominalAwal)}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-2.5">
              <span className="text-[11px] font-semibold text-primary flex items-center gap-1">
                <History className="size-3.5" /> Lihat Detail & Riwayat Cicilan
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
                  onClick={() => onDeleteKasbon(item.id)}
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
            <BookUser className="mx-auto size-8 text-muted-foreground/50" />
            <p className="font-semibold">
              {tab === "belum" ? "Tidak ada kasbon berjalan 🎉" : "Belum ada kasbon lunas"}
            </p>
          </div>
        )}
      </div>

      {/* Add Kasbon Sheet Modal */}
      {openAdd && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm animate-soft-fade">
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-3xl border-t border-border bg-card p-5 shadow-2xl animate-sheet-up space-y-4 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-foreground">Catat Kasbon Pelanggan Baru</h3>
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
                  Nama Pelanggan *
                </label>
                <input
                  type="text"
                  required
                  value={addForm.nama}
                  onChange={(e) => setAddForm({ ...addForm, nama: e.target.value })}
                  placeholder="Contoh: Bu Sari"
                  className="w-full rounded-xl bg-secondary px-3.5 py-2.5 text-xs text-foreground border border-border outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">
                  Nominal Kasbon / Hutang (Rp) *
                </label>
                <input
                  type="number"
                  required
                  value={addForm.nominal}
                  onChange={(e) => setAddForm({ ...addForm, nominal: e.target.value })}
                  placeholder="50000"
                  className="w-full rounded-xl bg-secondary px-3.5 py-2.5 text-xs text-foreground border border-border outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">
                  Nomor Telepon / WhatsApp (Opsional)
                </label>
                <input
                  type="tel"
                  value={addForm.noHp}
                  onChange={(e) => setAddForm({ ...addForm, noHp: e.target.value })}
                  placeholder="081234567890"
                  className="w-full rounded-xl bg-secondary px-3.5 py-2.5 text-xs text-foreground border border-border outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={!addForm.nama.trim() || Number(addForm.nominal) <= 0}
                  className="w-full rounded-xl bg-red-500 py-3 text-xs font-bold text-white shadow-md transition-all hover:bg-red-600 active:scale-95 disabled:opacity-40"
                >
                  Simpan Catatan Kasbon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail Kasbon & Riwayat Cicilan Sheet Modal */}
      {selectedKasbon && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm animate-soft-fade">
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-3xl border-t border-border bg-card p-5 shadow-2xl animate-sheet-up space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-foreground">{selectedKasbon.nama}</h3>
                <p className="text-xs text-muted-foreground">
                  Detail Hutang & Riwayat Pembayaran Cicilan
                </p>
              </div>
              <button
                onClick={() => setSelectedKasbon(null)}
                className="flex size-8 items-center justify-center rounded-full bg-secondary text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Total Balance Card */}
            <div className="rounded-2xl bg-secondary p-4 border border-border flex justify-between items-center">
              <div>
                <p className="text-[11px] text-muted-foreground">Sisa Kasbon Belum Bayar</p>
                <p
                  className={`text-xl font-extrabold ${
                    selectedKasbon.lunas ? "text-emerald-500" : "text-red-500"
                  }`}
                >
                  {selectedKasbon.lunas ? "LUNAS (Rp 0)" : rupiah(selectedKasbon.sisaKasbon)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-muted-foreground">Total Hutang Awal</p>
                <p className="text-sm font-bold text-foreground">
                  {rupiah(selectedKasbon.nominalAwal)}
                </p>
              </div>
            </div>

            {/* Form Bayar Cicilan (If not fully paid) */}
            {!selectedKasbon.lunas && (
              <form
                onSubmit={handleCicilanSubmit}
                className="rounded-2xl border border-primary/30 bg-primary/5 p-3.5 space-y-2.5"
              >
                <h4 className="text-xs font-bold text-primary flex items-center gap-1.5">
                  <CreditCard className="size-4" /> Bayar Cicilan / Angsuran
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    required
                    value={cicilanForm.nominal}
                    onChange={(e) => setCicilanForm({ ...cicilanForm, nominal: e.target.value })}
                    placeholder={`Nominal (Maks: ${selectedKasbon.sisaKasbon})`}
                    className="w-full rounded-xl bg-card px-3 py-2 text-xs text-foreground border border-border outline-none focus:ring-2 focus:ring-primary"
                  />
                  <input
                    type="text"
                    value={cicilanForm.catatan}
                    onChange={(e) => setCicilanForm({ ...cicilanForm, catatan: e.target.value })}
                    placeholder="Catatan (opsional)"
                    className="w-full rounded-xl bg-card px-3 py-2 text-xs text-foreground border border-border outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <button
                  type="submit"
                  disabled={Number(cicilanForm.nominal) <= 0}
                  className="w-full rounded-xl bg-primary py-2 text-xs font-bold text-primary-foreground shadow-sm hover:opacity-90 active:scale-95 disabled:opacity-40"
                >
                  + Catat Pembayaran Cicilan
                </button>
              </form>
            )}

            {/* Riwayat Cicilan Timeline */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                Riwayat Cicilan ({selectedKasbon.riwayatCicilan.length})
              </h4>

              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {selectedKasbon.riwayatCicilan.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between rounded-xl bg-secondary/60 p-3 border border-border/60 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <ArrowDownRight className="size-4 text-emerald-500 shrink-0" />
                      <div>
                        <p className="font-bold text-foreground">{rupiah(c.nominal)}</p>
                        <p className="text-[10px] text-muted-foreground">
                          {c.catatan || "Pembayaran cicilan"}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-muted-foreground">{c.tgl}</span>
                  </div>
                ))}

                {selectedKasbon.riwayatCicilan.length === 0 && (
                  <p className="py-4 text-center text-xs text-muted-foreground">
                    Belum ada riwayat cicilan tercatat.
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
