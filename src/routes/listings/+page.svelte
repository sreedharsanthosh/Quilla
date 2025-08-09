<script lang="ts">
	//@ts-nocheck
	// This file is responsible for displaying the listings and handling navigation to the details page.
	import { supabase } from '$lib/supabaseClient';
	import { onMount } from 'svelte';
	import { goto, preloadData, pushState } from '$app/navigation';
	import { page } from '$app/state';
	import Modal from '../../Components/Modal.svelte';
	import ListingPage from './[id]/+page.svelte';
	import profile from '../../assets/profile.png';
	import { inview } from 'svelte-inview';
	import { fly } from 'svelte/transition';
	import ConfirmationModal from '../../Components/ConfirmationModal.svelte';

	let showModal = $state(false);

	async function apply() {
		let user = await supabase.auth.getUser();
		// check if user already applied to job
		const { data: existingApplications, error: checkError } = await supabase
			.from('job_applications')
			.select('*')
			.eq('job', selectedListing)
			.eq('applicant', user.data.user?.id);

		if (existingApplications.length > 0) {
			alert('You have already applied for this job.');
			showModal = false;
			return;
		}

		const { data: insertData, error } = await supabase.from('job_applications').insert({
			job: selectedListing,
			applicant: user.data.user?.id
		});
		if (!error) {
			alert('You have successfully applied for the job.');
		}

		showModal = false;
	}

	let selectedListing = $state(null);
	let isInViewMap = $state({});

	let listings = $state([]);

	const getData = async () => {
		let { data, error } = await supabase.from('listings').select('*');
		listings = data;
		if (error) {
			console.error('Error fetching data:', error);
		} else {
			console.log('Data fetched successfully:');
		}
	};

	onMount(async () => {
		const user = await supabase.auth.getSession();
		if (!user.data.session) {
			goto('/login');
		}
		getData();
	});

	let id = 4;
</script>

<div class="font-jb relative flex w-screen items-center justify-center">
	<a href="/profile">
		<div
			class="bg-secondary absolute top-10 left-5 grid h-18 w-18 place-items-center rounded-full text-white md:left-10"
		>
			<img src={profile} alt="Profile" />
		</div>
	</a>
	<button
		class="bg-secondary border-secondary hover:text-secondary absolute top-10 right-10 cursor-pointer rounded-md border-1 px-10 py-3 text-2xl text-white duration-200 hover:bg-transparent"
		><a href="/post_work">Post a work</a></button
	>
	<div class="font-jb relative top-36 flex w-5/6 flex-col md:w-1/2">
		<h1 class="text-start text-2xl font-bold">Listings:</h1>
		{#each listings as listing}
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
					<button
						onclick={() => {
							selectedListing = listing.id;
							showModal = true;
						}}
						class="bg-secondary border-secondary hover:text-secondary mr-8 cursor-pointer rounded-md border-1 px-8 py-2 text-white duration-200 hover:bg-transparent"
						>Apply</button
					>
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

<ConfirmationModal
	show={showModal}
	message="Do you really want to apply for this job?"
	onConfirm={apply}
	onCancel={() => (showModal = false)}
/>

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
