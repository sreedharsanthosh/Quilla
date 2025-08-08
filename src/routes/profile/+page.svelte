<script lang="ts">
	import { goto, preloadData, pushState } from '$app/navigation';
	import { supabase } from '$lib/supabaseClient';
	import { inview } from 'svelte-inview';
	import type { PageProps } from '../$types';
	import profileImage from '../../assets/profile_black.png';
	import Modal from '../../Components/Modal.svelte';
	import ListingPage from '../listings/[id]/+page.svelte';
	import { page } from '$app/state';

	let isInViewMap = $state({});

	const { data }: PageProps = $props();
	console.log(data);
</script>

{#if data.user}
	<button
		class="font-jb absolute top-5 right-5 rounded-md bg-red-400 px-12 py-3 text-xl font-bold text-white"
		onclick={() => {
			supabase.auth.signOut();
			goto('/');
		}}>Logout</button
	>
	<div class="flex flex-col items-center justify-center">
		<div
			class="bg-secondary font-jb relative mb-10 flex h-72 w-screen flex-col items-center justify-center md:mt-32 md:h-64 md:w-4/5 md:rounded-4xl"
		>
			<div
				class="relative left-1/2 grid h-36 w-36 place-items-center rounded-full bg-white md:absolute md:-top-26 md:h-52 md:w-52 md:-translate-x-1/2"
			>
				<img src={profileImage} alt="Profile" class="h-24 w-24" />
			</div>
			<h1 class="mt-2 mb-2 text-4xl font-bold text-white md:mt-18">{data.user[0].username}</h1>
			<h1 class="text-xl text-white">12 jobs posted</h1>
			<h1 class="text-xl text-white">0 jobs done</h1>
		</div>
		<div class="font-jb w-screen md:w-3/5">
			<h1 class="font-jb mb-12 text-center text-5xl font-bold">Jobs posted</h1>
			{#each data.listings as listing}
				<div
					use:inview
					oninview_enter={(event) => {
						isInViewMap[listing.id] = true;
					}}
					oninview_leave={(event) => {
						isInViewMap[listing.id] = false;
					}}
					class={`border-secondary my-5 w-full scale-90 rounded-lg border-2 px-4 py-5 opacity-50 ${isInViewMap[listing.id] ? 'visible' : ''} hover:-translate-y-1.5`}
				>
					<h1 class="my-2 text-2xl font-bold md:text-3xl">{listing.title}</h1>
					<h1 class="text-xl">{listing.price} Rs/Page</h1>
					<h1 class="text-xl">{listing.pages} Pages</h1>
					<h1>Deadline: {listing.deadline}</h1>
					<div class="my-5 flex">
						<button class=" border-none bg-transparent underline">
							<a
								href="/listings/{listing.id}"
								onclick={async (e) => {
									e.preventDefault();
									const { href } = e.currentTarget;
									const result = await preloadData(href);
									if (result.type === 'loaded' && result.status === 200) {
										pushState(href, { selected: result.data });
									} else {
										goto(href);
									}
								}}>View Details</a
							>
						</button>
					</div>
				</div>
			{/each}
		</div>
	</div>
{:else}
	<h1>Loading</h1>
{/if}

{#if page.state.selected}
	<Modal onclose={() => history.back()}>
		<ListingPage data={page.state.selected} />
	</Modal>
{/if}

<style>
	.visible {
		transition: all 0.3s ease-in;
		opacity: 1;
		scale: 1;
	}
</style>
