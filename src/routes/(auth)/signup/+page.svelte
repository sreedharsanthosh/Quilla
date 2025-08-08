<script>
	import { goto } from '$app/navigation';
	import { supabase } from '$lib/supabaseClient';

	let email = $state('');
	let password = $state('');
	let username = $state('');

	async function handleSignup() {
		const { data, error } = await supabase.auth.signUp({
			email: email,
			password: password
		});
		if (data) {
			const { data: user, error: err } = await supabase.from('profiles').insert({
				user: data.user?.id,
				email: email,
				username: username
			});
			err ? console.error(err) : goto('/login');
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
</div>
