<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import AppSidebar from '#lib/components/app-sidebar.svelte';
	import { ModeWatcher, toggleMode } from 'mode-watcher';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Sun, Moon, LogIn } from '@lucide/svelte';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<ModeWatcher />

<Sidebar.Provider>
	<!-- SIDEBAR SAMPING KIRI -->
	<AppSidebar />

	<!-- AREA KONTEN UTAMA -->
	<Sidebar.Inset class="h-svh overflow-hidden">
		<!-- HEADER ATAS (NAVBAR) -->
		<header class="flex h-16 shrink-0 items-center justify-between border-b bg-background px-4">
			<div class="flex items-center gap-2">
				<Sidebar.Trigger class="-ml-1" />
				<div class="h-4 w-px bg-border"></div>
				<span class="text-sm font-medium text-muted-foreground">Enterprise Dashboard</span>
			</div>
			<div class="flex items-center gap-3">
				<Button href="/auth/signin" variant="outline" size="sm">
					<LogIn class="size-3.5" />
					Masuk
				</Button>
				<Button variant="ghost" size="icon" onclick={toggleMode} title="Toggle Mode Gelap/Terang">
					<Sun class="size-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
					<Moon
						class="absolute size-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0"
					/>
					<span class="sr-only">Toggle Mode Gelap/Terang</span>
				</Button>
			</div>
		</header>

		<!-- MAIN CONTENT -->
		<main class="flex-1 overflow-y-auto p-4 md:p-6">
			{@render children?.()}
		</main>
	</Sidebar.Inset>
</Sidebar.Provider>
