# Dokumentasi Komponen Form Inputs Reusable (Svelte 5 + TypeScript)

Dokumentasi ini menjelaskan cara penggunaan, daftar props, helper utilitas, serta **keterangan fungsi per baris** untuk seluruh komponen input form reusable yang berada di folder `src/lib/components/form-inputs/`.

---

## Daftar Isi

1. [Gambaran Umum & Struktur File](#1-gambaran-umum--struktur-file)
2. [Input Biasa (`Input` & `Label`)](#2-input-biasa-input--label)
3. [Input Select Biasa (`NativeSelect`)](#3-input-select-biasa-nativeselect)
4. [Input Select Search API Lazy Load (`AsyncSelect<T>`)](#4-input-select-search-api-lazy-load-asyncselectt)
5. [Input Currency Format Angka (`CurrencyInput`)](#5-input-currency-format-angka-currencyinput)
6. [Input Tanggal Dropdown (`DatePicker` — 5A)](#6-input-tanggal-dropdown-datepicker--5a)
7. [Input Tanggal Mask + Kalender (`DateMaskInput` — 5B)](#7-input-tanggal-mask--kalender-datemaskinput--5b)
8. [Input Rentang Tanggal Dari–Sampai (`DateRangePicker` — 6)](#8-input-rentang-tanggal-darisampai-daterangepicker--6)
9. [Input Tanggal & Waktu (`DateTimePicker` — 7)](#9-input-tanggal--waktu-datetimepicker--7)
10. [Input Modal Search API Lazy Load (`AsyncModalLookup<T>` — 8)](#10-input-modal-search-api-lazy-load-asyncmodallookupt--8)
11. [Kontrak Endpoint API Lazy Load](#11-kontrak-endpoint-api-lazy-load)
12. [Dokumentasi Fungsi Helper (`date-formatting.ts`)](#12-dokumentasi-fungsi-helper-date-formattingts)
13. [Contoh Form Gabungan Siap Pakai](#13-contoh-form-gabungan-siap-pakai)

---

## 1. Gambaran Umum & Struktur File

Seluruh komponen input dapat diimpor dari satu pintu (*barrel export*) menggunakan alias `#lib/components/form-inputs/index.js`.

```text
src/lib/components/
├── form-inputs/                     <-- Komponen generik reusable untuk semua form
│   ├── index.ts                     <-- Barrel export komponen + helper + tipe
│   ├── native-select.svelte         <-- Komponen Select Biasa
│   ├── currency-input.svelte        <-- Komponen Input Currency (IDR / USD / kustom)
│   ├── date-picker.svelte           <-- Komponen Tanggal Dropdown Kalender
│   ├── date-mask-input.svelte       <-- Komponen Tanggal Input Mask + Tombol Kalender
│   ├── date-range-picker.svelte     <-- Komponen Rentang Tanggal Dari - Sampai
│   ├── date-time-picker.svelte      <-- Komponen Tanggal + Jam & Menit
│   ├── async-select.svelte          <-- Komponen Dropdown Search API Lazy Load (Generik)
│   └── async-modal-lookup.svelte    <-- Komponen Modal Search API Lazy Load (Generik)
└── form-templates/                  <-- Contoh wrapper spesifik & halaman demo
    ├── date-formatting.ts           <-- Kumpulan fungsi format/mask tanggal & angka
    ├── lazy-select-pelanggan.svelte <-- Contoh wrapper AsyncSelect untuk data Pelanggan
    ├── modal-lookup-produk.svelte   <-- Contoh wrapper AsyncModalLookup untuk data Produk
    └── date-inputs-section.svelte   <-- Card demo gabungan 5A, 5B, 6, dan 7
```

### Aturan Penting Container (`Card.Root`)
Untuk input yang membuka **popover dropdown** (`NativeSelect` tidak terpengaruh, namun **`AsyncSelect`**, **`DatePicker`**, **`DateMaskInput`**, **`DateRangePicker`**, dan **`DateTimePicker`** menggunakan `position: absolute` dan `z-50`), pastikan pembungkusnya seperti `<Card.Root>` menggunakan class **`overflow-visible`** agar popup tidak terpotong batas card:

```svelte
<Card.Root class="overflow-visible">
```

---

## 2. Input Biasa (`Input` & `Label`)

Untuk input teks, angka, email, maupun textarea standar, proyek ini memakai komponen UI dasar `#lib/components/ui/input/index.js` dan `#lib/components/ui/label/index.js`.

### Contoh Pemakaian

```svelte
<script lang="ts">
	import { Input } from '#lib/components/ui/input/index.js';
	import { Label } from '#lib/components/ui/label/index.js';
	import { Mail } from '@lucide/svelte';

	let emailKontak = $state('');
</script>

<div class="space-y-1.5">
	<Label for="input-email">Email Kontak</Label>
	<div class="relative">
		<Mail
			class="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
		/>
		<Input
			id="input-email"
			name="email"
			type="email"
			bind:value={emailKontak}
			placeholder="tim@perusahaan.id"
			class="h-9 pl-8 text-sm"
		/>
	</div>
</div>
```

### Keterangan Fungsi Per Baris (Pemakaian)

| Baris | Kode | Keterangan Fungsi |
| :--- | :--- | :--- |
| `<script>` 2–4 | `import { Input } ...`, `import { Label } ...`, `import { Mail } ...` | Mengimpor komponen `<Input>`, `<Label>`, dan ikon amplop `<Mail>` dari `@lucide/svelte`. |
| `<script>` 6 | `let emailKontak = $state('');` | Membuat state reaktif Svelte 5 untuk menampung nilai input email. |
| Markup 1 | `<div class="space-y-1.5">` | Memberi jarak vertikal konsisten (`6px`) antara label dan kotak input. |
| Markup 2 | `<Label for="input-email">Email Kontak</Label>` | Menghubungkan teks label dengan input ber-`id="input-email"` (klik label langsung memfokuskan input). |
| Markup 3 | `<div class="relative">` | Container berposisi relatif agar ikon di dalamnya bisa ditempatkan dengan `position: absolute`. |
| Markup 4–6 | `<Mail class="pointer-events-none absolute ..." />` | Menempatkan ikon di sebelah kiri dalam input; `pointer-events-none` memastikan klik pada ikon tetap menembus ke `<Input>`. |
| Markup 7–14 | `<Input id="input-email" name="email" type="email" bind:value={emailKontak} ... />` | Mengikat nilai dua arah dengan `emailKontak`; `pl-8` memberi ruang kiri agar teks tidak menabrak ikon `<Mail>`. |

---

## 3. Input Select Biasa (`NativeSelect`)

File: `src/lib/components/form-inputs/native-select.svelte`

Komponen wrapper `<select>` standar yang menerima array `string` maupun array objek `{ value, label, disabled }`.

### Daftar Props

| Nama Prop | Tipe Data | Default | Bindable | Fungsi |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string \| undefined` | `undefined` | Tidak | ID elemen HTML `<select>` (untuk dipasangkan dengan `<Label for="...">`). |
| `name` | `string \| undefined` | Sama dengan `id` | Tidak | Atribut `name` untuk form submission; otomatis jatuh ke `id` bila tidak diisi. |
| `value` | `string` | `''` | **Ya** (`bind:value`) | Nilai opsi yang sedang terpilih. |
| `options` | `readonly SelectOption[]` | `[]` | Tidak | Daftar pilihan berupa `string` atau `{ value: string; label: string; disabled?: boolean }`. |
| `placeholder` | `string \| undefined` | `undefined` | Tidak | Teks opsi placeholder awal yang bernilai `""` (tidak bisa dipilih ulang setelah terganti). |
| `disabled` | `boolean` | `false` | Tidak | Menonaktifkan input select. |
| `ariaLabel` | `string \| undefined` | `undefined` | Tidak | Label aksesibilitas untuk screen reader jika tidak memakai `<Label>`. |
| `class` | `string` | `''` | Tidak | Class CSS tambahan untuk menimpa tinggi/lebar/warna lewat `cn(...)`. |
| `onchange` | `(value: string, event: Event) => void` | `undefined` | Tidak | Callback yang dipanggil saat pilihan berubah. |

### Contoh Pemakaian

```svelte
<script lang="ts">
	import { Label } from '#lib/components/ui/label/index.js';
	import { NativeSelect } from '#lib/components/form-inputs/index.js';

	let departemen = $state('Teknologi Informasi (IT)');
	let statusAktif = $state('aktif');

	const daftarDepartemen = ['Teknologi Informasi (IT)', 'Keuangan & Akuntansi', 'Operasional'];
	const opsiStatus = [
		{ value: 'aktif', label: 'Aktif' },
		{ value: 'nonaktif', label: 'Non-Aktif' },
		{ value: 'arsip', label: 'Diarsipkan', disabled: true }
	];
</script>

<Label for="select-dept">Departemen</Label>
<NativeSelect id="select-dept" bind:value={departemen} options={daftarDepartemen} />

<Label for="select-status">Status</Label>
<NativeSelect
	id="select-status"
	value={statusAktif}
	options={opsiStatus}
	onchange={(val) => (statusAktif = val)}
/>
```

### Keterangan Kode Internal Komponen Per Baris (`native-select.svelte`)

| Baris | Potongan Kode | Keterangan Fungsi |
| :--- | :--- | :--- |
| `1–3` | `<script module lang="ts"> export type SelectOption = ... </script>` | Mendeklarasikan dan mengekspor tipe `SelectOption` di level modul agar dapat diimpor file lain lewat `index.ts`. |
| `6` | `import { cn } from '#lib/utils.js';` | Helper penggabung class Tailwind dengan resolusi konflik class otomatis. |
| `8–28` | `let { id, name, value = $bindable(''), options = [], ... } = $props();` | Menerima seluruh props dengan Svelte 5 `$props()`, menjadikan `value` dapat diikat dua arah (`$bindable`). |
| `30–34` | `const normalizedOptions = $derived(options.map(...));` | State turunan otomatis yang menormalisasi input `string` menjadi objek `{ value, label, disabled: false }` supaya template cukup me-render satu bentuk seragam. |
| `37–40` | `<select {id} name={name ?? id} aria-label={ariaLabel} {disabled}` | Merender elemen `<select>` standar dengan `name` otomatis mengikuti `id` jika `name` tidak diberikan. |
| `42–43` | `bind:value` & `onchange={(e) => onchange?.(e.currentTarget.value, e)}` | Menjaga `value` tetap tersinkron sekaligus mengirim nilai terbaru ke callback `onchange` bila tersedia. |
| `44–47` | `class={cn('h-9 w-full rounded-md border ...', className)}` | Menerapkan styling standar shadcn-svelte (`h-9`, ring fokus, dukungan disabled) lalu menggabungkan `className` kustom dari pemanggil. |
| `49–51` | `{#if placeholder} <option value="" disabled>{placeholder}</option> {/if}` | Merender teks petunjuk awal ketika prop `placeholder` diberikan. |
| `52–54` | `{#each normalizedOptions as opt (opt.value)} ... {/each}` | Merender seluruh `<option>` dengan key unik `(opt.value)` agar DOM update efisien. |

---

## 4. Input Select Search API Lazy Load (`AsyncSelect<T>`)

File: `src/lib/components/form-inputs/async-select.svelte`

Komponen dropdown pencarian berbasis API *lazy load* (debounced search + infinite scroll), mendukung navigasi keyboard (`ArrowDown`, `ArrowUp`, `Enter`, `Escape`), tombol reset (`X`), serta **otomatis melebarkan popup dropdown** ketika diletakkan di kolom form yang sempit.

### Daftar Props

| Nama Prop | Tipe Data | Default | Bindable | Fungsi |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | `'async-select'` | Tidak | ID tombol trigger sekaligus prefix `name` input pencarian (`${id}-search`). |
| `endpoint` | `string` | *(Wajib)* | Tidak | URL API sumber data, mis. `'/api/master-data?type=pelanggan'` atau `'/api/supplier'`. |
| `selected` | `T \| null` | `null` | **Ya** (`bind:selected`) | Objek item terpilih saat ini. |
| `onSelect` | `(item: T \| null) => void` | `undefined` | Tidak | Callback opsional saat item dipilih atau di-reset (cocok untuk *auto-fill* field lain). |
| `getKey` | `(item: T) => string` | `(item) => String(item.id ?? '')` | Tidak | Pengambil kunci unik item untuk key `{#each}` dan pencocokan item terpilih. |
| `getLabel` | `(item: T) => string` | *(Wajib)* | Tidak | Pengambil teks utama yang tampil di trigger maupun judul baris dropdown. |
| `getCode` | `(item: T) => string` | `undefined` | Tidak | Opsional: kode singkat yang tampil di sebelah nama trigger dalam tanda kurung `(...)`. |
| `getBadge` | `(item: T) => string` | `undefined` | Tidak | Opsional: teks lencana (`<Badge>`) di samping judul item dalam dropdown. |
| `getSubtitle` | `(item: T) => string` | `undefined` | Tidak | Opsional: baris keterangan tambahan di bawah judul item pada dropdown. |
| `placeholder` | `string` | `'Pilih & cari data (API lazy load)...'` | Tidak | Teks saat belum ada item terpilih. |
| `searchPlaceholder` | `string` | `'Ketik kata kunci pencarian...'` | Tidak | Placeholder kotak ketik pencarian di dalam dropdown. |
| `entityLabel` | `string` | `'data'` | Tidak | Label nama entitas untuk pesan jumlah data/loading/kosong (mis. `'pelanggan'`). |
| `limit` | `number` | `8` | Tidak | Jumlah item per halaman saat fetch ke API. |
| `disabled` | `boolean` | `false` | Tidak | Menonaktifkan trigger dropdown dan menyembunyikan tombol clear `X`. |
| `class` | `string` | `''` | Tidak | Class tambahan pada tombol trigger utama. |

### Contoh Pemakaian (Serta Auto-Fill ke Input Lain)

```svelte
<script lang="ts">
	import { AsyncSelect, type PelangganItem } from '#lib/components/form-inputs/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Label } from '#lib/components/ui/label/index.js';

	let pelangganTerpilih = $state<PelangganItem | null>(null);
	let kotaPelanggan = $state('');

	function saatPilihPelanggan(item: PelangganItem | null) {
		pelangganTerpilih = item;
		kotaPelanggan = item ? `${item.kota} (${item.termin})` : '';
	}
</script>

<Label for="pilih-klien">Pelanggan / Klien</Label>
<AsyncSelect
	id="pilih-klien"
	endpoint="/api/master-data?type=pelanggan"
	selected={pelangganTerpilih}
	onSelect={saatPilihPelanggan}
	getLabel={(item: PelangganItem) => item.nama}
	getCode={(item: PelangganItem) => item.kode}
	getBadge={(item: PelangganItem) => item.tier}
	getSubtitle={(item: PelangganItem) => `${item.kode} • ${item.kota} • PIC: ${item.pic}`}
	placeholder="Cari nama atau kode pelanggan..."
	entityLabel="pelanggan"
/>

<Label for="kota-pelanggan">Kota & Termin (Auto-Fill)</Label>
<Input id="kota-pelanggan" bind:value={kotaPelanggan} readonly />
```

### Keterangan Fungsi Per Baris (Pemakaian)

| Baris | Potongan Kode | Keterangan Fungsi |
| :--- | :--- | :--- |
| `<script>` 2–4 | `import { AsyncSelect, type PelangganItem } ...` | Mengimpor `AsyncSelect` dan interface tipe `PelangganItem`. |
| `<script>` 6–7 | `let pelangganTerpilih = $state<PelangganItem \| null>(null);` & `kotaPelanggan` | Menyimpan objek penuh yang terpilih dan string keterangan hasil *auto-fill*. |
| `<script>` 9–12 | `function saatPilihPelanggan(item) { ... }` | Dipanggil ketika user memilih atau mereset pilihan; mengisi/mengosongkan field `kotaPelanggan` otomatis. |
| Markup 2–12 | `<AsyncSelect id="pilih-klien" endpoint="..." ... />` | Memberi tahu komponen URL API serta fungsi pemetaan (`getLabel`, `getCode`, `getBadge`, `getSubtitle`) tanpa mengubah isi komponen. |
| Markup 14–15 | `<Input id="kota-pelanggan" bind:value={kotaPelanggan} readonly />` | Input pendukung yang langsung terisi otomatis begitu item dipilih di atas. |

### Keterangan Kode Internal Komponen (`async-select.svelte`)

| Baris | Potongan Kode / Blok | Keterangan Fungsi |
| :--- | :--- | :--- |
| `1` | `<script lang="ts" generics="T extends Record<string, any>">` | Mendeklarasikan komponen generik sehingga tipe `T` otomatis mengikuti data yang dikirim pemanggil (Pelanggan, Supplier, Akun, dll.). |
| `42–55` | `let isOpen`, `items`, `page`, `total`, `hasMore`, `highlightedIndex`, `alignRight`, refs DOM | Mengelola seluruh status UI dropdown, paginasi API, indeks sorotan keyboard, serta posisi rata kiri/kanan popup. |
| `57–72` | `let debounceTimer`, `activeRequestId`, `lastEndpoint`, `$effect(...)` | `activeRequestId` mencegah *race condition* jika respons ketikan lama datang lebih lambat; `$effect` mereset data lama bila prop `endpoint` berubah dinamis. |
| `74–77` | `function scrollToHighlighted()` | Mencari elemen `[data-option-index="..."]` yang sedang disorot keyboard lalu memanggil `scrollIntoView({ block: 'nearest' })` agar selalu terlihat di viewport list. |
| `79–129` | `async function fetchItems(targetPage, query, append)` | Membangun URL dengan `new URL(endpoint, window.location.origin)`, menambahkan query `page`, `limit`, `q`, lalu `append` (infinite scroll) atau mengganti `items` (pencarian baru). |
| `131–153` | `function toggleDropdown()` | Membuka/menutup dropdown. Saat dibuka: menghitung `alignRight` lewat `getBoundingClientRect()` agar popup tidak keluar sisi kanan layar, memuat halaman 1 jika belum pernah dimuat, lalu memfokuskan input pencarian. |
| `155–163` | `function handleSearchInput(event)` | Menunda pemanggilan API (`debounce` `300ms`) ketika pengguna mengetik kata kunci agar tidak membebani server. |
| `165–171` | `function handleListScroll(event)` | Mendeteksi jika scroll mendekati `24px` dari dasar list untuk memuat halaman berikutnya (`page + 1`) secara otomatis (*lazy load*). |
| `173–183` | `handleSelectItem` & `handleClear` | Memperbarui `selected`, memanggil callback `onSelect`, menutup dropdown (atau mengosongkan pilihan lewat tombol `X`). |
| `185–218` | `handleWindowClick` & `handleKeydown` | Menutup dropdown saat klik di luar area komponen; menangani `ArrowDown` (turun + prefetch saat mendekati akhir list), `ArrowUp`, `Enter` (pilih item tersorot), dan `Escape`. |
| `227–268` | Baris Trigger + Tombol `X` | Tombol trigger memakai `min-w-0 flex-1` supaya ketika tombol `X` tampil di sebelah kanan pada container sempit, lebarnya tetap muat dan teks terpotong rapi dengan `truncate`. |
| `270–275` | Container Popup (`min-w-[max(100%,22rem)] w-max max-w-[min(38rem,calc(100vw-2rem))]`) | Memaksa dropdown selalu selebar minimal container input (atau `22rem`), memanjang otomatis mengikuti isi teks (`w-max`), tetapi dibatasi maksimal `38rem` / batas layar. |
| `316–363` | Daftar Opsi `{#each items as item, idx}` | Badge `Enter ↵` selalu dirender dan hanya diatur `opacity-100` / `opacity-0` agar lebar dropdown `w-max` tidak bergeser (*jitter*) ketika highlight keyboard berpindah baris. |

---

## 5. Input Currency Format Angka (`CurrencyInput`)

File: `src/lib/components/form-inputs/currency-input.svelte`

Menampilkan angka terformat dengan pemisah ribuan sesuai lokal secara real-time di UI sambil tetap menyimpan nilai numerik murni (`number`) pada `bind:value` untuk dikirim ke backend.

### Daftar Props

| Nama Prop | Tipe Data | Default | Bindable | Fungsi |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | `'currency-input'` | Tidak | ID elemen input. |
| `name` | `string \| undefined` | Sama dengan `id` | Tidak | Atribut `name` HTML. |
| `value` | `number` | `0` | **Ya** (`bind:value`) | Nilai angka murni tanpa pemisah ribuan (contoh: `24500000`). |
| `currency` | `'IDR' \| 'USD' \| string` | `'IDR'` | Tidak | Menentukan locale & simbol awalan bawaan (`IDR` → `id-ID` & `Rp`, `USD` → `en-US` & `$`). |
| `prefix` | `string \| undefined` | Otomatis dari `currency` | Tidak | Menimpa teks simbol di sebelah kiri (mis. `'EUR'` atau `''`). |
| `locale` | `string \| undefined` | Otomatis dari `currency` | Tidak | Menimpa format angka lokal (`'id-ID'` memakai titik `.` ; `'en-US'` memakai koma `,`). |
| `placeholder` | `string` | `'0'` | Tidak | Teks saat `value` bernilai `0` atau kosong. |
| `disabled` | `boolean` | `false` | Tidak | Menonaktifkan input. |
| `readonly` | `boolean` | `false` | Tidak | Membuat input hanya-baca. |
| `showIcon` | `boolean` | `true` | Tidak | Menampilkan ikon koin `<Coins />` di sebelah simbol mata uang. |
| `class` | `string` | `''` | Tidak | Class CSS tambahan untuk komponen `<Input>`. |
| `onValueChange` | `(raw: number) => void` | `undefined` | Tidak | Callback setiap kali pengguna mengubah nominal. |

### Contoh Pemakaian

```svelte
<script lang="ts">
	import { Label } from '#lib/components/ui/label/index.js';
	import { CurrencyInput, angkaKeTerbilang } from '#lib/components/form-inputs/index.js';

	let hargaSatuan = $state<number>(24_500_000);
	const teksTerbilang = $derived(angkaKeTerbilang(hargaSatuan, 'rupiah'));
</script>

<Label for="harga-barang">Harga Satuan</Label>
<CurrencyInput id="harga-barang" bind:value={hargaSatuan} currency="IDR" />
<p class="text-xs text-muted-foreground">
	Terbilang: {teksTerbilang} (Raw: {hargaSatuan})
</p>
```

### Keterangan Kode Internal Komponen Per Baris (`currency-input.svelte`)

| Baris | Potongan Kode | Keterangan Fungsi |
| :--- | :--- | :--- |
| `1–4` | Import `Input`, `Coins`, `cn`, `formatThousandSeparator` | Mengimpor elemen dasar input UI dan helper pemformat angka ribuan. |
| `6–31` | `let { id = 'currency-input', value = $bindable<number>(0), ... } = $props();` | Menerima seluruh props dengan `value` bertipe `number` dan bersifat `$bindable`. |
| `35–39` | `resolvedLocale`, `resolvedPrefix`, `formatted` (`$derived`) | Menentukan format lokal (`id-ID` atau `en-US`), teks prefix (`Rp` / `$`), dan string tampilan terformat setiap kali `value` atau `currency` berubah. |
| `41–48` | `function handleInput(event)` | Menghapus seluruh karakter non-digit (`/\D/g`), mengonversi sisa digit ke `Number` lalu menyimpannya ke `value`, dan langsung mengisi ulang `target.value` dengan angka berpemisah ribuan. |
| `51–61` | `{#if showIcon \|\| resolvedPrefix} <span ...> ... </span> {/if}` | Merender badge ikon `<Coins>` dan simbol mata uang yang melayang di dalam kotak input sisi kiri. |
| `62–77` | `<Input ... type="text" inputmode="numeric" value={formatted} oninput={handleInput} ... />` | Memakai `type="text"` agar titik/koma ribuan dapat tampil, `inputmode="numeric"` untuk memunculkan keyboard angka di HP, dan `pl-14` saat ikon aktif agar teks angka tidak tertimpa prefix. |

---

## 6. Input Tanggal Dropdown (`DatePicker` — 5A)

File: `src/lib/components/form-inputs/date-picker.svelte`

Input pemilih satu tanggal berbasis klik tombol yang membuka popup kalender dengan navigasi bulan serta tombol cepat `Hari Ini` dan `Kosongkan`.

### Daftar Props

| Nama Prop | Tipe Data | Default | Bindable | Fungsi |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | `'date-picker'` | Tidak | ID tombol trigger kalender. |
| `value` | `Date \| null` | `null` | **Ya** (`bind:value`) | Objek `Date` tanggal yang terpilih atau `null` jika kosong. |
| `format` | `DateFormatOption` | `'DD/MM/YYYY'` | Tidak | Format tampilan tanggal pada tombol trigger (`'DD/MM/YYYY'`, `'YYYY-MM-DD'`, `'DD MMM YYYY'`, `'dddd, DD MMMM YYYY'`). |
| `placeholder` | `string` | `'Pilih tanggal...'` | Tidak | Teks saat `value` masih `null`. |
| `align` | `'left' \| 'right'` | `'left'` | Tidak | Penjajaran horizontal popup kalender pada layar `>= md`. |
| `disabled` | `boolean` | `false` | Tidak | Menonaktifkan tombol pemilih tanggal. |
| `class` | `string` | `''` | Tidak | Class CSS tambahan pada tombol trigger. |

### Contoh Pemakaian

```svelte
<script lang="ts">
	import { Label } from '#lib/components/ui/label/index.js';
	import { DatePicker } from '#lib/components/form-inputs/index.js';

	let tanggalJatuhTempo = $state<Date | null>(new Date(2026, 10, 15));
</script>

<Label for="tgl-jatuh-tempo">Tanggal Jatuh Tempo</Label>
<DatePicker
	id="tgl-jatuh-tempo"
	bind:value={tanggalJatuhTempo}
	format="DD MMM YYYY"
	align="left"
/>
```

### Keterangan Kode Internal Komponen Per Baris (`date-picker.svelte`)

| Baris | Potongan Kode | Keterangan Fungsi |
| :--- | :--- | :--- |
| `1` | `import { untrack } from 'svelte';` | Membaca nilai awal prop tanpa membuat langganan reaktif palsu pada inisialisasi `$state`. |
| `13` | `const DAY_NAMES = ['Sen', 'Sel', ...]` | Daftar nama hari singkatan berbahasa Indonesia dimulai dari hari Senin. |
| `34–38` | `initDate`, `isOpen`, `viewYear`, `viewMonth`, `containerRef` | Menyimpan status buka-tutup kalender serta bulan dan tahun yang sedang ditampilkan pada grid kalender. |
| `40–45` | `$effect(() => { if (value && ...) { viewYear = ...; viewMonth = ...; } })` | Jika `value` diubah dari luar (misal dimuat dari database), tampilan bulan kalender otomatis ikut melompat ke tanggal tersebut. |
| `47–48` | `days` & `formattedValue` (`$derived`) | Menghitung 42 kotak hari kalender lewat `getCalendarDays()` dan string tampilan berdasarkan prop `format`. |
| `50–61` | `shiftMonth(delta)` & `pickDate(day)` | Menggeser bulan maju/mundur (`+1`/`-1`) atau menetapkan tanggal pilihan ke `value` (jam diset ke `00:00:00`) lalu menutup popup. |
| `63–73` | `handleWindowClick` & `handleKeydown` | Menutup popup saat klik di luar komponen atau menekan tombol `Escape`. |
| `78–169` | Trigger `<button>` + Grid Kalender `{#if isOpen && !disabled}` | Menampilkan trigger dengan ikon `<Calendar />`, header navigasi bulan, grid `7 kolom` tanggal (`grid-cols-7`), tombol `Hari Ini`, dan tombol `Kosongkan`. |

---

## 7. Input Tanggal Mask + Kalender (`DateMaskInput` — 5B)

File: `src/lib/components/form-inputs/date-mask-input.svelte`

Input tanggal yang memungkinkan pengguna mengetik angka langsung (pemisah `/` atau `-` disisipkan otomatis), memvalidasi tanggal kalender nyata termasuk tahun kabisat, sekaligus memiliki tombol ikon kalender di sebelah kanan untuk memilih tanggal secara visual.

### Daftar Props

| Nama Prop | Tipe Data | Default | Bindable | Fungsi |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | `'date-mask-input'` | Tidak | ID elemen `<Input>` mask. |
| `name` | `string \| undefined` | Sama dengan `id` | Tidak | Atribut `name` HTML. |
| `value` | `Date \| null` | `null` | **Ya** (`bind:value`) | Bernilai `Date` ketika input valid dan lengkap, atau `null` jika kosong / tidak valid. |
| `format` | `DateMaskFormat` | `'DD/MM/YYYY'` | Tidak | Pola mask yang digunakan: `'DD/MM/YYYY'` atau `'YYYY-MM-DD'`. |
| `error` | `string` | `''` | **Ya** (`bind:error`) | Pesan error validasi (contoh: `'Tanggal tidak valid pada kalender.'` atau `'Format belum lengkap (...)'`). |
| `placeholder` | `string \| undefined` | Otomatis sesuai `format` | Tidak | Contoh placeholder di dalam kotak input. |
| `align` | `'left' \| 'right'` | `'right'` | Tidak | Penjajaran popup kalender saat tombol kanan diklik. |
| `disabled` | `boolean` | `false` | Tidak | Menonaktifkan baik kotak ketik maupun tombol kalender. |
| `showErrorMessage` | `boolean` | `true` | Tidak | Otomatis menampilkan `<p role="alert">` di bawah input bila ada `error`. Set `false` bila Anda ingin merender teks error sendiri via `bind:error`. |
| `class` | `string` | `''` | Tidak | Class CSS tambahan pada elemen `<Input>`. |

### Contoh Pemakaian

```svelte
<script lang="ts">
	import { Label } from '#lib/components/ui/label/index.js';
	import { DateMaskInput } from '#lib/components/form-inputs/index.js';

	let tanggalLahir = $state<Date | null>(new Date(1998, 4, 20));
	let errorTanggalLahir = $state('');
</script>

<Label for="tgl-lahir">Tanggal Lahir</Label>
<DateMaskInput
	id="tgl-lahir"
	bind:value={tanggalLahir}
	format="DD/MM/YYYY"
	bind:error={errorTanggalLahir}
/>
```

### Keterangan Kode Internal Komponen Per Baris (`date-mask-input.svelte`)

| Baris | Potongan Kode | Keterangan Fungsi |
| :--- | :--- | :--- |
| `43–53` | `maskedText`, `lastSyncedDate`, `lastSyncedFormat`, `isOpen`, `viewYear`, `viewMonth` | `maskedText` menampung teks mentah yang sedang diketik (`"15/11/2026"`), sementara `lastSyncedDate` & `lastSyncedFormat` mencatat state terakhir yang sudah disinkronkan agar `$effect` tidak menimpa ketikan user. |
| `56–94` | `$effect(() => { ... })` | Mendeteksi perubahan `value` atau `format` **dari luar komponen**: jika `value` di-reset menjadi `null`, teks dan error dikosongkan; jika `format` berubah antara `DD/MM/YYYY` ↔ `YYYY-MM-DD`, teks otomatis dikonversi ke format baru tanpa kehilangan angka yang sudah diketik. |
| `102–106` | `shiftMonth(delta)` | Menggeser bulan/tahun tampilan pada popup kalender. |
| `108–133` | `function handleInput(event)` | Memanggil `applyDateMask()` untuk menyaring non-angka dan menyisipkan `/` atau `-`. Saat panjang belum mencapai `10` karakter, `value` dikosongkan sementara (`null`) tanpa memunculkan error; saat genap `10` karakter, `parseMaskedDate()` memvalidasi bulan `1–12`, jumlah hari per bulan, dan kabisat. |
| `135–139` | `function handleBlur()` | Jika pengguna berpindah fokus (`blur`) saat teks masih setengah jalan (`1..9` karakter), menampilkan error `Format belum lengkap`. |
| `141–160` | `pickFromCalendar(day)` & `clearDate()` | Mengisi `value`, memperbarui `maskedText`, menghapus `error`, lalu menutup popup kalender ketika memilih tanggal atau klik `Kosongkan`. |
| `178–211` | `<div class="flex items-center gap-1.5"> <Input ... /> <Button ... /> </div>` | Menyusun `<Input>` dengan `flex-1` (berborder merah `aria-invalid` saat `error` terisi) tepat di sebelah kiri `<Button>` ikon `<Calendar />` berukuran `36×36 px` (`h-9 w-9 shrink-0`). |
| `213–215` | `{#if showErrorMessage && error} <p role="alert" ...>{error}</p> {/if}` | Menampilkan pesan kesalahan aksesibel langsung di bawah input bila diaktifkan. |
| `217–278` | Popup Kalender `{#if isOpen && !disabled}` | Sama seperti `DatePicker`, menampilkan grid kalender `z-50` di bawah input dengan tombol cepat `Hari Ini` & `Kosongkan`. |

---

## 8. Input Rentang Tanggal Dari–Sampai (`DateRangePicker` — 6)

File: `src/lib/components/form-inputs/date-range-picker.svelte`

Pemilih rentang dua tanggal (`start` dan `end`) dengan *highlight* rentang di kalender dan tombol *preset* cepat (`Hari Ini`, `7 Hari Terakhir`, `30 Hari Terakhir`, `Bulan Ini`).

### Daftar Props

| Nama Prop | Tipe Data | Default | Bindable | Fungsi |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | `'date-range-picker'` | Tidak | ID tombol trigger rentang tanggal. |
| `start` | `Date \| null` | `null` | **Ya** (`bind:start`) | Tanggal awal periode. |
| `end` | `Date \| null` | `null` | **Ya** (`bind:end`) | Tanggal akhir periode. |
| `format` | `DateFormatOption` | `'DD MMM YYYY'` | Tidak | Format teks tanggal di tombol trigger. |
| `placeholder` | `string` | `'Pilih rentang tanggal...'` | Tidak | Teks saat `start` maupun `end` belum dipilih. |
| `align` | `'left' \| 'right'` | `'left'` | Tidak | Penjajaran horizontal popup kalender pada layar `>= md`. |
| `disabled` | `boolean` | `false` | Tidak | Menonaktifkan input rentang tanggal. |
| `class` | `string` | `''` | Tidak | Class CSS tambahan tombol trigger. |

### Contoh Pemakaian

```svelte
<script lang="ts">
	import { Label } from '#lib/components/ui/label/index.js';
	import { DateRangePicker, countDaysInclusive } from '#lib/components/form-inputs/index.js';

	let periodeDari = $state<Date | null>(new Date(2026, 10, 10));
	let periodeSampai = $state<Date | null>(new Date(2026, 10, 18));
	const totalHari = $derived(countDaysInclusive(periodeDari, periodeSampai));
</script>

<Label for="periode-laporan">Periode Laporan</Label>
<DateRangePicker
	id="periode-laporan"
	bind:start={periodeDari}
	bind:end={periodeSampai}
	format="DD MMM YYYY"
/>
<p class="text-xs text-muted-foreground">Total durasi: {totalHari} hari</p>
```

### Keterangan Kode Internal Komponen Per Baris (`date-range-picker.svelte`)

| Baris | Potongan Kode | Keterangan Fungsi |
| :--- | :--- | :--- |
| `43–48` | `$effect(() => { if (start && ...) { viewYear = ...; viewMonth = ...; } })` | Mengarahkan bulan tampilan kalender otomatis mengikuti `start` ketika nilai awal diubah dari luar komponen. |
| `51–56` | `const formattedRange = $derived.by(...)` | Menyusun label tampilan: kosong bila belum ada `start`, `"{start} — Pilih tanggal akhir"` bila baru memilih tanggal pertama, dan `"{start}  s/d  {end}"` jika keduanya terisi. |
| `64–75` | `function pickDate(day)` | Logika pemilihan dua-klik cerdas: klik 1 memulai rentang baru (`start = picked; end = null`); jika klik ke-2 lebih kecil dari `start`, otomatis menukar posisi agar `start <= end`; selain itu menutup rentang (`end = picked`). |
| `77–97` | `function applyPreset(preset)` | Mengisi `start` dan `end` sekaligus untuk preset `'today'`, `'last7'`, `'last30'`, serta awal–akhir bulan berjalan (`'thisMonth'`). |
| `140–153` | Baris Tombol Preset Cepat | Merender 4 tombol preset di bagian paling atas popover kalender (`w-80`). |
| `185–205` | Grid Kalender (`isStart`, `isEnd`, `inRange`) | Mewarnai tanggal ujung (`start`/`end`) dengan warna utama `bg-primary` dan hari-hari di antaranya dengan `bg-primary/15`. |
| `207–220` | Tombol `Reset Rentang` & `Terapkan` | Mengosongkan kembali `start`/`end` atau menutup popover kalender setelah pengguna selesai memilih rentang. |

---

## 9. Input Tanggal & Waktu (`DateTimePicker` — 7)

File: `src/lib/components/form-inputs/date-time-picker.svelte`

Pemilih tanggal dan waktu (`jam` `00..23` serta `menit` `00..59`) dalam satu popup terpadu dengan tombol pintasan `Waktu Sekarang`.

### Daftar Props

| Nama Prop | Tipe Data | Default | Bindable | Fungsi |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | `'date-time-picker'` | Tidak | ID tombol trigger; juga dipakai sebagai prefix `name` select jam (`${id}-hours`) & menit (`${id}-minutes`). |
| `date` | `Date \| null` | `null` | **Ya** (`bind:date`) | Tanggal terpilih. |
| `hours` | `number` | `0` | **Ya** (`bind:hours`) | Nilai jam (`0` sampai `23`). |
| `minutes` | `number` | `0` | **Ya** (`bind:minutes`) | Nilai menit (`0` sampai `59`). |
| `format` | `DateFormatOption` | `'DD/MM/YYYY'` | Tidak | Format tanggal di trigger sebelum pemisah jam `• HH:mm`. |
| `placeholder` | `string` | `'Pilih tanggal dan waktu...'` | Tidak | Teks saat `date` masih `null`. |
| `align` | `'left' \| 'right'` | `'right'` | Tidak | Penjajaran horizontal popup pada layar `>= md`. |
| `disabled` | `boolean` | `false` | Tidak | Menonaktifkan tombol pemilih tanggal dan waktu. |
| `class` | `string` | `''` | Tidak | Class CSS tambahan pada tombol trigger. |

### Contoh Pemakaian

```svelte
<script lang="ts">
	import { Label } from '#lib/components/ui/label/index.js';
	import { DateTimePicker } from '#lib/components/form-inputs/index.js';

	let jadwalMeeting = $state<Date | null>(new Date(2026, 10, 15));
	let jam = $state(14);
	let menit = $state(30);
</script>

<Label for="jadwal-meeting">Jadwal Pengiriman / Meeting</Label>
<DateTimePicker
	id="jadwal-meeting"
	bind:date={jadwalMeeting}
	bind:hours={jam}
	bind:minutes={menit}
	format="DD/MM/YYYY"
/>
```

### Keterangan Kode Internal Komponen Per Baris (`date-time-picker.svelte`)

| Baris | Potongan Kode | Keterangan Fungsi |
| :--- | :--- | :--- |
| `12–14` | `DAY_NAMES`, `HOURS` (24 item), `MINUTES` (60 item) | Menghasilkan opsi lengkap `0..23` untuk dropdown jam dan `0..59` untuk dropdown menit. |
| `62–66` | `function pickDay(day)` | Memilih tanggal **tanpa langsung menutup popup** agar pengguna tetap bisa menyetel jam & menit di bawah kalender sebelum menekan `Selesai`. |
| `68–75` | `function setNow()` | Menyetel `date`, `hours`, `minutes`, dan bulan tampilan kalender langsung ke waktu saat ini (`new Date()`). |
| `165–194` | Dropdown Jam (`name={`${id}-hours`}`), Menit (`name={`${id}-minutes`}`), & Tombol `Waktu Sekarang` | Memungkinkan pemilihan jam dan menit presisi berformat dua digit (`padStart(2, '0')`). |
| `196–198` | Tombol `Selesai` | Menutup popover setelah tanggal dan jam selesai diatur. |

---

## 10. Input Modal Search API Lazy Load (`AsyncModalLookup<T>`)

File: `src/lib/components/form-inputs/async-modal-lookup.svelte`

Input read-only dan tombol `Cari ...` yang saat diklik membuka **modal dialog pencarian layar penuh** berisi input ketik (debounce `300ms`), chip filter kategori opsional, daftar item scroll *lazy load*, serta navigasi keyboard (`ArrowUp`/`ArrowDown`/`Enter`/`Escape`).

### Daftar Props

| Nama Prop | Tipe Data | Default | Bindable | Fungsi |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | `'async-modal-lookup'` | Tidak | ID input utama sekaligus prefix ID judul modal & input search modal. |
| `endpoint` | `string` | *(Wajib)* | Tidak | Endpoint API sumber data, mis. `'/api/master-data?type=produk'`. |
| `selected` | `T \| null` | `null` | **Ya** (`bind:selected`) | Objek item terpilih saat ini. |
| `onSelect` | `(item: T \| null) => void` | `undefined` | Tidak | Callback saat item dipilih atau dihapus (`X`). |
| `categories` | `readonly string[]` | `[]` | Tidak | Daftar tombol filter kategori di dalam modal (bila kosong, bar filter kategori disembunyikan). |
| `categoryParam` | `string` | `'kategori'` | Tidak | Nama query parameter API untuk filter kategori. |
| `modalTitle` | `string` | `'Pencarian Data (Lazy Load API)'` | Tidak | Judul header modal. |
| `modalDescription` | `string` | `'Pilih item dari daftar di bawah ini.'` | Tidak | Subjudul di bawah header modal. |
| `placeholder` | `string` | `'Klik untuk membuka modal pencarian...'` | Tidak | Placeholder input read-only utama. |
| `searchPlaceholder` | `string` | `'Ketik kata kunci pencarian...'` | Tidak | Placeholder kotak pencarian di dalam modal. |
| `buttonLabel` | `string` | `'Cari Data'` | Tidak | Teks tombol di kanan input utama. |
| `entityLabel` | `string` | `'data'` | Tidak | Nama entitas pada informasi jumlah total dan loading state. |
| `limit` | `number` | `8` | Tidak | Jumlah baris yang diambil per halaman API. |
| `disabled` | `boolean` | `false` | Tidak | Menonaktifkan input, tombol buka modal, dan menyembunyikan tombol clear `X`. |
| `getKey` | `(item: T) => string` | `(item) => String(item.id ?? '')` | Tidak | Pengambil key unik tiap baris item. |
| `getDisplayValue` | `(item: T) => string` | Otomatis `kode — judul` atau `judul` | Tidak | Opsional: menentukan format teks item terpilih pada input utama. |
| `getCode` | `(item: T) => string` | `undefined` | Tidak | Opsional: kode monospace di depan judul (mis. SKU). |
| `getTitle` | `(item: T) => string` | *(Wajib)* | Tidak | Judul utama baris item di dalam modal. |
| `getDescription` | `(item: T) => string` | `undefined` | Tidak | Opsional: deskripsi 1 baris di bawah judul pada setiap item modal. |
| `getBadge` | `(item: T) => string` | `undefined` | Tidak | Opsional: teks badge kategori di bawah deskripsi. |
| `getMeta` | `(item: T) => string` | `undefined` | Tidak | Opsional: informasi metadata (mis. lokasi gudang & stok). |
| `getRightPrimary` | `(item: T) => string` | `undefined` | Tidak | Opsional: teks tebal di kanan kartu item (mis. harga). |
| `getRightSecondary` | `(item: T) => string` | `undefined` | Tidak | Opsional: teks kecil di bawah `getRightPrimary` (mis. satuan `per unit`). |

### Contoh Pemakaian

```svelte
<script lang="ts">
	import {
		AsyncModalLookup,
		formatThousandSeparator,
		type ProdukItem
	} from '#lib/components/form-inputs/index.js';
	import { Label } from '#lib/components/ui/label/index.js';

	const KATEGORI = ['Semua', 'Perangkat Keras', 'Lisensi Software', 'Layanan Cloud'] as const;
	let produk = $state<ProdukItem | null>(null);
</script>

<Label for="lookup-barang">Barang / Layanan</Label>
<AsyncModalLookup
	id="lookup-barang"
	endpoint="/api/master-data?type=produk"
	bind:selected={produk}
	categories={KATEGORI}
	modalTitle="Pilih Katalog Produk"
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
```

### Keterangan Kode Internal Komponen (`async-modal-lookup.svelte`)

| Baris | Potongan Kode | Keterangan Fungsi |
| :--- | :--- | :--- |
| `1` | `<script lang="ts" generics="T extends Record<string, any>">` | Membuat modal bersifat generik agar dapat digunakan untuk Katalog Produk, Daftar Aset, Data Karyawan, dll. |
| `58–81` | `initCategories`, state modal & `displayText` (`$derived.by`) | Menetapkan kategori aktif default ke elemen pertama `categories` serta merakit teks tampilan pada kotak input utama. |
| `83–86` | `scrollToHighlighted()` | Menggulir daftar di dalam modal secara otomatis agar item yang sedang dipilih keyboard (`data-lookup-index`) selalu tampak. |
| `88–145` | `fetchItems(targetPage, query, kategori, append)` | Menyusun query string API (termasuk parameter `categoryParam` bila `categories` tidak kosong) dengan mekanisme pengaman `activeRequestId`. |
| `147–173` | `openModal()`, `closeModal()`, `handleSearchInput()`, `handleSelectKategori()` | Membuka dialog sekaligus fetch halaman 1 + fokus ke kotak search, mendebounce ketikan `300ms`, serta mengambil ulang data dari halaman 1 saat tab kategori diganti. |
| `189–218` | `handleKeydown(event)` | Mengatur navigasi `ArrowDown` (disertai prefetch otomatis halaman berikutnya saat 2 item dari bawah), `ArrowUp`, `Escape`, serta `Enter` yang melewati kontrol ber-atribut `data-modal-control` (tombol close dan tombol kategori). |
| `227–266` | Baris Input Utama + Tombol `Cari Data` + Tombol `X` | Membuka modal ketika input maupun tombol diklik; tombol `X` muncul otomatis begitu `selected` bernilai non-null. |
| `268–449` | Overlay Modal (`fixed inset-0 z-50`) & Dialog `role="dialog" aria-modal="true"` | Backdrop klik-untuk-tutup, header modal, input search + chip kategori, container scroll `overflow-y-auto` daftar item, serta tombol/indikator muat halaman berikutnya. |

---

## 11. Kontrak Endpoint API Lazy Load

Agar `AsyncSelect` dan `AsyncModalLookup` dapat langsung bekerja dengan endpoint backend Anda:

### Request (Query Parameters yang Dikirim Komponen)

| Parameter | Contoh | Sumber |
| :--- | :--- | :--- |
| `page` | `1`, `2`, `3` | Nomor halaman yang diminta (*1-based index*). |
| `limit` | `8` | Sesuai prop `limit` (default `8`). |
| `q` | `'nusantara'` | Kata kunci dari input search (string kosong jika tidak mencari). |
| `<categoryParam>` | `'Perangkat Keras'` | Hanya dikirim oleh `AsyncModalLookup` bila prop `categories` diisi. |

### Response JSON yang Diharapkan

```json
{
  "items": [
    { "id": "cust-001", "kode": "CUST-2026-001", "nama": "PT Nusantara Teknologi Mandiri" }
  ],
  "page": 1,
  "total": 36,
  "hasMore": true
}
```

- **`items`**: array objek item untuk halaman saat ini.
- **`page`**: nomor halaman yang dikembalikan server.
- **`total`**: total seluruh data yang cocok dengan filter (untuk teks `"Menampilkan X dari Y"`).
- **`hasMore`**: `true` jika masih ada halaman selanjutnya untuk infinite scroll.

---

## 12. Dokumentasi Fungsi Helper (`date-formatting.ts`)

File: `src/lib/components/form-templates/date-formatting.ts` (semuanya turut diekspor melalui `#lib/components/form-inputs/index.js`).

| Nama Fungsi | Parameter & Tipe | Kembalian | Penjelasan Cara Kerja |
| :--- | :--- | :--- | :--- |
| `formatDateCustom` | `(date: Date \| null, format: DateFormatOption)` | `string` | Mengembalikan string kosong bila `date` null/invalid; memformat menjadi `'DD/MM/YYYY'`, `'YYYY-MM-DD'`, `'DD MMM YYYY'`, atau `'dddd, DD MMMM YYYY'` memakai daftar nama hari & bulan Indonesia. |
| `formatDateTimeCustom` | `(date: Date \| null, hours: number, minutes: number, format: DateFormatOption)` | `string` | Memanggil `formatDateCustom` lalu menggabungkannya dengan waktu 2 digit, contoh: `"15/11/2026 • 14:30"`. |
| `applyDateMask` | `(rawInput: string, maskFormat: DateMaskFormat)` | `string` | Menghapus semua karakter selain angka (`\D`), membatasi maksimal 8 digit, lalu menyisipkan `-` (`YYYY-MM-DD`) atau `/` (`DD/MM/YYYY`) sesuai posisi digit. |
| `parseMaskedDate` | `(maskedValue: string, maskFormat: DateMaskFormat)` | `{ date: Date \| null; error: string }` | Mengecek panjang string (`10` karakter), mem-parse regex pola tanggal, memeriksa rentang tahun `1900..2100` & bulan `1..12`, lalu mengecek batas hari maksimum di bulan/tahun tersebut (`new Date(year, month, 0).getDate()`, termasuk kabisat 28/29 Feb). |
| `formatThousandSeparator` | `(num: number \| string, locale = 'id-ID')` | `string` | Mengembalikan string kosong bila nilai `<= 0` atau tidak valid, lalu memformat angka dengan `Intl.NumberFormat(locale).format(clean)`. |
| `angkaKeTerbilang` | `(nilai: number, suffix = 'rupiah')` | `string` | Mengubah bilangan bulat menjadi kalimat terbilang Bahasa Indonesia (satuan hingga triliunan) lengkap dengan huruf kapital di awal dan akhiran `suffix`. |
| `countDaysInclusive` | `(start: Date \| null, end: Date \| null)` | `number` | Menghitung selisih hari inklusif antara `start` dan `end` (`+ 1`), menormalkan jam ke `00:00:00` agar perbedaan jam tidak menggeser hitungan hari. |
| `getCalendarDays` | `(year: number, month: number)` | `{ date: Date; currentMonth: boolean }[]` | Menghasilkan tepat `42` sel hari (`6 baris × 7 kolom`) mulai Senin, berisi sisa hari bulan sebelumnya (`currentMonth: false`), semua hari bulan aktif (`currentMonth: true`), dan awal bulan berikutnya (`currentMonth: false`). |
| `getMonthYearLabel` | `(year: number, month: number)` | `string` | Menggabungkan nama bulan panjang Bahasa Indonesia dan tahun, misalnya `"November 2026"`. |
| `isSameDay` | `(a: Date \| null, b: Date \| null)` | `boolean` | Membandingkan tahun, bulan, dan tanggal kalender antara dua `Date` tanpa mempedulikan jam/menit. |
| `isDateInRange` | `(day: Date, start: Date \| null, end: Date \| null)` | `boolean` | Mengecek apakah `day` berada di antara `start` dan `end` secara inklusif (aman meskipun urutan `start`/`end` tertukar). |

---

## 13. Contoh Form Gabungan Siap Pakai

Berikut contoh halaman Svelte lengkap (`+page.svelte`) yang menggabungkan seluruh komponen *reusable*:

```svelte
<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Label } from '#lib/components/ui/label/index.js';
	import {
		NativeSelect,
		CurrencyInput,
		DatePicker,
		DateMaskInput,
		DateRangePicker,
		DateTimePicker,
		AsyncSelect,
		AsyncModalLookup,
		type PelangganItem,
		type ProdukItem,
		formatThousandSeparator
	} from '#lib/components/form-inputs/index.js';

	let nomorDokumen = $state('PO-2026-001');
	let departemen = $state('Teknologi Informasi (IT)');
	let pelanggan = $state<PelangganItem | null>(null);
	let alamatPengiriman = $state('');
	let produk = $state<ProdukItem | null>(null);
	let totalAnggaran = $state<number>(15_000_000);
	let tglDokumen = $state<Date | null>(new Date());
	let tglLahirPic = $state<Date | null>(null);
	let kontrakMulai = $state<Date | null>(null);
	let kontrakSelesai = $state<Date | null>(null);
	let jadwalKirim = $state<Date | null>(new Date());
	let jamKirim = $state(9);
	let menitKirim = $state(0);

	function handlePilihPelanggan(item: PelangganItem | null) {
		pelanggan = item;
		alamatPengiriman = item?.alamat ?? '';
	}

	function handlePilihProduk(item: ProdukItem | null) {
		produk = item;
		if (item) {
			totalAnggaran = item.harga;
		}
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		console.log({
			nomorDokumen,
			departemen,
			pelangganId: pelanggan?.id ?? null,
			alamatPengiriman,
			produkId: produk?.id ?? null,
			totalAnggaran,
			tglDokumen,
			tglLahirPic,
			kontrakMulai,
			kontrakSelesai,
			jadwalKirim,
			waktuKirim: `${String(jamKirim).padStart(2, '0')}:${String(menitKirim).padStart(2, '0')}`
		});
	}
</script>

<form onsubmit={handleSubmit} class="mx-auto max-w-3xl space-y-6 p-6">
	<Card.Root class="overflow-visible">
		<Card.Header>
			<Card.Title>Form Pengadaan Baru</Card.Title>
		</Card.Header>
		<Card.Content class="grid gap-4 md:grid-cols-2">
			<div class="space-y-1.5">
				<Label for="doc-no">Nomor Dokumen</Label>
				<Input id="doc-no" bind:value={nomorDokumen} />
			</div>

			<div class="space-y-1.5">
				<Label for="dept">Departemen</Label>
				<NativeSelect
					id="dept"
					bind:value={departemen}
					options={['Teknologi Informasi (IT)', 'Keuangan', 'Operasional']}
				/>
			</div>

			<div class="space-y-1.5">
				<Label for="klien">Pelanggan (Lazy Select)</Label>
				<AsyncSelect
					id="klien"
					endpoint="/api/master-data?type=pelanggan"
					selected={pelanggan}
					onSelect={handlePilihPelanggan}
					getLabel={(p: PelangganItem) => p.nama}
					getCode={(p: PelangganItem) => p.kode}
					getSubtitle={(p: PelangganItem) => `${p.kota} • PIC: ${p.pic}`}
				/>
			</div>

			<div class="space-y-1.5">
				<Label for="alamat">Alamat Pengiriman (Auto-Fill)</Label>
				<Input id="alamat" bind:value={alamatPengiriman} />
			</div>

			<div class="space-y-1.5 md:col-span-2">
				<Label for="barang">Pilih Produk (Modal Lookup)</Label>
				<AsyncModalLookup
					id="barang"
					endpoint="/api/master-data?type=produk"
					selected={produk}
					onSelect={handlePilihProduk}
					categories={['Semua', 'Perangkat Keras', 'Lisensi Software']}
					getCode={(p: ProdukItem) => p.sku}
					getTitle={(p: ProdukItem) => p.nama}
					getRightPrimary={(p: ProdukItem) => `Rp ${formatThousandSeparator(p.harga)}`}
				/>
			</div>

			<div class="space-y-1.5">
				<Label for="anggaran">Total Anggaran</Label>
				<CurrencyInput id="anggaran" bind:value={totalAnggaran} currency="IDR" />
			</div>

			<div class="space-y-1.5">
				<Label for="tgl-doc">Tanggal Dokumen (Klik)</Label>
				<DatePicker id="tgl-doc" bind:value={tglDokumen} align="right" />
			</div>

			<div class="space-y-1.5">
				<Label for="tgl-mask">Tanggal Mask + Kalender</Label>
				<DateMaskInput id="tgl-mask" bind:value={tglLahirPic} format="DD/MM/YYYY" align="left" />
			</div>

			<div class="space-y-1.5">
				<Label for="rentang">Masa Kontrak</Label>
				<DateRangePicker id="rentang" bind:start={kontrakMulai} bind:end={kontrakSelesai} align="right" />
			</div>

			<div class="space-y-1.5 md:col-span-2">
				<Label for="dt-kirim">Jadwal & Jam Pengiriman</Label>
				<DateTimePicker
					id="dt-kirim"
					bind:date={jadwalKirim}
					bind:hours={jamKirim}
					bind:minutes={menitKirim}
					align="left"
				/>
			</div>
		</Card.Content>
		<Card.Footer class="justify-end">
			<Button type="submit">Simpan Pengadaan</Button>
		</Card.Footer>
	</Card.Root>
</form>
```

### Keterangan Alur Kerja Form Gabungan (Per Baris Utama)

| Bagian / Baris | Fungsi |
| :--- | :--- |
| Import `#lib/components/form-inputs/index.js` | Cukup satu baris import untuk mengambil seluruh 8 jenis komponen input plus tipe dan helper `formatThousandSeparator`. |
| State `$state(...)` (`nomorDokumen` s/d `menitKirim`) | Setiap field terikat ke state reaktif Svelte 5 tersendiri sehingga siap dikonsumsi saat `submit` maupun untuk validasi real-time. |
| `handlePilihPelanggan` & `handlePilihProduk` | Callback `onSelect` menjalankan *auto-fill* ke field lain (`alamatPengiriman` dan `totalAnggaran`) secara instan begitu item dipilih. |
| `<Card.Root class="overflow-visible">` | Penting agar popup dropdown `AsyncSelect`, `DatePicker`, `DateMaskInput`, `DateRangePicker`, dan `DateTimePicker` bisa melayang melampaui batas card tanpa terpotong. |
| `handleSubmit` (`event.preventDefault()`) | Mengumpulkan nilai bersih dari seluruh komponen (termasuk `totalAnggaran` bertipe angka murni dan `Date \| null`) ke dalam payload JSON siap kirim ke API. |
