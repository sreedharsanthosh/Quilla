<script lang="ts">
	import { goto } from '$app/navigation';
	import { supabase } from '$lib/supabaseClient';
	import { onMount } from 'svelte';

	onMount(async () => {
		const user = await supabase.auth.getSession();
		if (!user.data.session) {
			goto('/login');
		}
		goto('/listings');
	});
</script>
