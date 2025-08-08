import { supabase } from '$lib/supabaseClient';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
	const { data, error } = await supabase.auth.getUser();
	const { data: profile, error: err } = await supabase
		.from('profiles')
		.select('*')
		.eq('user', data.user?.id);
	const { data: listings, error: listingsError } = await supabase
		.from('listings')
		.select('*')
		.eq('user', data.user?.id);

	return {
		user: profile,
		listings: listings
	};
};
