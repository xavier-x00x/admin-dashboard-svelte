<script lang="ts">
	import { goto } from '$app/navigation';
	import * as Card from '#lib/components/ui/card/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Label } from '#lib/components/ui/label/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import AuthShowcase from '#lib/components/auth-showcase.svelte';
	import {
		Mail,
		Lock,
		Eye,
		EyeOff,
		LoaderCircle,
		AlertCircle,
		CheckCircle2,
		Sparkles
	} from '@lucide/svelte';

	let email = $state('');
	let password = $state('');
	let rememberMe = $state(false);
	let showPassword = $state(false);
	let isLoading = $state(false);
	let errorMessage = $state('');
	let successMessage = $state('');

	function isiAkunDemo() {
		email = 'admin@enterprise.id';
		password = 'Admin123!';
		errorMessage = '';
	}

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		errorMessage = '';
		successMessage = '';

		const trimmedEmail = email.trim();
		if (!trimmedEmail) {
			errorMessage = 'Alamat email wajib diisi.';
			return;
		}

		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(trimmedEmail)) {
			errorMessage = 'Format alamat email tidak valid.';
			return;
		}

		if (password.length < 6) {
			errorMessage = 'Kata sandi minimal terdiri dari 6 karakter.';
			return;
		}

		isLoading = true;
		await new Promise((resolve) => setTimeout(resolve, 900));
		isLoading = false;

		successMessage = `Berhasil masuk sebagai ${trimmedEmail}. Mengarahkan ke dashboard...`;
		setTimeout(() => {
			goto('/');
		}, 900);
	}
</script>

<svelte:head>
	<title>Masuk (Sign In) - Enterprise Admin</title>
</svelte:head>

