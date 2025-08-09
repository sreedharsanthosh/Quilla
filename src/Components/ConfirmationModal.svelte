<script lang="ts">
	// @ts-nocheck
	export let show = false; // Controls modal visibility
	export let message = 'Are you sure?'; // Question text
	export let onConfirm = () => {};
	export let onCancel = () => {};

	function handleBackgroundClick(event) {
		if (event.target.classList.contains('modal-bg')) {
			onCancel();
		}
	}
</script>

{#if show}
	<div aria-hidden="true" class="modal-bg" on:click={handleBackgroundClick}>
		<div class="modal bg-primary font-jb w-4/5 rounded-md px-10 py-10 md:w-96">
			<p>{message}</p>
			<div class="buttons">
				<button
					class="yes bg-secondary hover:text hover:text-secondary border-secondary rounded-md border-2 text-white transition duration-300 hover:bg-transparent"
					on:click={onConfirm}>Yes</button
				>
				<button class="no border-secondary border-2" on:click={onCancel}>No</button>
			</div>
		</div>
	</div>
{/if}

<style>
	.modal-bg {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background: rgba(0, 0, 0, 0.5);
		display: flex;
		justify-content: center;
		align-items: center;
		z-index: 1000;
	}
	.buttons {
		margin-top: 1rem;
		display: flex;
		justify-content: center;
	}
	button {
		padding: 0.5rem 2rem;
		margin: 0rem 1rem;
		cursor: pointer;
		border-radius: 5px;
	}
</style>
