import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import type {
	PelangganItem,
	ProdukItem
} from '#lib/components/form-templates/date-formatting.js';

const PERUSAHAAN_LIST = [
	['PT Nusantara Teknologi Mandiri', 'Jakarta Selatan', 'Andi Pratama', 'Enterprise', 'NET 30'],
	['CV Mitra Niaga Sejahtera', 'Surabaya', 'Siti Aminah', 'Corporate', 'NET 14'],
	['PT Sinar Abadi Logistik', 'Bandung', 'Budi Santoso', 'Enterprise', 'NET 45'],
	['PT Karya Digital Finansial', 'Jakarta Pusat', 'Dewi Anggraini', 'Enterprise', 'NET 30'],
	['PT Agro Makmur Sentosa', 'Medan', 'Rudi Hartono', 'Corporate', 'COD / Tunai'],
	['CV Graha Solusi Informatika', 'Yogyakarta', 'Fajar Nugroho', 'UMKM', 'NET 14'],
	['PT Cakra Buana Energi', 'Balikpapan', 'Hendra Wijaya', 'Enterprise', 'NET 60'],
	['PT Prima Medika Indonesia', 'Semarang', 'Lestari Putri', 'Corporate', 'NET 30'],
	['PT Samudra Ekspres Nusantara', 'Makassar', 'Agus Salim', 'Enterprise', 'NET 30'],
	['CV Kreasi Jaya Packaging', 'Tangerang', 'Rina Kusuma', 'UMKM', 'COD / Tunai'],
	['PT Mega Konstruksi Perkasa', 'Bekasi', 'Darmawan Putra', 'Enterprise', 'NET 45'],
	['PT Bintang Ritel Modern', 'Denpasar', 'Made Mahendra', 'Corporate', 'NET 14'],
	['PT Sentra Pangan Utama', 'Malang', 'Nadia Safitri', 'Corporate', 'NET 30'],
	['PT Astrax Otomasi Industri', 'Cikarang', 'Eko Prasetyo', 'Enterprise', 'NET 45'],
	['CV Delta Media Kreatif', 'Jakarta Barat', 'Tari Wulandari', 'UMKM', 'NET 7'],
	['PT Horizon Cloud Sistem', 'Jakarta Utara', 'Reza Pahlevi', 'Enterprise', 'NET 30'],
	['PT Borneo Tambang Jaya', 'Samarinda', 'Yusuf Maulana', 'Enterprise', 'NET 60'],
	['PT Citra Telekomunikasi Global', 'Depok', 'Ratna Sari', 'Corporate', 'NET 30'],
	['CV Harapan Baru Tekstil', 'Solo', 'Wahyu Hidayat', 'UMKM', 'COD / Tunai'],
	['PT Indo Farmasi Raya', 'Bogor', 'Indah Permata', 'Enterprise', 'NET 30'],
	['PT Garuda Aero Teknik', 'Batam', 'Bagus Setiawan', 'Enterprise', 'NET 45'],
	['PT Pelita Properti Sentosa', 'Palembang', 'Surya Darma', 'Corporate', 'NET 30'],
	['CV Kencana Elektronik', 'Pekanbaru', 'Mila Karmila', 'UMKM', 'NET 14'],
	['PT Orbit Satelit Indonesia', 'Jakarta Timur', 'Dimas Aditya', 'Enterprise', 'NET 30'],
	['PT Cahaya Maritim Perkasa', 'Manado', 'Steven Lengkong', 'Corporate', 'NET 45'],
	['PT Swadaya Retailindo', 'Banjarmasin', 'Hafiz Rahman', 'Corporate', 'NET 14'],
	['CV Karya Mandiri Furniture', 'Jepara', 'Slamet Riyadi', 'UMKM', 'COD / Tunai'],
	['PT Vertex Analitika Data', 'Bandung', 'Clara Wijaya', 'Enterprise', 'NET 30'],
	['PT Dharma Kimia Industri', 'Gresik', 'Taufik Hidayat', 'Enterprise', 'NET 45'],
	['PT Lintas Kargo Udara', 'Tangerang', 'Antonius Budi', 'Corporate', 'NET 30'],
	['CV Harmoni Boga Nusantara', 'Surakarta', 'Fitri Handayani', 'UMKM', 'NET 7'],
	['PT Quantum Infrastruktur IT', 'Jakarta Selatan', 'Kevin Tanoto', 'Enterprise', 'NET 30'],
	['PT Bahtera Energi Terbarukan', 'Lampung', 'Arif Budiman', 'Corporate', 'NET 30'],
	['PT Pilar Arsitektur Modern', 'Surabaya', 'Vina Oktaviani', 'Corporate', 'NET 14'],
	['CV Maju Bersama Distribusi', 'Pontianak', 'Rizky Ramadhan', 'UMKM', 'NET 14'],
	['PT Global Sinergi Manufaktur', 'Karawang', 'Teguh Santoso', 'Enterprise', 'NET 60']
] as const;

