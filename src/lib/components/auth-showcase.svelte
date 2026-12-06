<script lang="ts">
	import { ShieldCheck, TrendingUp, Activity, CheckCircle2, Lock } from '@lucide/svelte';

	let { variant = 'signin' }: { variant?: 'signin' | 'signup' } = $props();

	let activeSlide = $state(0);
	let activeActivity = $state(0);

	const slidesByVariant = {
		signin: [
			{
				id: 'analytics',
				title: 'Analitik Real-Time Terpadu',
				description:
					'Pantau pergerakan pendapatan, arus kas, dan performa tim secara langsung dalam satu panel kendali.'
			},
			{
				id: 'security',
				title: 'Keamanan Tingkat Enterprise',
				description:
					'Dilindungi enkripsi modern, verifikasi sesi otomatis, dan audit aktivitas pengguna setiap detik.'
			},
			{
				id: 'collaboration',
				title: 'Kolaborasi Tim Lebih Cepat',
				description:
					'Kelola izin akses peran, pantau persetujuan transaksi, dan sinkronkan laporan antar divisi.'
			}
		],
		signup: [
			{
				id: 'onboarding',
				title: 'Mulai dalam Hitungan Menit',
				description:
					'Buat ruang kerja perusahaan Anda dan undang anggota tim dengan konfigurasi izin instan.'
			},
			{
				id: 'automation',
				title: 'Otomatisasi Laporan Finansial',
				description:
					'Rekapitulasi transaksi harian dan ekspor laporan berkala berjalan otomatis tanpa proses manual.'
			},
			{
				id: 'protection',
				title: 'Perlindungan Data Terjamin',
				description:
					'Standar isolasi data terenkripsi memastikan informasi pelanggan dan bisnis tetap aman.'
			}
		]
	};

	const activities = [
		{
			id: 'act-1',
			title: 'Pembayaran #TRX-9824 Terverifikasi',
			detail: 'PT Sinar Jaya • +Rp 12.450.000',
			badge: 'Sukses'
		},
		{
			id: 'act-2',
			title: 'Sesi Admin Baru Terautentikasi',
			detail: 'Jakarta, ID • TLS 1.3 Verified',
			badge: 'Aman'
		},
		{
			id: 'act-3',
			title: 'Sinkronisasi Ledger Selesai',
			detail: '1.280 entri diperbarui otomatis',
			badge: 'Live'
		}
	];

	const chartBars = [
		{ id: 'b1', height: 42, delay: '0s' },
		{ id: 'b2', height: 68, delay: '0.25s' },
		{ id: 'b3', height: 54, delay: '0.5s' },
		{ id: 'b4', height: 84, delay: '0.75s' },
		{ id: 'b5', height: 62, delay: '1s' },
		{ id: 'b6', height: 92, delay: '1.25s' },
		{ id: 'b7', height: 76, delay: '1.5s' }
	];

	const slides = $derived(slidesByVariant[variant]);
	const currentSlide = $derived(slides[activeSlide] ?? slides[0]);
	const currentActivity = $derived(activities[activeActivity] ?? activities[0]);

	$effect(() => {
		const slideTimer = setInterval(() => {
			activeSlide = (activeSlide + 1) % slides.length;
		}, 4000);

		const activityTimer = setInterval(() => {
			activeActivity = (activeActivity + 1) % activities.length;
		}, 3000);

		return () => {
			clearInterval(slideTimer);
			clearInterval(activityTimer);
		};
	});
</script>

<div
	class="relative hidden flex-col justify-between overflow-hidden border-l bg-muted/40 p-8 select-none lg:flex dark:bg-zinc-900/70"
