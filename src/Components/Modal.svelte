<script lang="ts">
	// This file is responsible for displaying a modal component with a close button and some content.
	import { fly } from 'svelte/transition';

	let { onclose, children } = $props();
</script>

<div
	aria-hidden="true"
	class="fixed inset-0 z-10 flex items-center justify-center bg-black/30"
	onclick={onclose}
>
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<div
		in:fly={{ y: 100, duration: 200 }}
		out:fly={{ y: 100, duration: 200 }}
		class="bg-primary fixed bottom-0 z-20 h-3/4 w-screen translate-y-10 rounded-tl-3xl rounded-tr-3xl p-10 shadow-lg shadow-black transition duration-100 md:h-4/5"
		onclick={(e) => e.stopPropagation()}
	>
		<!-- svelte-ignore a11y_consider_explicit_label -->
		<button onclick={onclose} class="absolute right-10 z-50"
			><span class="material-symbols--close"></span></button
		>
		{@render children()}
	</div>
</div>
