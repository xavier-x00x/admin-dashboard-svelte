# Panduan Lengkap & Komprehensif Sidebar (shadcn-svelte) untuk Pemula

Dokumen ini merupakan panduan lengkap langkah demi langkah untuk menguasai komponen **Sidebar** di `shadcn-svelte` (SvelteKit 2 & Svelte 5 Runes). Panduan ini mencakup contoh **Sub-Menu (menu bersarang / accordion)**, **Menu Badge (notifikasi)**, **Menu Action (tombol aksi cepat)**, **Group Action**, **Input Pencarian**, hingga **Menu Skeleton (loading)**.

---

## 1. Konsep Dasar & Mental Model (Balok LEGO)

Sidebar di `shadcn-svelte` dibangun dengan pendekatan **komposisi modular**. Setiap elemen memiliki peran spesifik dan dapat digabungkan secara fleksibel:

```text
<Sidebar.Provider>                    <-- [Wajib] Pengelola state buka/tutup & responsif HP
  │
  ├── <AppSidebar />                  <-- Komponen bilah samping Anda
  │     └── <Sidebar.Root>
  │           ├── <Sidebar.Header />   (Logo & Input Pencarian)
  │           ├── <Sidebar.Content />  (Wadah scrollable untuk grup-grup menu)
  │           │     ├── <Sidebar.Group>
  │           │     │     ├── <Sidebar.GroupLabel> & <Sidebar.GroupAction>
  │           │     │     └── <Sidebar.Menu>
  │           │     │           ├── <Sidebar.MenuItem> (Menu Biasa / Badge / Action)
  │           │     │           └── <Collapsible.Root> (Menu Bersarang / Sub-Menu)
  │           │     │                 └── <Sidebar.MenuSub>
  │           │     └── <Sidebar.Separator />
  │           ├── <Sidebar.Footer />   (Profil User & Dropdown Logout)
  │           └── <Sidebar.Rail />     (Rel tepi untuk klik toggle cepat)
  │
  └── <Sidebar.Inset>                 <-- Area konten utama halaman
        ├── <header>
        │     └── <Sidebar.Trigger />  (Tombol hamburger buka/tutup sidebar)
        └── <main>
              {@render children()}     (Halaman aktif / +page.svelte)
```

> [!IMPORTANT]
> **Komponen yang Wajib Ada:**
> 1. `<Sidebar.Provider>`: Harus membungkus seluruh halaman di `+layout.svelte`.
> 2. `<Sidebar.Inset>`: Harus membungkus konten utama agar lebar halaman tidak tertimpa saat sidebar mengecil/melebar.

---

## 2. Tabel Anatomi Seluruh Komponen Sidebar

| Komponen | Kegunaan |
| :--- | :--- |
| `Sidebar.Provider` | Pembungkus luar penyedia state (`open`, `isMobile`, shortcut `Ctrl+B`). |
| `Sidebar.Root` | Kontainer fisik sidebar (`collapsible="icon"` atau `"offcanvas"`). |
| `Sidebar.Header` | Bagian atas untuk logo atau input pencarian. |
| `Sidebar.Content` | Area tengah yang otomatis memiliki scrollbar saat menu banyak. |
| `Sidebar.Footer` | Bagian bawah, ideal untuk profil akun atau info versi. |
| `Sidebar.Group` | Pengelompokan bagian menu (misal: "Utama", "Manajemen Proyek"). |
| `Sidebar.GroupLabel` | Judul teks kecil di atas kelompok menu. |
| `Sidebar.GroupAction` | Tombol aksi kecil di samping `GroupLabel` (contoh: ikon `+` Tambah). |
| `Sidebar.Menu` | Elemen `<ul>` semantik untuk daftar item menu. |
| `Sidebar.MenuItem` | Elemen `<li>` pembungkus tombol menu. |
| `Sidebar.MenuButton` | Tombol menu yang diklik pengguna (mendukung ikon, teks, dan tooltip). |
| `Sidebar.MenuBadge` | Lencana angka/status (contoh: "12 Baru", "Pro", "Pending"). |
| `Sidebar.MenuAction` | Tombol aksi di sisi kanan item menu (contoh: opsi titik tiga `...`). |
| `Sidebar.MenuSub` | Wadah `<ul>` untuk sub-menu bertingkat (anak menu). |
| `Sidebar.MenuSubItem` | Elemen `<li>` pembungkus sub-menu. |
| `Sidebar.MenuSubButton` | Tombol/tautan `<a>` untuk sub-menu. |
| `Sidebar.MenuSkeleton` | Placeholder animasi loading saat data menu sedang dimuat. |
| `Sidebar.Input` | Input form pencarian khusus sidebar. |
| `Sidebar.Separator` | Garis pemisah antar grup menu. |
| `Sidebar.Rail` | Garis vertikal di tepi sidebar untuk klik cepat ciut/buka. |
| `Sidebar.Trigger` | Tombol ikon hamburger resmi untuk toggle sidebar. |

