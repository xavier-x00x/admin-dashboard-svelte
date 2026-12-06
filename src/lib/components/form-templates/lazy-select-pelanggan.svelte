<script lang="ts">
	import { AsyncSelect, type PelangganItem } from '#lib/components/form-inputs/index.js';

	let {
		id = 'select-pelanggan',
		selected = null,
		onSelect
	}: {
		id?: string;
		selected?: PelangganItem | null;
		onSelect: (pelanggan: PelangganItem | null) => void;
	} = $props();
</script>

<AsyncSelect
	{id}
	endpoint="/api/master-data?type=pelanggan"
	{selected}
	{onSelect}
	getLabel={(item: PelangganItem) => item.nama}
	getCode={(item: PelangganItem) => item.kode}
	getBadge={(item: PelangganItem) => item.tier}
	getSubtitle={(item: PelangganItem) => `${item.kode} • ${item.kota} • PIC: ${item.pic}`}
	placeholder="Pilih & cari pelanggan (API lazy load)..."
	searchPlaceholder="Ketik nama PT/CV, kode, kota, atau PIC..."
	entityLabel="pelanggan"
/>
