import type { APIRoute } from 'astro';
import { site } from '@/config/site';

export const GET: APIRoute = () => {
	const body = [
		'User-agent: *',
		'Allow: /',
		'Disallow: /og/',
		'',
		`Sitemap: ${new URL('/sitemap-index.xml', site.url).toString()}`,
		`Sitemap: ${new URL('/sitemap-0.xml', site.url).toString()}`,
		'',
	].join('\n');

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600',
		},
	});
};