---

## 3. Contoh Praktis Komponen per Fitur

### A. Contoh Sub-Menu Bertingkat (Collapsible Accordion)
Untuk membuat menu yang bisa diklik lalu membuka daftar sub-menu di bawahnya dengan animasi panah rotasi, gabungkan dengan komponen `Collapsible`:

```svelte
<script lang="ts">
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import * as Collapsible from '#lib/components/ui/collapsible/index.js';
	import { CreditCard, ChevronRight } from '@lucide/svelte';
</script>

<Collapsible.Root class="group/collapsible">
	<Sidebar.MenuItem>
		<Collapsible.Trigger>
			{#snippet child({ props })}
				<Sidebar.MenuButton {...props} tooltipContent="Manajemen Transaksi">
					<CreditCard class="size-4" />
					<span>Manajemen Transaksi</span>
					<!-- Panah otomatis berputar 90 derajat saat collapsible terbuka -->
					<ChevronRight class="ml-auto size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
				</Sidebar.MenuButton>
			{/snippet}
		</Collapsible.Trigger>

		<!-- Daftar Sub-Menu -->
		<Collapsible.Content>
			<Sidebar.MenuSub>
				<Sidebar.MenuSubItem>
					<Sidebar.MenuSubButton href="/transaksi">
						<span>Semua Transaksi</span>
					</Sidebar.MenuSubButton>
				</Sidebar.MenuSubItem>
				<Sidebar.MenuSubItem>
					<Sidebar.MenuSubButton href="/transaksi/pending">
						<span>Menunggu Verifikasi</span>
					</Sidebar.MenuSubButton>
				</Sidebar.MenuSubItem>
				<Sidebar.MenuSubItem>
					<Sidebar.MenuSubButton href="/transaksi/refund">
						<span>Pengembalian Dana</span>
					</Sidebar.MenuSubButton>
				</Sidebar.MenuSubItem>
			</Sidebar.MenuSub>
		</Collapsible.Content>
	</Sidebar.MenuItem>
</Collapsible.Root>
```

#### 🌟 Pola Adaptif: Otomatis Dropdown Flyout saat Sidebar Ditutup (Mode Ikon)
Jika sidebar mengecil jadi ikon (`collapsible="icon"`), accordion vertikal tidak lagi memiliki ruang untuk melebar ke bawah. Solusi terbaik adalah **mengubah sub-menu menjadi dropdown flyout melayang ke samping kanan** dengan memeriksa `sidebar.state === 'collapsed'`:

