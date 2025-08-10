<script lang="ts">
	//@ts-nocheck
	import type { PageProps } from './$types';
	import ConfirmationModal from '../../../Components/ConfirmationModal.svelte';
	import { supabase } from '$lib/supabaseClient';

	let showModal = $state(false);

	async function applyForJob() {
		let user = await supabase.auth.getUser();
		// check if user already applied to job
		const { data: existingApplications, error: checkError } = await supabase
			.from('job_applications')
			.select('*')
			.eq('job', data.listing.id)
			.eq('applicant', user.data.user?.id);
		console.log(existingApplications?.length);
		if (existingApplications.length > 0) {
			alert('You have already applied for this job.');
			showModal = false;
			return;
		}
		const { data: insertData, error } = await supabase.from('job_applications').insert({
			job: data.listing.id,
			applicant: user.data.user?.id
		});
		if (!error) {
			alert('You have successfully applied for the job.');
		}
		showModal = false;
	}

	let { data }: PageProps = $props();
</script>

<div class="font-jb relative h-full px-0 py-10 md:px-48 lg:px-96">
	<div>
		<h1 class="font-jb text-3xl font-bold md:text-4xl">{data.listing.title}</h1>
		<h2 class="my-3 text-2xl">{data.listing.pages} Pages</h2>
		<h2 class="text-2xl">{data.listing.price} Rs/Page</h2>
		<h1 class="my-3 text-xl font-bold md:text-2xl">Deadline: {data.listing.deadline}</h1>
	</div>
	<div class="my-10">
		<h1 class="text-2xl font-bold md:text-3xl">Remarks:</h1>
		<p class="my-2 text-xl">{data.listing.remarks}</p>
	</div>
	<div class="my-10">
		<h1 class="text-2xl font-bold md:text-3xl">Payment through:</h1>
		<h1 class="my-2 text-xl">{data.listing.payment}</h1>
	</div>
	<button
		onclick={() => (showModal = true)}
		class="bg-secondary border-secondary hover:text-secondary absolute bottom-5 left-1/2 -translate-x-1/2 cursor-pointer rounded-md border-2 px-12 py-2 align-middle font-bold text-white transition ease-in hover:bg-transparent"
		>Apply</button
	>
</div>

<ConfirmationModal
	show={showModal}
	message="Do you really want to apply for this job?"
	onConfirm={applyForJob}
	onCancel={() => (showModal = false)}
/>
