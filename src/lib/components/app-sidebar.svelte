<script lang="ts">
	import { page } from '$app/state';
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
		ShieldCheck,
		CheckSquare,
		MessageSquare,
		Lock,
		FileText,
		HelpCircle,
		ClipboardList
	} from '@lucide/svelte';

	// 1. Menu Navigasi Utama (dengan Sub-Menu & Badge)
	const menuUtama = [
		{
			title: 'Ringkasan Kinerja',
			url: '/',
			icon: LayoutDashboard,
			badge: 'Baru'
		},
		{
			title: 'Template Input Form',
			url: '/forms/input-template',
			icon: ClipboardList,
			badge: '8 Input'
		},
		{
			title: 'Daftar Tugas',
			url: '/tasks',
			icon: CheckSquare
		},
		{
			title: 'Pesan & Obrolan',
			url: '/chats',
			icon: MessageSquare,
			badge: '3'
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
			title: 'Autentikasi & Akun',
			url: '#',
			icon: Lock,
			subItems: [
				{ title: 'Masuk (Sign In)', url: '/auth/signin' },
				{ title: 'Daftar (Sign Up)', url: '/auth/signup' },
				{ title: 'Manajemen User', url: '/auth/users' },
				{ title: 'Lupa Password', url: '/auth/forgot' }
			]
		},
		{
			title: 'Laporan Finansial',
			url: '/laporan',
			icon: FileText
		},
		{
			title: 'Keamanan Sistem',
			url: '/keamanan',
			icon: ShieldCheck,
			badge: 'Pro'
		},
		{
			title: 'Pusat Bantuan',
			url: '/bantuan',
			icon: HelpCircle
		}
	];

	// 2. Menu Proyek Tim (dengan Action Button Tambah)
	const daftarProyek = [
		{ name: 'Redesign Portal B2B', url: '/proyek/b2b' },
		{ name: 'Integrasi Payment Gateway', url: '/proyek/payment' },
		{ name: 'Aplikasi Mobile v2.0', url: '/proyek/mobile' }
	];

	// Akses status reaktif sidebar (apakah sedang expanded atau collapsed)
	const sidebar = Sidebar.useSidebar();
</script>

<Sidebar.Root collapsible="icon">
	<!-- ================= HEADER: LOGO & FORM PENCARIAN ================= -->
	<Sidebar.Header class="gap-3.5 border-b border-sidebar-border p-4">
		<div class="flex items-center gap-3">
			<div
				class="flex h-9 w-9 items-center justify-center rounded-lg bg-primary font-bold text-primary-foreground shadow-xs"
			>
				EA
			</div>
			<div class="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
				<span class="truncate font-semibold">Enterprise Admin</span>
				<span class="truncate text-xs text-muted-foreground">SvelteKit 2 & Svelte 5</span>
			</div>
		</div>

		<!-- Input Pencarian Cepat di Sidebar -->
		<div class="relative group-data-[collapsible=icon]:hidden">
			<Search
				class="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground select-none"
			/>
			<Sidebar.Input placeholder="Cari menu & data..." class="pl-8" />
		</div>
	</Sidebar.Header>

	<!-- ================= CONTENT: DAFTAR MENU & SUB-MENU ================= -->
	<Sidebar.Content>
		<!-- GRUP 1: Navigasi Utama -->
		<Sidebar.Group>
			<Sidebar.GroupLabel>Navigasi Utama</Sidebar.GroupLabel>
			<Sidebar.GroupContent>
				<Sidebar.Menu>
					{#each menuUtama as item (item.title)}
						{#if item.subItems}
							{#if sidebar.state === 'collapsed' && !sidebar.isMobile}
								<!-- MODE CIUT (IKON): BUKA SEBAGAI FLYOUT DROPDOWN KE KANAN -->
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
										<DropdownMenu.Content
											side="right"
											align="start"
											sideOffset={8}
											class="w-56! min-w-48 p-1.5 shadow-lg"
										>
											<DropdownMenu.Label
												class="px-2 py-1.5 text-xs font-semibold text-muted-foreground"
											>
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
								<!-- MODE MELEBAR (NORMAL): BUKA SEBAGAI ACCORDION INLINE -->
								<Collapsible.Root
									open={item.subItems.some((sub) => page.url.pathname.startsWith(sub.url))}
									class="group/collapsible"
								>
									<Sidebar.MenuItem>
										<Collapsible.Trigger>
											{#snippet child({ props })}
												<Sidebar.MenuButton {...props} tooltipContent={item.title}>
													<item.icon class="size-4" />
													<span>{item.title}</span>
													<ChevronRight
														class="ml-auto size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90"
													/>
												</Sidebar.MenuButton>
											{/snippet}
										</Collapsible.Trigger>
										<Collapsible.Content>
											<Sidebar.MenuSub>
												{#each item.subItems as sub (sub.title)}
													<Sidebar.MenuSubItem>
														<Sidebar.MenuSubButton
															href={sub.url}
															isActive={page.url.pathname === sub.url}
														>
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
							<!-- MENU TUNGGAL (DENGAN OPSIONAL MENU BADGE) -->
							<Sidebar.MenuItem>
								<Sidebar.MenuButton
									tooltipContent={item.title}
									isActive={page.url.pathname === item.url}
								>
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

		<!-- GRUP 2: Proyek Tim (Contoh Group Action & Menu Action) -->
		<Sidebar.Group class="group-data-[collapsible=icon]:hidden">
			<Sidebar.GroupLabel>
				<span>Proyek Tim</span>
				<!-- Group Action: Tombol Tambah Proyek di samping label -->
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
							<!-- Menu Action: Tombol Aksi Opsi pada Item Menu -->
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

	<!-- ================= FOOTER: PROFIL USER & POPUP MENU ================= -->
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
								<div
									class="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden"
								>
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
						<DropdownMenu.Item>
							<User class="mr-2 size-4" />
							Profil Saya
						</DropdownMenu.Item>
						<DropdownMenu.Item>
							<Settings class="mr-2 size-4" />
							Preferensi
						</DropdownMenu.Item>
						<DropdownMenu.Separator />
						<DropdownMenu.Item class="text-rose-600 focus:text-rose-600">
							<a href="/auth/signin" class="flex w-full items-center">
								<LogOut class="mr-2 size-4" />
								Keluar (Logout)
							</a>
						</DropdownMenu.Item>
					</DropdownMenu.Content>
				</DropdownMenu.Root>
			</Sidebar.MenuItem>
		</Sidebar.Menu>
	</Sidebar.Footer>

	<!-- Jalur samping untuk klik cepat mengecilkan/membuka -->
	<Sidebar.Rail />
</Sidebar.Root>