```svelte
<script lang="ts">
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import * as Collapsible from '#lib/components/ui/collapsible/index.js';

	// Cek state reaktif sidebar
	const sidebar = Sidebar.useSidebar();
</script>

{#if sidebar.state === 'collapsed' && !sidebar.isMobile}
	<!-- 1. KONDISI SIDEBAR MENUTUP: Buka Sub-Menu sebagai Flyout Dropdown ke Kanan -->
	<Sidebar.MenuItem>
		<DropdownMenu.Root>
			<DropdownMenu.Trigger>
				{#snippet child({ props })}
					<Sidebar.MenuButton {...props} tooltipContent="Manajemen Transaksi">
						<CreditCard class="size-4" />
						<span>Manajemen Transaksi</span>
					</Sidebar.MenuButton>
				{/snippet}
			</DropdownMenu.Trigger>
			<DropdownMenu.Content side="right" align="start" sideOffset={8} class="w-56! min-w-48 p-1.5 shadow-lg">
				<DropdownMenu.Label class="px-2 py-1.5 text-xs font-semibold text-muted-foreground">
					Manajemen Transaksi
				</DropdownMenu.Label>
				<DropdownMenu.Separator class="my-1" />
				<DropdownMenu.Item class="cursor-pointer text-xs">
					<a href="/transaksi" class="flex w-full items-center py-0.5">Semua Transaksi</a>
				</DropdownMenu.Item>
				<DropdownMenu.Item class="cursor-pointer text-xs">
					<a href="/transaksi/pending" class="flex w-full items-center py-0.5">Menunggu Verifikasi</a>
				</DropdownMenu.Item>
				<DropdownMenu.Item class="cursor-pointer text-xs">
					<a href="/transaksi/refund" class="flex w-full items-center py-0.5">Pengembalian Dana</a>
				</DropdownMenu.Item>
			</DropdownMenu.Content>
		</DropdownMenu.Root>
	</Sidebar.MenuItem>
{:else}
	<!-- 2. KONDISI SIDEBAR TERBUKA: Buka Sub-Menu sebagai Accordion Biasa -->
	<Collapsible.Root class="group/collapsible">
		<!-- ... blok Collapsible seperti di atas ... -->
	</Collapsible.Root>
{/if}
```

---

### B. Contoh Menu Badge (Label Notifikasi / Status)
Gunakan `<Sidebar.MenuBadge>` di dalam `<Sidebar.MenuItem>` setelah `<Sidebar.MenuButton>`:

```svelte
<Sidebar.MenuItem>
	<Sidebar.MenuButton tooltipContent="Kotak Masuk">
		{#snippet child({ props })}
			<a href="/pesan" {...props}>
				<Mail class="size-4" />
				<span>Kotak Masuk</span>
			</a>
		{/snippet}
	</Sidebar.MenuButton>
	<!-- Badge notifikasi angka merah / penanda status -->
	<Sidebar.MenuBadge class="bg-rose-500/10 text-rose-600 dark:text-rose-400">
		12
	</Sidebar.MenuBadge>
</Sidebar.MenuItem>
```

---

### C. Contoh Menu Action (Tombol Opsi Cepat pada Item)
Gunakan `<Sidebar.MenuAction>` untuk menambahkan tombol aksi (misal: titik tiga `...` atau tombol favorit) yang bisa diatur muncul hanya saat baris menu di-hover (`showOnHover`):

```svelte
<Sidebar.MenuItem>
	<Sidebar.MenuButton>
		{#snippet child({ props })}
			<a href="/proyek/mobile" {...props}>
				<Folder class="size-4" />
				<span>Aplikasi Mobile v2</span>
			</a>
		{/snippet}
	</Sidebar.MenuButton>

	<!-- Tombol titik tiga (...) yang muncul saat di-hover -->
	<Sidebar.MenuAction showOnHover title="Opsi Proyek" onclick={() => console.log('Opsi diklik')}>
		<MoreHorizontal class="size-4" />
		<span class="sr-only">Opsi Tambahan</span>
	</Sidebar.MenuAction>
</Sidebar.MenuItem>
```

---

### D. Contoh Group Action (Aksi di Judul Grup)
Ingin tombol `+` (Tambah) tepat di samping judul kelompok menu? Pasang `<Sidebar.GroupAction>` di dalam `<Sidebar.GroupLabel>`:

