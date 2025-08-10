<script lang="ts">
	import { goto } from '$app/navigation';
	import { supabase } from '$lib/supabaseClient';
	import { z } from 'zod';
	import Alert from '../../../Components/Alert.svelte';
	import { parse } from 'svelte/compiler';

	let email = $state('');
	let password = $state('');
	let username = $state('');
	let error = $state('');

	const User = z.object({
		email: z.email(),
		password: z.string().min(8, { message: 'password must be at least 8 characters long' }),
		username: z.string().min(3, { message: 'username must be at least 3 characters long' })
	});

	const validate = (data: { email: string; password: string; username: string }) => {
		let parseResult = User.safeParse(data);
		console.log(parseResult);
		if (!parseResult.success) {
			const flattened = parseResult.error.flatten().fieldErrors;
			if (flattened.email) {
				error = flattened.email[0];
			} else if (flattened.password) {
				error = flattened.password[0];
			} else {
				error = 'unknown error';
			}
			setTimeout(() => {
				error = '';
			}, 4000);
		}
	};

	async function handleSignup() {
		await validate({
			email: email,
			password: password,
			username: username
		});
		if (!error) {
			const { data, error: signUpError } = await supabase.auth.signUp({
				email: email,
				password: password
			});
			signUpError ? (error = signUpError.message) : null;
			if (!data.user) {
				error = 'Signup failed. Maybe user already exist?.';
				setTimeout(() => {
					error = '';
				}, 4000);
				return;
			}
			console.log(data);
			if (data.user) {
				const { data: enteredUser, error: profileError } = await supabase.from('profiles').insert({
					user: data.user?.id,
					username: username,
					email: email
				});
				profileError ? (error = profileError.message) : goto('/login');
			}
			setTimeout((error = ''), 4000);
		}
	}
</script>

<div class="flex h-screen flex-col items-center justify-center">
	<h1 class="font-jb mb-12 text-4xl font-bold md:text-5xl">Create account</h1>
	<form onsubmit={(e) => e.preventDefault()} class="font-jb flex w-5/6 flex-col md:w-2/3 lg:w-1/4">
		<label for="username" class="mb-4 flex flex-col md:text-xl"
			>Username:
			<input
				bind:value={username}
				type="text"
				id="email"
				name="email"
				required
				class="border-secondary rounded-md border-1 bg-transparent px-4 py-3"
			/>
		</label>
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
			onclick={handleSignup}>Sign up</button
		>
		<hr class="my-7 h-1 w-full" />
		<button
			class="border-secondary text-secondary hover:bg-secondary cursor-pointer rounded-md border-1 bg-transparent py-3 text-xl font-bold duration-200 hover:text-white"
			>Continue with google</button
		>
		<h1 class="my-4 text-center">Already have an account? <a href="/login">Log in</a></h1>
	</form>
	{#if error}
		<Alert message={error} />
	{/if}
</div>
