import type { PageLoad } from './$types';
import { supabase } from '$lib/supabaseClient';

export const load: PageLoad = async ({ params }) => {
	const { data, error } = await supabase.from('listings').select('*').eq('id', params.id);
	if (error) {
		console.error('Error fetching listing:', error);
		return { post: null };
	}
	return {
		listing: data[0]
	};
};