```svelte
<Sidebar.Group>
	<Sidebar.GroupLabel>
		<span>Proyek Internal</span>
		<!-- Tombol Tambah di kanan judul kategori -->
		<Sidebar.GroupAction title="Tambah Proyek Baru" onclick={() => alert('Buka Modal Tambah')}>
			<Plus class="size-4" />
			<span class="sr-only">Tambah Proyek</span>
		</Sidebar.GroupAction>
	</Sidebar.GroupLabel>
	<Sidebar.GroupContent>
		<!-- Daftar menu proyek... -->
	</Sidebar.GroupContent>
</Sidebar.Group>
```

---

### E. Contoh Input Pencarian di dalam Sidebar
Letakkan form pencarian di `<Sidebar.Header>` agar navigasi cepat diakses:

```svelte
<Sidebar.Header class="gap-3.5 border-b border-sidebar-border p-4">
	<!-- Input pencarian (otomatis tersembunyi saat sidebar menciut jadi ikon) -->
	<div class="relative group-data-[collapsible=icon]:hidden">
		<Search class="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground select-none" />
		<Sidebar.Input placeholder="Cari modul atau transaksi..." class="pl-8" />
	</div>
</Sidebar.Header>
```

---

### F. Contoh Menu Skeleton (Loading State)
Saat menu dimuat secara asinkron dari server/API, tampilkan animasi skeleton:

```svelte
<Sidebar.Menu>
	{#each Array(4) as _}
		<Sidebar.MenuItem>
			<!-- showIcon=true menampilkan kotak skeleton ikon di sebelah teks -->
			<Sidebar.MenuSkeleton showIcon={true} />
		</Sidebar.MenuItem>
	{/each}
</Sidebar.Menu>
```

---

## 4. Contoh Komponen Lengkap Terintegrasi (`app-sidebar.svelte`)

