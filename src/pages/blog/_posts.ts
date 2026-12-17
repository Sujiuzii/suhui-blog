import { getCollection } from 'astro:content'

export const pageSize = 9

export async function getPosts() {
	const posts = await getCollection('blog', ({ data }) => !data.draft)
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
}

export function topicSlug(label: string) {
	return label.toLowerCase().replace(/\s+/g, '-')
}
