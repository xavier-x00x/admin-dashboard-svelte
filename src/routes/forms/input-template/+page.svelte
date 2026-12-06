<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Label } from '#lib/components/ui/label/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import LazySelectPelanggan from '#lib/components/form-templates/lazy-select-pelanggan.svelte';
	import ModalLookupProduk from '#lib/components/form-templates/modal-lookup-produk.svelte';
	import DateInputsSection from '#lib/components/form-templates/date-inputs-section.svelte';
	import {
		NativeSelect,
		CurrencyInput,
		type PelangganItem,
		type ProdukItem,
		type DateFormatOption,
		type DateMaskFormat,
		formatDateCustom,
		formatDateTimeCustom,
		formatThousandSeparator,
		angkaKeTerbilang
	} from '#lib/components/form-inputs/index.js';
	import {
		FileText,
		Hash,
		Mail,
		RotateCcw,
		Send,
		CheckCircle2,
		Copy,
		Check
	} from '@lucide/svelte';

	// 1. State Input Biasa
	let nomorReferensi = $state('REQ-2026-0048');
	let judulPengajuan = $state('Pengadaan Infrastruktur & Lisensi Tahunan');
	let emailKontak = $state('procurement@enterprise.id');
	let catatanTambahan = $state(
		'Mohon kirimkan penawaran resmi beserta estimasi jadwal pengiriman.'
	);

	// 2. State Input Select Biasa
	let departemen = $state('Teknologi Informasi (IT)');
	let metodePembayaran = $state('Transfer Bank (Virtual Account)');
	let prioritas = $state('Tinggi');

	const daftarDepartemen = [
		'Teknologi Informasi (IT)',
		'Keuangan & Akuntansi',
		'Operasional & Logistik',
		'Pemasaran & Penjualan',
		'Sumber Daya Manusia (HR)'
	];

	const daftarMetode = [
		'Transfer Bank (Virtual Account)',
		'Invoice Termin Korporat',
		'Kartu Kredit Korporat',
		'Giro / Cek Perusahaan'
	];

	const daftarPrioritas = ['Rendah', 'Normal', 'Tinggi', 'Mendesak (Urgent)'];

	// 3. State Input Select Search API Lazy Load (Pelanggan)
	let selectedPelanggan = $state<PelangganItem | null>(null);
	let pelangganKode = $state('');
	let pelangganInfo = $state('');
	let pelangganPic = $state('');
	let pelangganTermin = $state('');
	let pelangganAlamat = $state('');
	let lazySelectCompact = $state(true);

	function handleSelectPelanggan(item: PelangganItem | null) {
		selectedPelanggan = item;
		if (item) {
			pelangganKode = item.kode;
			pelangganInfo = `${item.tier} • NPWP: ${item.npwp}`;
			pelangganPic = `${item.pic} (${item.telepon})`;
			pelangganTermin = item.termin;
			pelangganAlamat = item.alamat;
		} else {
			pelangganKode = '';
			pelangganInfo = '';
			pelangganPic = '';
			pelangganTermin = '';
			pelangganAlamat = '';
		}
	}

	// 4. State Input Currency (Format Angka)
	let currencyCode = $state<'IDR' | 'USD'>('IDR');
	let nominalRaw = $state<number>(24500000);
	const currencyLocale = $derived(currencyCode === 'IDR' ? 'id-ID' : 'en-US');
	const nominalFormatted = $derived(formatThousandSeparator(nominalRaw, currencyLocale));
	const terbilangTeks = $derived(
		angkaKeTerbilang(nominalRaw, currencyCode === 'IDR' ? 'rupiah' : 'dolar AS')
	);

	const daftarMataUang = [
		{ value: 'IDR', label: 'IDR (Rp)' },
		{ value: 'USD', label: 'USD ($)' }
	] as const;

	const presetNominal = [
		{ label: '1 Juta', value: 1_000_000 },
		{ label: '10 Juta', value: 10_000_000 },
		{ label: '50 Juta', value: 50_000_000 },
		{ label: '100 Juta', value: 100_000_000 }
	];

	// 5, 6, 7. State Tanggal, Rentang Tanggal, Tanggal-Waktu
	let singleDate = $state<Date | null>(new Date(2026, 10, 15));
	let singleFormat = $state<DateFormatOption>('DD/MM/YYYY');
	let maskedDate = $state<Date | null>(new Date(2026, 10, 15));
	let maskedFormat = $state<DateMaskFormat>('DD/MM/YYYY');

	let rangeStart = $state<Date | null>(new Date(2026, 10, 10));
	let rangeEnd = $state<Date | null>(new Date(2026, 10, 18));
	let rangeFormat = $state<DateFormatOption>('DD MMM YYYY');

	let dateTimeDate = $state<Date | null>(new Date(2026, 10, 15));
	let dateTimeHours = $state<number>(14);
	let dateTimeMinutes = $state<number>(30);
	let dateTimeFormat = $state<DateFormatOption>('DD/MM/YYYY');

	// 8. State Input Click Modal Search API Lazy Load (Produk)
	let selectedProduk = $state<ProdukItem | null>(null);
	let produkSku = $state('');
	let produkKategoriSatuan = $state('');
	let produkStok = $state('');
	let produkGudang = $state('');
	let produkSpesifikasi = $state('');

	function handleSelectProduk(item: ProdukItem | null) {
		selectedProduk = item;
		if (item) {
			produkSku = item.sku;
			produkKategoriSatuan = `${item.kategori} • Satuan: ${item.satuan}`;
			produkStok = `${item.stok} ${item.satuan} tersedia`;
			produkGudang = item.gudang;
			produkSpesifikasi = item.spesifikasi;
			// Sinkronkan harga produk ke Input Currency (jika IDR)
			currencyCode = 'IDR';
			nominalRaw = item.harga;
		} else {
			produkSku = '';
			produkKategoriSatuan = '';
			produkStok = '';
			produkGudang = '';
			produkSpesifikasi = '';
		}
	}

	// Submit & Copy JSON Feedback
	let submitSuccess = $state(false);
	let copiedJson = $state(false);

	const livePayload = $derived({
		inputBiasa: {
			nomorReferensi,
			judulPengajuan,
			emailKontak,
			catatanTambahan
		},
		selectBiasa: {
			departemen,
			metodePembayaran,
			prioritas
		},
		selectSearchLazyLoad: {
			pelangganId: selectedPelanggan?.id ?? null,
			namaPelanggan: selectedPelanggan?.nama ?? null,
			kode: pelangganKode,
			info: pelangganInfo,
			pic: pelangganPic,
			termin: pelangganTermin,
			alamat: pelangganAlamat
		},
		inputCurrency: {
			mataUang: currencyCode,
			formatted: `${currencyCode === 'IDR' ? 'Rp' : '$'} ${nominalFormatted || '0'}`,
			rawValue: nominalRaw
		},
		tanggal: {
			format: singleFormat,
			terformat: formatDateCustom(singleDate, singleFormat),
			iso: singleDate ? formatDateCustom(singleDate, 'YYYY-MM-DD') : null
		},
		tanggalInputMask: {
			format: maskedFormat,
			terformat: formatDateCustom(maskedDate, maskedFormat),
			iso: maskedDate ? formatDateCustom(maskedDate, 'YYYY-MM-DD') : null
		},
		rentangTanggal: {
			format: rangeFormat,
			dari: formatDateCustom(rangeStart, rangeFormat),
			sampai: formatDateCustom(rangeEnd, rangeFormat)
		},
		tanggalWaktu: {
			format: dateTimeFormat,
			terformat: formatDateTimeCustom(dateTimeDate, dateTimeHours, dateTimeMinutes, dateTimeFormat)
		},
		modalSearchLazyLoad: {
			produkId: selectedProduk?.id ?? null,
			sku: produkSku,
			namaBarang: selectedProduk?.nama ?? null,
			kategoriSatuan: produkKategoriSatuan,
			stok: produkStok,
			gudang: produkGudang,
			spesifikasi: produkSpesifikasi
		}
	});

	const livePayloadJson = $derived(JSON.stringify(livePayload, null, 2));

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		submitSuccess = true;
		setTimeout(() => {
			submitSuccess = false;
		}, 3500);
	}

	function resetSemua() {
		nomorReferensi = '';
		judulPengajuan = '';
		emailKontak = '';
		catatanTambahan = '';
		departemen = daftarDepartemen[0];
		metodePembayaran = daftarMetode[0];
		prioritas = 'Normal';
		handleSelectPelanggan(null);
		handleSelectProduk(null);
		currencyCode = 'IDR';
		nominalRaw = 0;
		singleDate = null;
		maskedDate = null;
		rangeStart = null;
		rangeEnd = null;
		dateTimeDate = null;
		submitSuccess = false;
	}

	async function copyPayload() {
		try {
			await navigator.clipboard.writeText(livePayloadJson);
			copiedJson = true;
			setTimeout(() => {
				copiedJson = false;
			}, 2000);
		} catch {
			// Abaikan jika izin clipboard dibatasi
		}
	}