Berikut kode utuh [src/lib/components/app-sidebar.svelte](file:///d:/Workspace/Experimen/svelte/admin-dashboard/src/lib/components/app-sidebar.svelte) yang menggabungkan seluruh fitur di atas (Header dengan Pencarian, Menu Biasa, Menu Badge, Sub-Menu Accordion, Group Action, Menu Action, dan Dropdown Footer):

```svelte
<script lang="ts">
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import * as Collapsible from '#lib/components/ui/collapsible/index.js';
	import { Avatar, AvatarFallback, AvatarImage } from '#lib/components/ui/avatar/index.js';
	import {
		LayoutDashboard,
		CreditCard,
		Users,
		Settings,
		ChevronsUpDown,
		LogOut,
		User,
		ChevronRight,
		Search,
		Plus,
		MoreHorizontal,
		Folder,
		ShieldCheck
	} from '@lucide/svelte';

	// 1. Data Menu Navigasi (Tunggal & Bersarang)
	const menuUtama = [
		{
			title: 'Ringkasan Kinerja',
			url: '/',
			icon: LayoutDashboard,
			badge: 'Baru'
		},
		{
			title: 'Manajemen Transaksi',
			url: '#',
			icon: CreditCard,
			subItems: [
				{ title: 'Semua Transaksi', url: '/transaksi' },
				{ title: 'Menunggu Verifikasi', url: '/transaksi/pending' },
				{ title: 'Riwayat Pengembalian', url: '/transaksi/refund' }
			]
		},
		{
			title: 'Daftar Pelanggan',
			url: '#',
			icon: Users,
			subItems: [
				{ title: 'Semua Pelanggan', url: '/pelanggan' },
				{ title: 'Segmentasi VIP', url: '/pelanggan/vip' }
			]
		},
		{
			title: 'Keamanan Sistem',
			url: '/keamanan',
			icon: ShieldCheck,
			badge: 'Pro'
		}
	];

	// 2. Data Proyek Tim
	const daftarProyek = [
		{ name: 'Redesign Portal B2B', url: '/proyek/b2b' },
		{ name: 'Integrasi Payment Gateway', url: '/proyek/payment' },
		{ name: 'Aplikasi Mobile v2.0', url: '/proyek/mobile' }
	];

	// Ambil state sidebar untuk mendeteksi apakah sedang expanded atau collapsed
	const sidebar = Sidebar.useSidebar();
</script>

<Sidebar.Root collapsible="icon">
	<!-- ================= 1. HEADER & PENCARIAN ================= -->
	<Sidebar.Header class="gap-3.5 border-b border-sidebar-border p-4">
		<div class="flex items-center gap-3">
			<div class="flex h-9 w-9 items-center justify-center rounded-lg bg-primary font-bold text-primary-foreground shadow-xs">
				EA
			</div>
			<div class="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
				<span class="truncate font-semibold">Enterprise Admin</span>
				<span class="truncate text-xs text-muted-foreground">SvelteKit 2 & Svelte 5</span>
			</div>
		</div>

		<!-- Kolom Pencarian Cepat -->
		<div class="relative group-data-[collapsible=icon]:hidden">
			<Search class="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground select-none" />
			<Sidebar.Input placeholder="Cari menu & data..." class="pl-8" />
		</div>
	</Sidebar.Header>

	<!-- ================= 2. KONTEN & DAFTAR MENU ================= -->
	<Sidebar.Content>
		<!-- GRUP 1: Navigasi Utama -->
		<Sidebar.Group>
			<Sidebar.GroupLabel>Navigasi Utama</Sidebar.GroupLabel>
			<Sidebar.GroupContent>
				<Sidebar.Menu>
					{#each menuUtama as item (item.title)}
						{#if item.subItems}
							{#if sidebar.state === 'collapsed' && !sidebar.isMobile}
								<!-- MODE CIUT (IKON): Buka Sub-menu sebagai Dropdown Flyout ke Kanan -->
								<Sidebar.MenuItem>
									<DropdownMenu.Root>
										<DropdownMenu.Trigger>
											{#snippet child({ props })}
												<Sidebar.MenuButton {...props} tooltipContent={item.title}>
													<item.icon class="size-4" />
													<span>{item.title}</span>
												</Sidebar.MenuButton>
											{/snippet}
										</DropdownMenu.Trigger>
										<DropdownMenu.Content side="right" align="start" sideOffset={8} class="w-56! min-w-48 p-1.5 shadow-lg">
											<DropdownMenu.Label class="px-2 py-1.5 text-xs font-semibold text-muted-foreground">
												{item.title}
											</DropdownMenu.Label>
											<DropdownMenu.Separator class="my-1" />
											{#each item.subItems as sub (sub.title)}
												<DropdownMenu.Item class="cursor-pointer text-xs">
													<a href={sub.url} class="flex w-full items-center py-0.5">
														<span>{sub.title}</span>
													</a>
												</DropdownMenu.Item>
											{/each}
										</DropdownMenu.Content>
									</DropdownMenu.Root>
								</Sidebar.MenuItem>
							{:else}
								<!-- MODE MELEBAR (NORMAL): Buka Sub-menu sebagai Accordion Inline -->
								<Collapsible.Root class="group/collapsible">
									<Sidebar.MenuItem>
										<Collapsible.Trigger>
											{#snippet child({ props })}
												<Sidebar.MenuButton {...props} tooltipContent={item.title}>
													<item.icon class="size-4" />
													<span>{item.title}</span>
													<ChevronRight class="ml-auto size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
												</Sidebar.MenuButton>
											{/snippet}
										</Collapsible.Trigger>
										<Collapsible.Content>
											<Sidebar.MenuSub>
												{#each item.subItems as sub (sub.title)}
													<Sidebar.MenuSubItem>
														<Sidebar.MenuSubButton href={sub.url}>
															<span>{sub.title}</span>
														</Sidebar.MenuSubButton>
													</Sidebar.MenuSubItem>
												{/each}
											</Sidebar.MenuSub>
										</Collapsible.Content>
									</Sidebar.MenuItem>
								</Collapsible.Root>
							{/if}
						{:else}
							<!-- MENU TUNGGAL DENGAN BADGE -->
							<Sidebar.MenuItem>
								<Sidebar.MenuButton tooltipContent={item.title}>
									{#snippet child({ props })}
										<a href={item.url} {...props}>
											<item.icon class="size-4" />
											<span>{item.title}</span>
										</a>
									{/snippet}
								</Sidebar.MenuButton>
								{#if item.badge}
									<Sidebar.MenuBadge>{item.badge}</Sidebar.MenuBadge>
								{/if}
							</Sidebar.MenuItem>
						{/if}
					{/each}
				</Sidebar.Menu>
			</Sidebar.GroupContent>
		</Sidebar.Group>

		<Sidebar.Separator />

		<!-- GRUP 2: Proyek (Group Action + Menu Action) -->
		<Sidebar.Group class="group-data-[collapsible=icon]:hidden">
			<Sidebar.GroupLabel>
				<span>Proyek Tim</span>
				<!-- Group Action (+) -->
				<Sidebar.GroupAction title="Tambah Proyek Baru">
					<Plus class="size-4" />
					<span class="sr-only">Tambah Proyek</span>
				</Sidebar.GroupAction>
			</Sidebar.GroupLabel>
			<Sidebar.GroupContent>
				<Sidebar.Menu>
					{#each daftarProyek as proyek (proyek.name)}
						<Sidebar.MenuItem>
							<Sidebar.MenuButton>
								{#snippet child({ props })}
									<a href={proyek.url} {...props}>
										<Folder class="size-4 text-muted-foreground" />
										<span>{proyek.name}</span>
									</a>
								{/snippet}
							</Sidebar.MenuButton>
							<!-- Menu Action (...) -->
							<Sidebar.MenuAction showOnHover title="Opsi Proyek">
								<MoreHorizontal class="size-4" />
								<span class="sr-only">Opsi</span>
							</Sidebar.MenuAction>
						</Sidebar.MenuItem>
					{/each}
				</Sidebar.Menu>
			</Sidebar.GroupContent>
		</Sidebar.Group>
	</Sidebar.Content>

	<!-- ================= 3. FOOTER PROFIL PENGGUNA ================= -->
	<Sidebar.Footer>
		<Sidebar.Menu>
			<Sidebar.MenuItem>
				<DropdownMenu.Root>
					<DropdownMenu.Trigger>
						{#snippet child({ props })}
							<Sidebar.MenuButton
								size="lg"
								class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
								{...props}
							>
								<Avatar class="h-8 w-8 rounded-lg">
									<AvatarImage src="https://github.com/shadcn.png" alt="Admin" />
									<AvatarFallback class="rounded-lg">AD</AvatarFallback>
								</Avatar>
								<div class="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
									<span class="truncate font-semibold">Admin Pusat</span>
									<span class="truncate text-xs text-muted-foreground">admin@enterprise.id</span>
								</div>
								<ChevronsUpDown class="ml-auto size-4 group-data-[collapsible=icon]:hidden" />
							</Sidebar.MenuButton>
						{/snippet}
					</DropdownMenu.Trigger>
					<DropdownMenu.Content class="w-56" side="top" align="end" sideOffset={4}>
						<DropdownMenu.Label class="font-normal">
							<div class="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
								<Avatar class="h-8 w-8 rounded-lg">
									<AvatarImage src="https://github.com/shadcn.png" alt="Admin" />
									<AvatarFallback class="rounded-lg">AD</AvatarFallback>
								</Avatar>
								<div class="grid flex-1 text-left text-sm leading-tight">
									<span class="truncate font-semibold">Admin Pusat</span>
									<span class="truncate text-xs text-muted-foreground">admin@enterprise.id</span>
								</div>
							</div>
						</DropdownMenu.Label>
						<DropdownMenu.Separator />
						<DropdownMenu.Item><User class="mr-2 size-4" /> Profil Saya</DropdownMenu.Item>
						<DropdownMenu.Item><Settings class="mr-2 size-4" /> Preferensi</DropdownMenu.Item>
						<DropdownMenu.Separator />
						<DropdownMenu.Item class="text-rose-600 focus:text-rose-600">
							<LogOut class="mr-2 size-4" /> Keluar (Logout)
						</DropdownMenu.Item>
					</DropdownMenu.Content>
				</DropdownMenu.Root>
			</Sidebar.MenuItem>
		</Sidebar.Menu>
	</Sidebar.Footer>

	<!-- 4. Rel Samping -->
	<Sidebar.Rail />
</Sidebar.Root>
```

---

## 5. Pemasangan di Layout Utama (`src/routes/+layout.svelte`)

Berikut kode pemasangan di [src/routes/+layout.svelte](file:///d:/Workspace/Experimen/svelte/admin-dashboard/src/routes/+layout.svelte):

```svelte
<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import AppSidebar from '#lib/components/app-sidebar.svelte';
	import { ModeWatcher, toggleMode } from 'mode-watcher';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Sun, Moon } from '@lucide/svelte';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<ModeWatcher />

<Sidebar.Provider>
	<!-- Bilah samping navigasi -->
	<AppSidebar />

	<!-- Area konten halaman utama -->
	<Sidebar.Inset>
		<!-- Header Atas (Top Bar) -->
		<header class="flex h-16 shrink-0 items-center justify-between border-b bg-background px-4">
			<div class="flex items-center gap-2">
				<Sidebar.Trigger class="-ml-1" />
				<div class="h-4 w-px bg-border"></div>
				<span class="text-sm font-medium text-muted-foreground">Enterprise Dashboard</span>
			</div>
			<div class="flex items-center gap-3">
				<Button variant="ghost" size="icon" onclick={toggleMode} title="Toggle Mode Gelap/Terang">
					<Sun class="size-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
					<Moon class="absolute size-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
					<span class="sr-only">Toggle Mode Gelap/Terang</span>
				</Button>
			</div>
		</header>

		<!-- Main Konten Halaman (+page.svelte) -->
		<main class="flex-1 overflow-auto p-4 md:p-6">
			{@render children?.()}
		</main>
	</Sidebar.Inset>
</Sidebar.Provider>
```

---

## 6. Tips Penting & Trik Praktis untuk Pemula

1. **Kelas `group-data-[collapsible=icon]:hidden`**:  
   Gunakan kelas Tailwind ini pada teks, panah dropdown, atau bagian yang hanya ingin ditampilkan saat sidebar melebar. Ketika sidebar menciut jadi ikon, elemen dengan kelas ini otomatis disembunyikan.

2. **Properti `tooltipContent`**:  
   Selalu pasang `tooltipContent="Nama Menu"` pada `<Sidebar.MenuButton>`. Saat sidebar menciut jadi ikon, tombol otomatis memunculkan tooltip melayang saat kursor didekatkan.

3. **Pintasan Keyboard Bawaan**:  
   Pengguna dapat menekan kombinasi tombol **`Ctrl + B`** (Windows/Linux) atau **`Cmd + B`** (Mac) untuk langsung membuka atau menutup sidebar.

4. **Hook Reaktif `useSidebar()`**:  
   Jika ingin membuat tombol toggle khusus di dalam halaman mana pun:
   ```svelte
   <script lang="ts">
   	import { useSidebar } from '#lib/components/ui/sidebar/index.js';
   	const sidebar = useSidebar();
   </script>

   <button onclick={() => sidebar.toggle()}>
   	{sidebar.open ? 'Tutup Sidebar' : 'Buka Sidebar'}
   </button>
   ```

5. **Menampilkan Scrollbar Sidebar**:  
   Secara default, shadcn-svelte menyembunyikan scrollbar dengan utility `no-scrollbar`. Jika Anda ingin scrollbar selalu terlihat rapi saat menu banyak atau accordion dibuka (seperti pada template *shadcn-admin*), hapus `no-scrollbar` pada `sidebar-content.svelte` dan atur `scrollbar-width: thin` di CSS.
