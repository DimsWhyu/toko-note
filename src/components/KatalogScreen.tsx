import { useState, useMemo, useEffect } from "react";
import {
  Search,
  Plus,
  ShoppingBasket,
  Pencil,
  Trash2,
  AlertTriangle,
  X,
  Minus,
  CheckCircle2,
} from "lucide-react";
import { Barang } from "../types/toko";
import { rupiah } from "../lib/storage";

interface KatalogScreenProps {
  barang: Barang[];
  openAdd: boolean;
  setOpenAdd: (open: boolean) => void;
  onAdd: (b: Omit<Barang, "id">) => void;
  onEdit: (b: Barang) => void;
  onDelete: (id: string) => void;
  onStockChange: (id: string, delta: number) => void;
}

export function KatalogScreen({
  barang,
  openAdd,
  setOpenAdd,
  onAdd,
  onEdit,
  onDelete,
  onStockChange,
}: KatalogScreenProps) {
  const [q, setQ] = useState("");
  const [filterTab, setFilterTab] = useState<"semua" | "menipis">("semua");
  const [editItem, setEditItem] = useState<Barang | null>(null);

  const [form, setForm] = useState({
    nama: "",
    modal: "",
    jual: "",
    stok: "10",
    minStok: "5",
    kategori: "Sembako",
  });

  useEffect(() => {
    if (openAdd) {
      setForm({
        nama: "",
        modal: "",
        jual: "",
        stok: "10",
        minStok: "5",
        kategori: "Sembako",
      });
    }
  }, [openAdd]);

  useEffect(() => {
    if (editItem) {
      setForm({
        nama: editItem.nama,
        modal: String(editItem.modal),
        jual: String(editItem.jual),
        stok: String(editItem.stok),
        minStok: String(editItem.minStok),
        kategori: editItem.kategori || "Sembako",
      });
    }
  }, [editItem]);

  const filteredBarang = useMemo(() => {
    return barang.filter((item) => {
      const matchQ = item.nama.toLowerCase().includes(q.toLowerCase());
      const matchMenipis = filterTab === "menipis" ? item.stok <= item.minStok : true;
      return matchQ && matchMenipis;
    });
  }, [barang, q, filterTab]);

  const isValid =
    form.nama.trim().length > 0 &&
    Number(form.modal) > 0 &&
    Number(form.jual) > 0 &&
    Number(form.stok) >= 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    const payload = {
      nama: form.nama.trim(),
      modal: Number(form.modal),
      jual: Number(form.jual),
      stok: Number(form.stok),
      minStok: Number(form.minStok) || 5,
      kategori: form.kategori,
    };

    if (editItem) {
      onEdit({ ...editItem, ...payload });
      setEditItem(null);
    } else {
      onAdd(payload);
      setOpenAdd(false);
    }
  };

  const lowCount = barang.filter((b) => b.stok <= b.minStok).length;

  return (
    <div className="space-y-4 px-4 pb-28 pt-4">
      {/* Header Title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-foreground">Katalog Barang</h2>
          <p className="text-xs text-muted-foreground">
            Daftar harga modal (HPP), harga jual, & kontrol stok
          </p>
        </div>
        <button
          onClick={() => setOpenAdd(true)}
          className="flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-bold text-primary-foreground shadow-sm transition-all hover:opacity-90 active:scale-95"
        >
          <Plus className="size-4" strokeWidth={2.5} />
          Tambah Barang
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative flex items-center rounded-xl border border-border bg-card px-3.5 py-2.5 shadow-sm focus-within:ring-2 focus-within:ring-primary">
        <Search className="size-4 text-muted-foreground mr-2.5 shrink-0" />
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cari nama barang..."
          className="w-full bg-transparent text-xs text-foreground outline-none placeholder:text-muted-foreground"
        />
        {q && (
          <button onClick={() => setQ("")} className="text-muted-foreground hover:text-foreground">
            <X className="size-4" />
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 rounded-xl bg-secondary/80 p-1 border border-border">
        <button
          onClick={() => setFilterTab("semua")}
          className={`flex-1 rounded-lg py-1.5 text-xs font-semibold transition-all ${
            filterTab === "semua"
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Semua Barang ({barang.length})
        </button>
        <button
          onClick={() => setFilterTab("menipis")}
          className={`flex-1 flex items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-semibold transition-all ${
            filterTab === "menipis"
              ? "bg-amber-500 text-white shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <AlertTriangle className="size-3.5" />
          Stok Menipis ({lowCount})
        </button>
      </div>

      {/* Product Cards List */}
      <div className="space-y-3">
        {filteredBarang.map((item) => {
          const untung = item.jual - item.modal;
          const marginPercent = Math.round((untung / item.modal) * 100);
          const isLowStock = item.stok <= item.minStok;

          return (
            <div
              key={item.id}
              className={`relative rounded-2xl border bg-card p-4 shadow-sm transition-all hover:shadow-md ${
                isLowStock ? "border-amber-500/50 bg-amber-500/[0.03]" : "border-border"
              }`}
            >
              {isLowStock && (
                <div className="mb-2 inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-500">
                  <AlertTriangle className="size-3" />
                  Stok Menipis! (Sisa {item.stok})
                </div>
              )}

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <ShoppingBasket className="size-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-bold text-foreground">{item.nama}</h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                      <span className="text-muted-foreground">
                        Modal: <strong className="text-foreground">{rupiah(item.modal)}</strong>
                      </span>
                      <span className="text-emerald-500 font-semibold">
                        Untung: {rupiah(untung)} ({marginPercent}%)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <p className="text-base font-extrabold text-primary">{rupiah(item.jual)}</p>
                  <p className="text-[11px] text-muted-foreground">Harga Jual</p>
                </div>
              </div>

              {/* Stock Control & Actions Footer */}
              <div className="mt-3.5 flex items-center justify-between border-t border-border/60 pt-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-muted-foreground">Stok:</span>
                  <div className="flex items-center rounded-xl bg-secondary border border-border">
                    <button
                      onClick={() => onStockChange(item.id, -1)}
                      title="Kurangi Stok"
                      disabled={item.stok <= 0}
                      className="flex size-7 items-center justify-center rounded-l-xl text-foreground hover:bg-muted active:scale-95 disabled:opacity-40"
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span className="px-2 text-xs font-bold text-foreground min-w-[28px] text-center">
                      {item.stok}
                    </span>
                    <button
                      onClick={() => onStockChange(item.id, 1)}
                      title="Tambah Stok"
                      className="flex size-7 items-center justify-center rounded-r-xl text-foreground hover:bg-muted active:scale-95"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setEditItem(item)}
                    aria-label="Edit Barang"
                    title="Ubah Barang"
                    className="flex size-8 items-center justify-center rounded-xl bg-secondary text-secondary-foreground hover:bg-muted active:scale-95"
                  >
                    <Pencil className="size-3.5" />
                  </button>
                  <button
                    onClick={() => onDelete(item.id)}
                    aria-label="Hapus Barang"
                    title="Hapus Barang"
                    className="flex size-8 items-center justify-center rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500/20 active:scale-95"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {filteredBarang.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border p-8 text-center text-xs text-muted-foreground space-y-2">
            <ShoppingBasket className="mx-auto size-8 text-muted-foreground/50" />
            <p className="font-semibold">Barang tidak ditemukan</p>
            <p className="text-[11px]">Coba cari dengan kata kunci lain atau tambah barang baru.</p>
          </div>
        )}
      </div>

      {/* Add / Edit Sheet Modal */}
      {(openAdd || editItem) && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm animate-soft-fade">
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-3xl border-t border-border bg-card p-5 shadow-2xl animate-sheet-up space-y-4 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-foreground">
                {editItem ? "Ubah Data Barang" : "Tambah Barang Baru"}
              </h3>
              <button
                onClick={() => {
                  setOpenAdd(false);
                  setEditItem(null);
                }}
                className="flex size-8 items-center justify-center rounded-full bg-secondary text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">
                  Nama Barang / Produk *
                </label>
                <input
                  type="text"
                  required
                  value={form.nama}
                  onChange={(e) => setForm({ ...form, nama: e.target.value })}
                  placeholder="Contoh: Beras Pandan Wangi 5kg"
                  className="w-full rounded-xl bg-secondary px-3.5 py-2.5 text-xs text-foreground border border-border outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Harga Modal (HPP) *
                  </label>
                  <input
                    type="number"
                    required
                    value={form.modal}
                    onChange={(e) => setForm({ ...form, modal: e.target.value })}
                    placeholder="62000"
                    className="w-full rounded-xl bg-secondary px-3.5 py-2.5 text-xs text-foreground border border-border outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Harga Jual *
                  </label>
                  <input
                    type="number"
                    required
                    value={form.jual}
                    onChange={(e) => setForm({ ...form, jual: e.target.value })}
                    placeholder="71000"
                    className="w-full rounded-xl bg-secondary px-3.5 py-2.5 text-xs text-foreground border border-border outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {Number(form.modal) > 0 && Number(form.jual) > 0 && (
                <div className="rounded-xl bg-emerald-500/10 p-2.5 text-xs text-emerald-500 font-semibold flex items-center justify-between">
                  <span>Margin Untung Per Unit:</span>
                  <span>{rupiah(Number(form.jual) - Number(form.modal))}</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Stok Saat Ini *
                  </label>
                  <input
                    type="number"
                    required
                    value={form.stok}
                    onChange={(e) => setForm({ ...form, stok: e.target.value })}
                    placeholder="10"
                    className="w-full rounded-xl bg-secondary px-3.5 py-2.5 text-xs text-foreground border border-border outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Batas Peringatan Stok
                  </label>
                  <input
                    type="number"
                    value={form.minStok}
                    onChange={(e) => setForm({ ...form, minStok: e.target.value })}
                    placeholder="5"
                    className="w-full rounded-xl bg-secondary px-3.5 py-2.5 text-xs text-foreground border border-border outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={!isValid}
                  className="w-full rounded-xl bg-primary py-3 text-xs font-bold text-primary-foreground shadow-md transition-all hover:opacity-90 active:scale-95 disabled:opacity-40"
                >
                  {editItem ? "Simpan Perubahan" : "Simpan Barang Baru"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
