<script lang="ts">
	import {
		AsyncModalLookup,
		formatThousandSeparator,
		type ProdukItem
	} from '#lib/components/form-inputs/index.js';

	const KATEGORI_LIST = [
		'Semua',
		'Perangkat Keras',
		'Lisensi Software',
		'Jaringan & Server',
		'Layanan Cloud'
	] as const;

	let {
		id = 'modal-produk-input',
		selected = null,
		onSelect
	}: {
		id?: string;
		selected?: ProdukItem | null;
		onSelect: (produk: ProdukItem | null) => void;
	} = $props();
</script>

<AsyncModalLookup
	{id}
	endpoint="/api/master-data?type=produk"
	{selected}
	{onSelect}
	categories={KATEGORI_LIST}
	categoryParam="kategori"
	modalTitle="Pencarian Katalog Produk & Barang (Lazy Load API)"
	modalDescription="Pilih barang dari daftar untuk mengisi detail SKU, stok, gudang, spesifikasi, dan harga."
	placeholder="Klik untuk membuka modal pencarian barang (API lazy load)..."
	searchPlaceholder="Cari nama produk, kode SKU, atau lokasi gudang..."
	buttonLabel="Cari Barang"
	entityLabel="barang"
	getCode={(item: ProdukItem) => item.sku}
	getTitle={(item: ProdukItem) => item.nama}
	getDescription={(item: ProdukItem) => item.spesifikasi}
	getBadge={(item: ProdukItem) => item.kategori}
	getMeta={(item: ProdukItem) => `${item.gudang} • Stok: ${item.stok} ${item.satuan}`}
	getRightPrimary={(item: ProdukItem) => `Rp ${formatThousandSeparator(item.harga)}`}
	getRightSecondary={(item: ProdukItem) => `per ${item.satuan}`}
/>