<div class="flex min-h-[calc(100svh-7rem)] items-center justify-center py-6">
	<Card.Root class="grid w-full max-w-4xl gap-0 overflow-hidden py-0 shadow-sm lg:grid-cols-2">
		<div class="flex flex-col justify-between gap-4 py-6">
			<Card.Header class="space-y-1.5 text-center">
				<div
					class="mx-auto mb-1 flex size-10 items-center justify-center rounded-lg bg-primary font-bold text-primary-foreground"
				>
					EA
				</div>
				<Card.Title class="text-xl font-bold tracking-tight">Masuk ke Akun Anda</Card.Title>
				<Card.Description>
					Masukkan email dan kata sandi untuk mengakses panel Enterprise Admin.
				</Card.Description>
			</Card.Header>

			<Card.Content class="space-y-4">
				<div
					class="flex items-center justify-between gap-2 rounded-md border border-dashed bg-muted/40 px-3 py-2"
				>
					<div class="text-xs text-muted-foreground">
						Ingin mencoba cepat? Isi kredensial demo otomatis.
					</div>
					<Button type="button" variant="secondary" size="sm" onclick={isiAkunDemo}>
						<Sparkles class="size-3.5" />
						Gunakan Akun Demo
					</Button>
				</div>

				{#if errorMessage}
					<div
						role="alert"
						class="flex items-center gap-2 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive"
					>
						<AlertCircle class="size-4 shrink-0" />
						<span>{errorMessage}</span>
					</div>
				{/if}

				{#if successMessage}
					<div
						role="status"
						class="flex items-center gap-2 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-600 dark:text-emerald-400"
					>
						<CheckCircle2 class="size-4 shrink-0" />
						<span>{successMessage}</span>
					</div>
				{/if}

				<form onsubmit={handleSubmit} class="space-y-4" novalidate>
					<div class="space-y-1.5">
						<Label for="signin-email">Email</Label>
						<div class="relative">
							<Mail
								class="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
							/>
							<Input
								id="signin-email"
								type="email"
								placeholder="nama@perusahaan.com"
								bind:value={email}
								disabled={isLoading}
								autocomplete="email"
								class="h-9 pl-8 text-sm"
							/>
						</div>
					</div>

					<div class="space-y-1.5">
						<div class="flex items-center justify-between">
							<Label for="signin-password">Kata Sandi</Label>
							<a
								href="/auth/forgot"
								class="text-xs font-medium text-primary underline-offset-4 hover:underline"
							>
								Lupa password?
							</a>
						</div>
						<div class="relative">
							<Lock
								class="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
							/>
							<Input
								id="signin-password"
								type={showPassword ? 'text' : 'password'}
								placeholder="••••••••"
								bind:value={password}
								disabled={isLoading}
								autocomplete="current-password"
								class="h-9 pr-9 pl-8 text-sm"
							/>
							<button
								type="button"
								onclick={() => (showPassword = !showPassword)}
								class="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
								aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
							>
								{#if showPassword}
									<EyeOff class="size-4" />
								{:else}
									<Eye class="size-4" />
								{/if}
							</button>
						</div>
					</div>

					<div class="flex items-center gap-2">
						<input
							id="remember-me"
							type="checkbox"
							bind:checked={rememberMe}
							disabled={isLoading}
							class="size-3.5 rounded border-input accent-primary"
						/>
						<Label for="remember-me" class="cursor-pointer font-normal text-muted-foreground">
							Ingat perangkat ini selama 30 hari
						</Label>
					</div>

					<Button type="submit" size="lg" class="h-9 w-full text-sm" disabled={isLoading}>
						{#if isLoading}
							<LoaderCircle class="size-4 animate-spin" />
							Memproses...
						{:else}
							Masuk ke Dashboard
						{/if}
					</Button>
				</form>

				<div class="relative flex items-center py-1">
					<Separator class="flex-1" />
					<span class="px-2.5 text-[11px] font-medium text-muted-foreground uppercase">
						Atau masuk dengan
					</span>
					<Separator class="flex-1" />
				</div>

				<div class="grid grid-cols-2 gap-2.5">
					<Button
						type="button"
						variant="outline"
						size="lg"
						class="h-9 text-xs"
						disabled={isLoading}
					>
						<svg class="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
							<path
								d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z"
							/>
						</svg>
						GitHub
					</Button>
					<Button
						type="button"
						variant="outline"
						size="lg"
						class="h-9 text-xs"
						disabled={isLoading}
					>
						<svg class="size-4" viewBox="0 0 24 24" aria-hidden="true">
							<path
								fill="#EA4335"
								d="M12 5.04c1.94 0 3.51.68 4.75 1.81l3.48-3.48C18.14 1.44 15.32 0 12 0 7.31 0 3.25 2.69 1.25 6.63l4.06 3.15C6.28 6.98 8.91 5.04 12 5.04Z"
							/>
							<path
								fill="#4285F4"
								d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.7 2.87c2.16-2 3.72-4.94 3.72-8.69Z"
							/>
							<path
								fill="#FBBC05"
								d="M5.31 14.22A7.12 7.12 0 0 1 4.91 12c0-.77.14-1.52.39-2.22L1.25 6.63A11.97 11.97 0 0 0 0 12c0 1.94.46 3.77 1.25 5.37l4.06-3.15Z"
							/>
							<path
								fill="#34A853"
								d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.7-2.87c-1.08.72-2.45 1.16-4.23 1.16-3.09 0-5.72-1.94-6.69-4.74l-4.06 3.15C3.25 21.31 7.31 24 12 24Z"
							/>
						</svg>
						Google
					</Button>
				</div>
			</Card.Content>

			<Card.Footer class="justify-center border-t pt-4 text-xs text-muted-foreground">
				Belum punya akun?&nbsp;
				<a href="/auth/signup" class="font-medium text-primary underline-offset-4 hover:underline">
					Daftar sekarang
				</a>
			</Card.Footer>
		</div>

		<AuthShowcase variant="signin" />
	</Card.Root>
</div>