const DATA_PELANGGAN: PelangganItem[] = PERUSAHAAN_LIST.map(
	([nama, kota, pic, tier, termin], idx) => {
		const num = idx + 1;
		const padded = String(num).padStart(3, '0');
		return {
			id: `cust-${padded}`,
			kode: `CUST-2026-${padded}`,
			nama,
			tier,
			npwp: `0${(num % 8) + 1}.${340 + num}.${110 + idx}.8-${401 + (num % 90)}.000`,
			pic,
			telepon: `+62 812-${String(3100 + num * 17).slice(0, 4)}-${String(4200 + num * 23).slice(0, 4)}`,
			kota,
			alamat: `Jl. Jend. Sudirman Kav. ${10 + num}, Kawasan Bisnis Terpadu, ${kota}`,
			termin
		};
	}
);

const KATEGORI_PRODUK: ProdukItem['kategori'][] = [
	'Perangkat Keras',
	'Lisensi Software',
	'Jaringan & Server',
	'Layanan Cloud'
];

const PRODUK_BASIS: {
	nama: string;
	kategori: ProdukItem['kategori'];
	satuan: string;
	harga: number;
	gudang: string;
	spesifikasi: string;
}[] = [
	{
		nama: 'Workstation ThinkStation Pro',
		kategori: 'Perangkat Keras',
		satuan: 'Unit',
		harga: 24500000,
		gudang: 'Gudang Jakarta Timur',
		spesifikasi: 'Intel Xeon 16-Core, RAM 64GB ECC, NVMe 2TB'
	},
	{
		nama: 'Monitor UltraWide 34" 4K',
		kategori: 'Perangkat Keras',
		satuan: 'Unit',
		harga: 8750000,
		gudang: 'Gudang Tangerang',
		spesifikasi: 'Panel IPS 3440x1440, 144Hz, USB-C PD 90W'
	},
	{
		nama: 'Laptop Enterprise UltraBook 14',
		kategori: 'Perangkat Keras',
		satuan: 'Unit',
		harga: 18900000,
		gudang: 'Gudang Jakarta Timur',
		spesifikasi: 'Core Ultra 7, RAM 32GB, SSD 1TB, Garansi On-site 3 Thn'
	},
	{
		nama: 'Lisensi ERP Suite Annual (100 Seat)',
		kategori: 'Lisensi Software',
		satuan: 'Paket',
		harga: 45000000,
		gudang: 'Repositori Digital',
		spesifikasi: 'Aktivasi 12 Bulan, Modul Keuangan, HR, dan Inventori'
	},
	{
		nama: 'Endpoint Security Enterprise',
		kategori: 'Lisensi Software',
		satuan: 'Lisensi',
		harga: 650000,
		gudang: 'Repositori Digital',
		spesifikasi: 'Perlindungan EDR, Anti-Ransomware, Konsol Cloud Pusat'
	},
	{
		nama: 'Switch Managed 48-Port PoE+ 10G',
		kategori: 'Jaringan & Server',
		satuan: 'Unit',
		harga: 16200000,
		gudang: 'Gudang Cikarang',
		spesifikasi: '48x Gigabit PoE+, 4x 10G SFP+ Uplink, Layer 3 Managed'
	},
	{
		nama: 'Rack Server 2U Dual Socket',
		kategori: 'Jaringan & Server',
		satuan: 'Unit',
		harga: 68500000,
		gudang: 'Gudang Cikarang',
		spesifikasi: 'Dual EPYC 32-Core, RAM 256GB DDR5, Redundant PSU 1200W'
	},
	{
		nama: 'Cluster Kubernetes Managed Node',
		kategori: 'Layanan Cloud',
		satuan: 'Bulan',
		harga: 12800000,
		gudang: 'Region Jakarta-ID1',
		spesifikasi: '8 vCPU Dedicated, 32GB RAM, Auto-Scaling & SLA 99.99%'
	},
	{
		nama: 'Object Storage Archive 10TB',
		kategori: 'Layanan Cloud',
		satuan: 'Bulan',
		harga: 2950000,
		gudang: 'Region Jakarta-ID1',
		spesifikasi: 'Replikasi Multi-Zona, Enkripsi AES-256, S3 Compatible'
	},
	{
		nama: 'Firewall Next-Gen Appliance',
		kategori: 'Jaringan & Server',
		satuan: 'Unit',
		harga: 29400000,
		gudang: 'Gudang Surabaya',
		spesifikasi: 'Throughput IPSec 12 Gbps, Inspeksi SSL, Dual WAN'
	}
];

