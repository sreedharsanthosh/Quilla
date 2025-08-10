<script lang="ts">
	let message = $props();
</script>

<div
	class="error absolute right-10 bottom-10 left-1/2 w-10/12 -translate-x-1/2 overflow-hidden rounded-md bg-red-600 px-12 py-4 text-center text-xl font-bold text-white md:px-24 lg:w-2/5"
>
	<h1>Error: {message.message}</h1>
</div>

<style>
	.error::before {
		content: '';
		height: 100%;
		width: 100%;
		background: rgba(92, 92, 92, 0.16);
		position: absolute;
		top: 0;
		left: -100%;
		animation: animate 4s ease-in-out;
	}

	@keyframes animate {
		from {
			left: -100%;
		}
		to {
			left: 0;
		}
	}
</style>
