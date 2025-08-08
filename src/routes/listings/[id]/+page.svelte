<script lang="ts">
	import type { PageProps } from './$types';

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
		class="bg-secondary border-secondary hover:text-secondary absolute bottom-5 left-1/2 -translate-x-1/2 cursor-pointer rounded-md border-2 px-12 py-2 align-middle font-bold text-white transition ease-in hover:bg-transparent"
		>Apply</button
	>
</div>