>
	<!-- Grid Latar Perspektif Halus -->
	<div
		class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_85%)] bg-[size:28px_28px] opacity-60"
		aria-hidden="true"
	></div>

	<!-- Bola Cahaya Gradien Bergerak -->
	<div
		class="orb-one pointer-events-none absolute -top-16 -right-16 size-64 rounded-full bg-primary/15 blur-3xl dark:bg-primary/20"
		aria-hidden="true"
	></div>
	<div
		class="orb-two pointer-events-none absolute -bottom-20 -left-16 size-72 rounded-full bg-emerald-500/15 blur-3xl dark:bg-emerald-500/15"
		aria-hidden="true"
	></div>

	<!-- Header Visual Kecil -->
	<div class="relative z-10 flex items-center justify-between">
		<div
			class="inline-flex items-center gap-2 rounded-full border bg-background/80 px-3 py-1 text-[11px] font-medium backdrop-blur-sm"
		>
			<span class="relative flex size-2">
				<span
					class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75"
				></span>
				<span class="relative inline-flex size-2 rounded-full bg-emerald-500"></span>
			</span>
			<span>Sistem Pemantauan Aktif</span>
		</div>
		<span class="text-[11px] font-medium text-muted-foreground">v2.5 Enterprise</span>
	</div>

	<!-- Area Kartu Ilustrasi Bergerak -->
	<div class="relative z-10 my-auto flex flex-col items-center justify-center py-8">
		<!-- Kartu Melayang Kanan Atas: Security Shield -->
		<div
			class="float-reverse relative z-20 mb-[-14px] flex items-center gap-2.5 self-end rounded-lg border bg-background/95 px-3 py-2 shadow-md backdrop-blur-md"
		>
			<div class="relative flex size-7 items-center justify-center rounded-md bg-emerald-500/15">
				<ShieldCheck class="size-4 text-emerald-600 dark:text-emerald-400" />
				<span
					class="absolute -top-0.5 -right-0.5 size-2 animate-ping rounded-full bg-emerald-500 opacity-75"
				></span>
				<span class="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-emerald-500"></span>
			</div>
			<div class="leading-tight">
				<p class="text-[11px] font-semibold text-foreground">Enkripsi End-to-End Aktif</p>
				<p class="text-[10px] text-muted-foreground">Proteksi Sesi Otomatis</p>
			</div>
		</div>

		<!-- Kartu Utama: Analitik Melayang -->
		<div
			class="float-slow relative z-10 w-full rounded-xl border bg-background/95 p-4 shadow-lg backdrop-blur-md"
		>
			<div class="mb-3 flex items-start justify-between gap-2">
				<div>
					<p class="text-[11px] font-medium text-muted-foreground">Performa Transaksi Hari Ini</p>
					<p class="mt-0.5 text-lg font-bold tracking-tight text-foreground">Rp 128.450.000</p>
				</div>
				<span
					class="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400"
				>
					<TrendingUp class="size-3" />
					+24.8%
				</span>
			</div>

			<!-- Grafik Garis SVG dengan Animasi Aliran -->
			<div class="relative mb-3 h-24 w-full overflow-hidden rounded-lg border bg-muted/25 p-2">
				<svg
					viewBox="0 0 280 80"
					class="h-full w-full overflow-visible"
					fill="none"
					aria-hidden="true"
				>
					<defs>
						<linearGradient id="area-grad-{variant}" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0%" stop-color="currentColor" stop-opacity="0.22" />
							<stop offset="100%" stop-color="currentColor" stop-opacity="0" />
						</linearGradient>
					</defs>

					<!-- Area Isi -->
					<path
						d="M0 64 C35 58, 55 34, 88 42 C122 50, 145 18, 180 28 C210 36, 240 12, 280 14 L280 80 L0 80 Z"
						fill="url(#area-grad-{variant})"
						class="text-primary"
					/>

					<!-- Garis Dasar Redup -->
					<path
						d="M0 64 C35 58, 55 34, 88 42 C122 50, 145 18, 180 28 C210 36, 240 12, 280 14"
						stroke="currentColor"
						stroke-width="2"
						class="text-primary/25"
					/>

					<!-- Garis Cahaya Bergerak -->
					<path
						d="M0 64 C35 58, 55 34, 88 42 C122 50, 145 18, 180 28 C210 36, 240 12, 280 14"
						stroke="currentColor"
						stroke-width="2.5"
						stroke-linecap="round"
						class="dash-flow text-primary"
					/>
				</svg>

				<!-- Titik Indikator Berdenyut di Ujung Grafik -->
				<div class="absolute top-3 right-2 flex size-3 items-center justify-center">
					<span class="absolute size-3 animate-ping rounded-full bg-primary opacity-75"></span>
					<span class="relative size-2 rounded-full bg-primary"></span>
				</div>
			</div>

			<!-- Grafik Batang Dinamis (7 Batang) -->
			<div class="flex h-14 items-end gap-2 px-1" aria-hidden="true">
				{#each chartBars as bar (bar.id)}
					<div class="flex h-full flex-1 items-end">
						<div
							class="bar-pulse w-full rounded-t-sm bg-primary/75"
							style="height: {bar.height}%; animation-delay: {bar.delay};"
						></div>
					</div>
				{/each}
			</div>
		</div>

		<!-- Kartu Melayang Kiri Bawah: Live Activity Feed -->
		<div
			class="float-reverse relative z-20 mt-[-12px] flex w-[88%] items-center justify-between gap-3 self-start rounded-lg border bg-background/95 px-3 py-2.5 shadow-md backdrop-blur-md"
		>
			<div class="flex min-w-0 items-center gap-2.5">
				<div class="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
					{#if activeActivity === 1}
						<Lock class="size-3.5 text-primary" />
					{:else if activeActivity === 2}
						<Activity class="size-3.5 text-primary" />
					{:else}
						<CheckCircle2 class="size-3.5 text-primary" />
					{/if}
				</div>
				<div class="min-w-0 leading-tight">
					<p class="truncate text-[11px] font-semibold text-foreground">
						{currentActivity.title}
					</p>
					<p class="truncate text-[10px] text-muted-foreground">
						{currentActivity.detail}
					</p>
				</div>
			</div>
			<span
				class="shrink-0 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400"
			>
				{currentActivity.badge}
			</span>
		</div>
	</div>

	<!-- Carousel Fitur di Bagian Bawah -->
	<div class="relative z-10 space-y-3">
		<div class="min-h-[4.5rem] space-y-1">
			<h3 class="text-sm font-semibold text-foreground">{currentSlide.title}</h3>
			<p class="text-xs leading-relaxed text-muted-foreground">
				{currentSlide.description}
			</p>
		</div>

		<div class="flex items-center gap-1.5" role="tablist" aria-label="Pilih sorotan fitur">
			{#each slides as slide, idx (slide.id)}
				<button
					type="button"
					role="tab"
					aria-selected={activeSlide === idx}
					aria-label={`Tampilkan fitur ${idx + 1}: ${slide.title}`}
					onclick={() => (activeSlide = idx)}
					class="h-1.5 rounded-full transition-all duration-300 {activeSlide === idx
						? 'w-6 bg-primary'
						: 'w-1.5 bg-muted-foreground/35 hover:bg-muted-foreground/60'}"
				></button>
			{/each}
		</div>
	</div>
</div>

<style>
	.float-slow {
		animation: floatSlow 5.5s ease-in-out infinite;
	}

	.float-reverse {
		animation: floatReverse 4.8s ease-in-out infinite;
	}

	.orb-one {
		animation: orbDrift 10s ease-in-out infinite alternate;
	}

	.orb-two {
		animation: orbDrift 12s ease-in-out infinite alternate-reverse;
	}

	.dash-flow {
		stroke-dasharray: 80 260;
		animation: dashFlow 3.2s linear infinite;
	}

	.bar-pulse {
		transform-origin: bottom;
		animation: barPulse 2.4s ease-in-out infinite;
	}

	@keyframes floatSlow {
		0%,
		100% {
			transform: translateY(0px);
		}
		50% {
			transform: translateY(-6px);
		}
	}

	@keyframes floatReverse {
		0%,
		100% {
			transform: translateY(0px);
		}
		50% {
			transform: translateY(5px);
		}
	}

	@keyframes orbDrift {
		0% {
			transform: translate(0px, 0px) scale(1);
		}
		100% {
			transform: translate(18px, -14px) scale(1.08);
		}
	}

	@keyframes dashFlow {
		0% {
			stroke-dashoffset: 340;
		}
		100% {
			stroke-dashoffset: 0;
		}
	}

	@keyframes barPulse {
		0%,
		100% {
			transform: scaleY(0.85);
			opacity: 0.75;
		}
		50% {
			transform: scaleY(1.08);
			opacity: 1;
		}
	}
</style>
