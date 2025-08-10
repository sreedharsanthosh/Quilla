<script lang="ts">
	import { goto } from '$app/navigation';
	import { supabase } from '$lib/supabaseClient';
	import { z } from 'zod';
	import Alert from '../../../Components/Alert.svelte';

	let email = $state('');
	let password = $state('');
	let error = $state('');

	const User = z.object({
		email: z.string().email(),
		password: z.string().min(8, { message: 'password must be atleast 8 characters long' })
	});

	const validate = (data: { email: string; password: string }) => {
		let parseResult = User.safeParse(data);
		if (!parseResult.success) {
			const flattened = parseResult.error.flatten().fieldErrors;
			flattened.email
				? (error = flattened.email[0])
				: (error = flattened.password?.[0] ?? 'Unknown error');
			setTimeout(() => {
				error = '';
			}, 4000);
		}
	};

	const handleSubmit = async (e: any) => {
		await validate({
			email: email,
			password: password
		});
		if (!error) {
			console.log('here reached');
			const { data, error: loginError } = await supabase.auth.signInWithPassword({
				email: email,
				password: password
			});
			loginError ? (error = loginError.message) : goto('/');
			setTimeout((error = ''), 4000);
			if (!data.user) {
				error = 'Login failed. Please check your credentials.';
				setTimeout(() => {
					error = '';
				}, 4000);
			}
		}
	};
</script>

<div class="flex h-screen flex-col items-center justify-center">
	<h1 class="font-jb mb-12 text-4xl font-bold md:text-5xl">Welcome back!</h1>
	<form onsubmit={(e) => e.preventDefault()} class="font-jb flex w-5/6 flex-col md:w-2/3 lg:w-1/4">
		<label for="email" class="mb-4 flex flex-col md:text-xl"
			>Email:
			<input
				bind:value={email}
				type="email"
				id="email"
				name="email"
				required
				class="border-secondary rounded-md border-1 bg-transparent px-4 py-3"
			/>
		</label>
		<label for="password" class="mb-4 flex flex-col md:text-xl"
			>Password:
			<input
				type="password"
				bind:value={password}
				id="password"
				name="password"
				required
				class="border-secondary rounded-md border-1 bg-transparent px-4 py-3"
			/>
		</label>
		<button
			class="bg-secondary border-secondary hover:text-secondary cursor-pointer rounded-md border-1 py-3 text-xl font-bold text-white duration-200 ease-in hover:bg-transparent"
			onclick={handleSubmit}>Login</button
		>
		<hr class="my-7 h-1 w-full" />
		<button
			class="border-secondary text-secondary hover:bg-secondary cursor-pointer rounded-md border-1 bg-transparent py-3 text-xl font-bold duration-200 hover:text-white"
			>Continue with google</button
		>
		<h1 class="my-4 text-center">Don't have an account? <a href="/signup">Create one</a></h1>
	</form>
	{#if error}
		<Alert message={error} />
	{/if}
</div>
