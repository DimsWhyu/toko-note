export interface Barang {
  id: string;
  nama: string;
  modal: number; // HPP (Harga Modal)
  jual: number; // Harga Jual
  stok: number; // Stok saat ini
  minStok: number; // Threshold peringatan stok menipis
  kategori?: string;
}

export interface CicilanKasbon {
  id: string;
  tgl: string;
  nominal: number;
  catatan?: string;
}

export interface Kasbon {
  id: string;
  nama: string;
  noHp?: string;
  nominalAwal: number;
  sisaKasbon: number;
  tgl: string;
  lunas: boolean;
  riwayatCicilan: CicilanKasbon[];
}

export interface PembayaranSupplier {
  id: string;
  tgl: string;
  nominal: number;
  catatan?: string;
}

export interface PiutangSupplier {
  id: string;
  namaSupplier: string;
  noNota: string; // Nota / Barang masuk
  nominalAwal: number;
  sisaTagihan: number;
  tglNota: string;
  tglJatuhTempo: string;
  lunas: boolean;
  riwayatBayar: PembayaranSupplier[];
}

export type TabActive = "dashboard" | "katalog" | "kasbon" | "supplier";
export type ThemeMode = "dark" | "light";