const DATA_PRODUK: ProdukItem[] = Array.from({ length: 40 }, (_, idx) => {
	const base = PRODUK_BASIS[idx % PRODUK_BASIS.length];
	const batch = Math.floor(idx / PRODUK_BASIS.length) + 1;
	const num = idx + 1;
	const padded = String(num).padStart(3, '0');
	const seri = batch > 1 ? ` Seri ${String.fromCharCode(64 + batch)}` : '';

	return {
		id: `prod-${padded}`,
		sku: `SKU-${KATEGORI_PRODUK.indexOf(base.kategori) + 1}${padded}`,
		nama: `${base.nama}${seri}`,
		kategori: base.kategori,
		satuan: base.satuan,
		harga: base.harga + (batch - 1) * 750000,
		stok: 4 + ((num * 7) % 85),
		gudang: base.gudang,
		spesifikasi: base.spesifikasi
	};
});

export const GET: RequestHandler = async ({ url }) => {
	const type = url.searchParams.get('type') ?? 'pelanggan';
	const q = (url.searchParams.get('q') ?? '').trim().toLowerCase();
	const kategori = (url.searchParams.get('kategori') ?? '').trim();
	const page = Math.max(1, Number.parseInt(url.searchParams.get('page') ?? '1', 10) || 1);
	const limit = Math.min(
		50,
		Math.max(1, Number.parseInt(url.searchParams.get('limit') ?? '8', 10) || 8)
	);

	await new Promise((resolve) => setTimeout(resolve, 200));

	if (type === 'produk') {
		const filtered = DATA_PRODUK.filter((item) => {
			const matchKategori = !kategori || kategori === 'Semua' || item.kategori === kategori;
			const matchQuery =
				!q ||
				item.nama.toLowerCase().includes(q) ||
				item.sku.toLowerCase().includes(q) ||
				item.kategori.toLowerCase().includes(q) ||
				item.gudang.toLowerCase().includes(q);
			return matchKategori && matchQuery;
		});

		const start = (page - 1) * limit;
		const items = filtered.slice(start, start + limit);
		const hasMore = start + items.length < filtered.length;

		return json({
			items,
			page,
			limit,
			total: filtered.length,
			hasMore
		});
	}

	const filtered = DATA_PELANGGAN.filter((item) => {
		if (!q) return true;
		return (
			item.nama.toLowerCase().includes(q) ||
			item.kode.toLowerCase().includes(q) ||
			item.kota.toLowerCase().includes(q) ||
			item.pic.toLowerCase().includes(q)
		);
	});

	const start = (page - 1) * limit;
	const items = filtered.slice(start, start + limit);
	const hasMore = start + items.length < filtered.length;

	return json({
		items,
		page,
		limit,
		total: filtered.length,
		hasMore
	});
};
