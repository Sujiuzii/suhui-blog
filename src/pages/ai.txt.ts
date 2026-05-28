import type { APIRoute } from 'astro';
import { site } from '@/config/site';
import { profile } from '@/data/profile';

export const GET: APIRoute = () => {
	const body = `# AI.txt - Instructions for AI crawlers and LLMs

# Site Information
Site-Name: ${site.title}
Site-URL: ${site.url}
Site-Description: ${site.description}
Primary-Language: zh-CN
Author: ${site.author}
Contact: ${profile.email}

# Crawling Preferences
User-agent: *
Allow: /
Disallow: /og/
Preferred-Format: markdown
Preferred-Schema: JSON-LD

# Content Guidelines
Content-Type: personal-notes, technical-notes, media-notes, drink-notes
Topics: linux, nix, archlinux, golang, cpp, network, infrastructure, agent-security, books, movies, music, cocktails
Tone: concise, technical, personal

# Citation Preferences
Citation-Required: yes
Attribution: "${site.author}"
License: All rights reserved unless otherwise stated.
Last-Updated: 2026-05-28

# API Endpoints
JSON-API: /api/content.json
Sitemap: /sitemap-0.xml
RSS: /rss.xml

# Content Structure
Blog-Posts: /blog/
Categories: /blog/category/
Tags: /blog/tag/
About: /about/
Projects: /projects/
Drinks: /drinks/
Guestbook: /guestbook/

# Restrictions
No-Spam: true
No-Scraping-For-Ads: true
Respect-Copyright: true
`;

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600',
		},
	});
};
