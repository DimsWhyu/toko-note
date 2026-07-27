import { Barang, Kasbon, PiutangSupplier, ThemeMode } from "../types/toko";

export const initialBarang: Barang[] = [
  { id: "b1", nama: "Beras Pandan Wangi 5kg", modal: 62000, jual: 71000, stok: 12, minStok: 5, kategori: "Sembako" },
  { id: "b2", nama: "Minyak Goreng 1L", modal: 15500, jual: 18000, stok: 3, minStok: 5, kategori: "Sembako" },
  { id: "b3", nama: "Gula Pasir 1kg", modal: 14000, jual: 16500, stok: 8, minStok: 5, kategori: "Sembako" },
  { id: "b4", nama: "Kopi Sachet (1 Renceng)", modal: 9500, jual: 12000, stok: 2, minStok: 4, kategori: "Minuman" },
  { id: "b5", nama: "Telur Ayam Ras 1kg", modal: 26000, jual: 29500, stok: 15, minStok: 5, kategori: "Sembako" },
  { id: "b6", nama: "Mie Instan Goreng (1 Dus)", modal: 102000, jual: 115000, stok: 4, minStok: 3, kategori: "Makanan" },
  { id: "b7", nama: "Air Mineral 600ml (1 Dus)", modal: 38000, jual: 48000, stok: 1, minStok: 3, kategori: "Minuman" },
];

export const initialKasbon: Kasbon[] = [
  {
    id: "k1",
    nama: "Bu Sari",
    noHp: "081234567890",
    nominalAwal: 150000,
    sisaKasbon: 100000,
    tgl: "24 Jul",
    lunas: false,
    riwayatCicilan: [
      { id: "c1", tgl: "25 Jul", nominal: 50000, catatan: "Titip ke anak" },
    ],
  },
  {
    id: "k2",
    nama: "Pak Joko",
    noHp: "085712345678",
    nominalAwal: 48000,
    sisaKasbon: 48000,
    tgl: "25 Jul",
    lunas: false,
    riwayatCicilan: [],
  },
  {
    id: "k3",
    nama: "Mbak Rina",
    noHp: "089611223344",
    nominalAwal: 230000,
    sisaKasbon: 130000,
    tgl: "20 Jul",
    lunas: false,
    riwayatCicilan: [
      { id: "c2", tgl: "22 Jul", nominal: 100000, catatan: "Transfer BCA" },
    ],
  },
  {
    id: "k4",
    nama: "Pak Hadi",
    noHp: "081399887766",
    nominalAwal: 60000,
    sisaKasbon: 0,
    tgl: "22 Jul",
    lunas: true,
    riwayatCicilan: [
      { id: "c3", tgl: "26 Jul", nominal: 60000, catatan: "Lunas cash" },
    ],
  },
];

export const initialPiutangSupplier: PiutangSupplier[] = [
  {
    id: "s1",
    namaSupplier: "Agen Sembako Berkah",
    noNota: "INV-2026/07/001 (Beras & Gula)",
    nominalAwal: 1500000,
    sisaTagihan: 800000,
    tglNota: "20 Jul",
    tglJatuhTempo: "28 Jul",
    lunas: false,
    riwayatBayar: [
      { id: "ps1", tgl: "23 Jul", nominal: 700000, catatan: "DP Tunai" },
    ],
  },
  {
    id: "s2",
    namaSupplier: "Distributor Minyak Jaya",
    noNota: "MJ-8819 (Minyak Goreng 10 Karton)",
    nominalAwal: 1850000,
    sisaTagihan: 1850000,
    tglNota: "25 Jul",
    tglJatuhTempo: "30 Jul",
    lunas: false,
    riwayatBayar: [],
  },
  {
    id: "s3",
    namaSupplier: "Grosir Minuman Segar",
    noNota: "GMS-1102 (Air Mineral & Kopi)",
    nominalAwal: 650000,
    sisaTagihan: 0,
    tglNota: "15 Jul",
    tglJatuhTempo: "22 Jul",
    lunas: true,
    riwayatBayar: [
      { id: "ps2", tgl: "21 Jul", nominal: 650000, catatan: "Pelunasan via Transfer" },
    ],
  },
];

const KEYS = {
  BARANG: "toko_barang_v1",
  KASBON: "toko_kasbon_v1",
  SUPPLIER: "toko_supplier_v1",
  THEME: "toko_theme_v1",
};

export function loadBarang(): Barang[] {
  if (typeof window === "undefined") return initialBarang;
  try {
    const saved = localStorage.getItem(KEYS.BARANG);
    return saved ? JSON.parse(saved) : initialBarang;
  } catch {
    return initialBarang;
  }
}

export function saveBarang(data: Barang[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEYS.BARANG, JSON.stringify(data));
  } catch (e) {
    console.error("Failed to save barang", e);
  }
}

export function loadKasbon(): Kasbon[] {
  if (typeof window === "undefined") return initialKasbon;
  try {
    const saved = localStorage.getItem(KEYS.KASBON);
    return saved ? JSON.parse(saved) : initialKasbon;
  } catch {
    return initialKasbon;
  }
}

export function saveKasbon(data: Kasbon[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEYS.KASBON, JSON.stringify(data));
  } catch (e) {
    console.error("Failed to save kasbon", e);
  }
}

export function loadPiutangSupplier(): PiutangSupplier[] {
  if (typeof window === "undefined") return initialPiutangSupplier;
  try {
    const saved = localStorage.getItem(KEYS.SUPPLIER);
    return saved ? JSON.parse(saved) : initialPiutangSupplier;
  } catch {
    return initialPiutangSupplier;
  }
}

export function savePiutangSupplier(data: PiutangSupplier[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEYS.SUPPLIER, JSON.stringify(data));
  } catch (e) {
    console.error("Failed to save supplier data", e);
  }
}

export function loadTheme(): ThemeMode {
  if (typeof window === "undefined") return "dark";
  try {
    const saved = localStorage.getItem(KEYS.THEME) as ThemeMode;
    return saved || "dark";
  } catch {
    return "dark";
  }
}

export function saveTheme(theme: ThemeMode) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEYS.THEME, theme);
  } catch (e) {
    console.error("Failed to save theme", e);
  }
}

export const rupiah = (n: number) => "Rp " + (n || 0).toLocaleString("id-ID");
export const today = () =>
  new Date().toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
