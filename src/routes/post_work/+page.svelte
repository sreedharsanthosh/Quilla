<script lang="ts">
	//@ts-nocheck

	import { goto } from '$app/navigation';
	import { supabase } from '$lib/supabaseClient';
	import { onMount } from 'svelte';
	import Alert from '../../Components/Alert.svelte';

	let user = $state();
	let title = $state('');
	let price = $state(0);
	let pages = $state(0);
	let deadline = $state();
	let remarks = $state('');
	let payment = $state('');

	onMount(() => {
		const fun = async () => {
			user = await supabase.auth.getUser();
			console.log(user.data.user.id);
		};
		fun();
	});

	const handleSubmit = async (e: any) => {
		if (!title || !price || !pages || !deadline) {
			alert('Please fill all the fields');
			return;
		}

		e.preventDefault();

		const { data, error } = await supabase.from('listings').insert({
			title: title,
			price: price,
			pages: pages,
			deadline: deadline,
			remarks: remarks,
			payment: payment,
			user: user.data.user.id
		});

		if (error) {
			console.error('Error inserting data:', error);
		} else {
			console.log('Data inserted successfully:', data);
			goto('/');
		}
		console.log(deadline);
	};
</script>

<div class="flex flex-col items-center justify-center">
	<h1 class="font-jb my-12 text-center text-5xl font-bold">Post work</h1>
	<form class="flex w-1/3 flex-col">
		<label for="title" class="font-jb my-2 flex flex-col text-xl">
			Title:
			<input
				type="text"
				bind:value={title}
				id="title"
				name="title"
				required
				class="border-secondary my-2 rounded-md border-1 bg-transparent px-4 py-3"
			/>
		</label>
		<label for="Price" class="font-jb my-2 flex flex-col text-xl">
			Price:
			<input
				type="number"
				id="Price"
				bind:value={price}
				name="Price"
				required
				class="border-secondary my-2 rounded-md border-1 bg-transparent px-4 py-3"
			/>
		</label>
		<label for="Pages" class="font-jb my-2 flex flex-col text-xl">
			Pages:
			<input
				type="number"
				id="Pages"
				bind:value={pages}
				name="Pages"
				required
				class="border-secondary my-2 rounded-md border-1 bg-transparent px-4 py-3"
			/>
		</label>
		<label for="deadline" class="font-jb my-2 flex flex-col text-xl">
			Deadline
			<input
				type="date"
				id="deadline"
				bind:value={deadline}
				name="deadline"
				required
				class="border-secondary my-2 rounded-md border-1 bg-transparent px-4 py-3"
			/>
		</label>
		<label for="remarks" class="font-jb my-2 flex flex-col text-xl">
			Remarks:
			<textarea
				type="text"
				id="remarks"
				bind:value={remarks}
				name="remarks"
				class="border-secondary my-2 rounded-md border-1 bg-transparent px-4 py-3"
			></textarea>
		</label>
		<label for="remarks" class="font-jb my-2 flex flex-col text-xl">
			Payment Method:
			<select
				id="cars"
				name="cars"
				bind:value={payment}
				required
				class="border-secondary my-2 rounded-md border-1 bg-transparent px-4 py-3"
			>
				<option value="Gpay" selected>Gpay</option>
				<option value="cash">Cash</option>
			</select>
		</label>
		<button
			class="bg-secondary font-jb hover:text-secondary border-secondary my-5 cursor-pointer rounded-md border-1 px-12 py-3 text-xl text-white duration-200 ease-in hover:bg-transparent"
			onclick={handleSubmit}
			type="submit">Post</button
		>
	</form>
	<Alert message="Alert" />
</div>