</script>

<svelte:head>
	<title>Template Input Form - Enterprise Admin</title>
</svelte:head>

<div class="space-y-6">
	<!-- HEADER HALAMAN -->
	<div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
		<div>
			<div class="flex items-center gap-2">
				<h1 class="text-2xl font-bold tracking-tight">Template 8 Jenis Input Form</h1>
				<Badge variant="secondary">Svelte 5 + TypeScript</Badge>
			</div>
			<p class="mt-1 text-sm text-muted-foreground">
				Referensi lengkap komponen input: standar, select, lazy-load API combobox & modal, currency,
				serta kalender tanggal/waktu dengan format dinamis.
			</p>
		</div>

		<div class="flex items-center gap-2">
			<Button type="button" variant="outline" size="lg" class="h-9" onclick={resetSemua}>
				<RotateCcw class="size-3.5" />
				Reset Form
			</Button>
			<Button type="submit" form="template-master-form" size="lg" class="h-9">
				<Send class="size-3.5" />
				Simulasi Submit Form
			</Button>
		</div>
	</div>

	{#if submitSuccess}
		<div
			role="status"
			class="flex items-center gap-2.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-600 dark:text-emerald-400"
		>
			<CheckCircle2 class="size-4 shrink-0" />
			<span>
				Form berhasil divalidasi! Seluruh nilai dari 8 tipe input tercatat pada panel Live JSON
				Payload di bawah.
			</span>
		</div>
	{/if}

	<form id="template-master-form" onsubmit={handleSubmit} class="space-y-6">
		<!-- 1 & 2: INPUT BIASA DAN SELECT BIASA -->
		<div class="grid gap-6 lg:grid-cols-2">
			<!-- 1. INPUT BIASA -->
			<Card.Root>
				<Card.Header>
					<Card.Title class="text-base">1. Input Biasa</Card.Title>
					<Card.Description>
						Input teks standar, input dengan ikon prefix/suffix, email, dan textarea catatan.
					</Card.Description>
				</Card.Header>
				<Card.Content class="space-y-4">
					<div class="grid gap-4 sm:grid-cols-2">
						<div class="space-y-1.5">
							<Label for="input-ref">Nomor Referensi (Prefix Ikon)</Label>
							<div class="relative">
								<Hash
									class="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
								/>
								<Input
									id="input-ref"
									type="text"
									bind:value={nomorReferensi}
									placeholder="REQ-2026-0001"
									class="h-9 pl-8 font-mono text-xs"
								/>
							</div>
						</div>

						<div class="space-y-1.5">
							<Label for="input-email">Email Kontak (Ikon + Suffix)</Label>
							<div class="relative">
								<Mail
									class="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
								/>
								<Input
									id="input-email"
									type="email"
									bind:value={emailKontak}
									placeholder="tim@perusahaan.id"
									class="h-9 pr-14 pl-8 text-sm"
								/>
								<span
									class="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground"
								>
									Wajib
								</span>
							</div>
						</div>
					</div>

					<div class="space-y-1.5">
						<Label for="input-judul">Judul Pengajuan</Label>
						<div class="relative">
							<FileText
								class="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
							/>
							<Input
								id="input-judul"
								type="text"
								bind:value={judulPengajuan}
								placeholder="Masukkan judul pengajuan..."
								class="h-9 pl-8 text-sm"
							/>
						</div>
					</div>

					<div class="space-y-1.5">
						<Label for="input-catatan">Catatan Tambahan (Textarea)</Label>
						<textarea
							id="input-catatan"
							rows={3}
							bind:value={catatanTambahan}
							placeholder="Tambahkan keterangan atau instruksi khusus..."
							class="w-full rounded-md border border-input bg-input/20 px-3 py-2 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 dark:bg-input/30"
						></textarea>
					</div>
				</Card.Content>
			</Card.Root>

			<!-- 2. INPUT SELECT BIASA -->
			<Card.Root>
				<Card.Header>
					<Card.Title class="text-base">2. Input Select Biasa</Card.Title>
					<Card.Description>
						Pilihan statis standar untuk departemen, metode pembayaran, dan tingkat prioritas.
					</Card.Description>
				</Card.Header>
				<Card.Content class="space-y-4">
					<div class="space-y-1.5">
						<Label for="select-departemen">Departemen Pengaju</Label>
						<NativeSelect
							id="select-departemen"
							bind:value={departemen}
							options={daftarDepartemen}
						/>
					</div>

					<div class="space-y-1.5">
						<Label for="select-metode">Metode Pembayaran</Label>
						<NativeSelect
							id="select-metode"
							bind:value={metodePembayaran}
							options={daftarMetode}
						/>
					</div>

					<div class="space-y-1.5">
						<Label for="select-prioritas">Tingkat Prioritas</Label>
						<NativeSelect
							id="select-prioritas"
							bind:value={prioritas}
							options={daftarPrioritas}
						/>
						<p class="text-[11px] text-muted-foreground">
							Prioritas terpilih saat ini: <strong class="text-foreground">{prioritas}</strong>
						</p>
					</div>
				</Card.Content>
			</Card.Root>

			<!-- 3. INPUT SELECT SEARCH API LAZY LOAD -->
			<Card.Root class="overflow-visible">
				<Card.Header>
					<div class="flex flex-wrap items-center justify-between gap-2">
						<div>
							<Card.Title class="text-base">
								3. Input Select Search dari API Lazy Load (Auto-Fill Keterangan Lain)
							</Card.Title>
							<Card.Description>
								Pencarian debounced ke <code class="rounded bg-muted px-1"
									>/api/master-data?type=pelanggan</code
								>
								dan infinite scroll. Saat dipilih, input detail pelanggan otomatis terisi.
							</Card.Description>
						</div>
						<Badge variant={selectedPelanggan ? 'default' : 'outline'}>
							{selectedPelanggan ? `Terpilih: ${selectedPelanggan.kode}` : 'Belum Dipilih'}
						</Badge>
					</div>
				</Card.Header>
				<Card.Content class="space-y-4">
					<div class="space-y-1.5">
						<div class="flex flex-wrap items-center justify-between gap-2">
							<Label for="select-pelanggan">Pilih Pelanggan / Klien</Label>
							<button
								type="button"
								onclick={() => (lazySelectCompact = !lazySelectCompact)}
								class="inline-flex items-center gap-1.5 rounded-md border border-input bg-muted/40 px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
							>
								<span>Lebar Form:</span>
								<strong class="text-foreground">
									{lazySelectCompact ? 'Pendek (260px)' : 'Penuh (100%)'}
								</strong>
							</button>
						</div>
						<div class={lazySelectCompact ? 'max-w-[260px]' : 'w-full'}>
							<LazySelectPelanggan
								id="select-pelanggan"
								selected={selectedPelanggan}
								onSelect={handleSelectPelanggan}
							/>
						</div>
					</div>

					<div class="grid gap-4 rounded-lg border bg-muted/20 p-4 sm:grid-cols-2 lg:grid-cols-4">
						<div class="space-y-1.5">
							<Label for="out-pelanggan-kode">Kode Pelanggan</Label>
							<Input
								id="out-pelanggan-kode"
								bind:value={pelangganKode}
								placeholder="Otomatis terisi..."
								readonly
								class="h-9 bg-background font-mono text-xs"
							/>
						</div>

						<div class="space-y-1.5">
							<Label for="out-pelanggan-info">Tier & NPWP</Label>
							<Input
								id="out-pelanggan-info"
								bind:value={pelangganInfo}
								placeholder="Otomatis terisi..."
								readonly
								class="h-9 bg-background text-xs"
							/>
						</div>

						<div class="space-y-1.5">
							<Label for="out-pelanggan-pic">Nama & Kontak PIC</Label>
							<Input
								id="out-pelanggan-pic"
								bind:value={pelangganPic}
								placeholder="Otomatis terisi..."
								readonly
								class="h-9 bg-background text-xs"
							/>
						</div>

						<div class="space-y-1.5">
							<Label for="out-pelanggan-termin">Termin Pembayaran</Label>
							<Input
								id="out-pelanggan-termin"
								bind:value={pelangganTermin}
								placeholder="Otomatis terisi..."
								readonly
								class="h-9 bg-background text-xs"
							/>
						</div>

						<div class="space-y-1.5 sm:col-span-2 lg:col-span-4">
							<Label for="out-pelanggan-alamat">Alamat Pengiriman (Dapat diedit ulang)</Label>
							<Input
								id="out-pelanggan-alamat"
								bind:value={pelangganAlamat}
								placeholder="Otomatis terisi setelah memilih pelanggan di atas..."
								class="h-9 bg-background text-xs"
							/>
						</div>
					</div>
				</Card.Content>
			</Card.Root>
		</div>

		<!-- 4. INPUT CURRENCY (FORMAT ANGKA) -->
		<Card.Root>
			<Card.Header>
				<div class="flex flex-wrap items-center justify-between gap-2">
					<div>
						<Card.Title class="text-base">4. Input Currency (Format Angka Otomatis)</Card.Title>
						<Card.Description>
							Memformat pemisah ribuan saat diketik sambil mempertahankan nilai numerik murni (<code
								class="rounded bg-muted px-1">rawValue</code
							>) untuk dikirim ke backend.
						</Card.Description>
					</div>
					<Badge variant="outline" class="font-mono text-[11px]">
						rawValue: {nominalRaw}
					</Badge>
				</div>
			</Card.Header>
			<Card.Content class="space-y-4">
				<div class="grid gap-4 md:grid-cols-[160px_1fr]">
					<div class="space-y-1.5">
						<Label for="select-currency">Mata Uang</Label>
						<NativeSelect
							id="select-currency"
							value={currencyCode}
							options={daftarMataUang}
							onchange={(val) => (currencyCode = val === 'USD' ? 'USD' : 'IDR')}
						/>
					</div>

					<div class="space-y-1.5">
						<Label for="input-currency-nominal">Nominal Anggaran / Harga Satuan</Label>
						<CurrencyInput
							id="input-currency-nominal"
							bind:value={nominalRaw}
							currency={currencyCode}
						/>
					</div>
				</div>

				<div
					class="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-muted/20 px-4 py-3"
				>
					<div class="text-xs">
						<span class="text-muted-foreground">Terbilang: </span>
						<span class="font-medium text-foreground">{terbilangTeks}</span>
					</div>

					<div class="flex flex-wrap items-center gap-1.5">
						{#each presetNominal as preset (preset.value)}
							<Button
								type="button"
								variant="outline"
								size="xs"
								onclick={() => (nominalRaw = preset.value)}
							>
								{preset.label}
							</Button>
						{/each}
					</div>
				</div>
			</Card.Content>
		</Card.Root>

		<!-- 5, 6, 7. INPUT TANGGAL, RENTANG TANGGAL & TANGGAL WAKTU -->
		<DateInputsSection
			bind:singleDate
			bind:singleFormat
			bind:maskedDate
			bind:maskedFormat
			bind:rangeStart
			bind:rangeEnd
			bind:rangeFormat
			bind:dateTimeDate
			bind:dateTimeHours
			bind:dateTimeMinutes
			bind:dateTimeFormat
		/>

		<!-- 8. INPUT CLICK MUNCUL MODAL SEARCH API LAZY LOAD -->
		<Card.Root>
			<Card.Header>
				<div class="flex flex-wrap items-center justify-between gap-2">
					<div>
						<Card.Title class="text-base">
							8. Input Click Muncul Modal Search API Lazy Load (Auto-Fill Detail & Harga)
						</Card.Title>
						<Card.Description>
							Klik input untuk membuka modal katalog produk (<code class="rounded bg-muted px-1"
								>/api/master-data?type=produk</code
							>) dengan filter kategori dan infinite scroll. Pemilihan produk juga memperbarui Input
							Currency di atas.
						</Card.Description>
					</div>
					<Badge variant={selectedProduk ? 'default' : 'outline'}>
						{selectedProduk ? `SKU: ${selectedProduk.sku}` : 'Belum Dipilih'}
					</Badge>
				</div>
			</Card.Header>
			<Card.Content class="space-y-4">
				<div class="space-y-1.5">
					<Label for="modal-produk-input">Pilih Produk / Layanan</Label>
					<ModalLookupProduk
						id="modal-produk-input"
						selected={selectedProduk}
						onSelect={handleSelectProduk}
					/>
				</div>

				<div class="grid gap-4 rounded-lg border bg-muted/20 p-4 sm:grid-cols-2 lg:grid-cols-4">
					<div class="space-y-1.5">
						<Label for="out-produk-sku">Kode SKU</Label>
						<Input
							id="out-produk-sku"
							bind:value={produkSku}
							placeholder="Otomatis terisi..."
							readonly
							class="h-9 bg-background font-mono text-xs"
						/>
					</div>

					<div class="space-y-1.5">
						<Label for="out-produk-kategori">Kategori & Satuan</Label>
						<Input
							id="out-produk-kategori"
							bind:value={produkKategoriSatuan}
							placeholder="Otomatis terisi..."
							readonly
							class="h-9 bg-background text-xs"
						/>
					</div>

					<div class="space-y-1.5">
						<Label for="out-produk-stok">Stok Tersedia</Label>
						<Input
							id="out-produk-stok"
							bind:value={produkStok}
							placeholder="Otomatis terisi..."
							readonly
							class="h-9 bg-background text-xs"
						/>
					</div>

					<div class="space-y-1.5">
						<Label for="out-produk-gudang">Gudang Penyimpanan</Label>
						<Input
							id="out-produk-gudang"
							bind:value={produkGudang}
							placeholder="Otomatis terisi..."
							readonly
							class="h-9 bg-background text-xs"
						/>
					</div>

					<div class="space-y-1.5 sm:col-span-2 lg:col-span-4">
						<Label for="out-produk-spec">Spesifikasi Teknis (Dapat disesuaikan)</Label>
						<Input
							id="out-produk-spec"
							bind:value={produkSpesifikasi}
							placeholder="Otomatis terisi setelah memilih barang lewat modal..."
							class="h-9 bg-background text-xs"
						/>
					</div>
				</div>
			</Card.Content>
		</Card.Root>
	</form>

	<!-- PANEL LIVE JSON PAYLOAD -->
	<Card.Root>
		<Card.Header class="flex flex-row items-center justify-between gap-2">
			<div>
				<Card.Title class="text-base">Live JSON Payload (Output Form Real-Time)</Card.Title>
				<Card.Description>
					Struktur objek data aktual yang siap dikirim ke API saat pengguna menekan tombol Submit.
				</Card.Description>
			</div>
			<Button type="button" variant="outline" size="sm" onclick={copyPayload}>
				{#if copiedJson}
					<Check class="size-3.5 text-emerald-500" />
					Tersalin
				{:else}
					<Copy class="size-3.5" />
					Salin JSON
				{/if}
			</Button>
		</Card.Header>
		<Card.Content>
			<pre
				class="max-h-80 overflow-auto rounded-lg border bg-muted/40 p-4 font-mono text-xs leading-relaxed text-foreground">{livePayloadJson}</pre>
		</Card.Content>
	</Card.Root>
</div>
