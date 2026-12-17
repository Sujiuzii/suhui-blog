import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import type { APIRoute } from 'astro'
import { getCollection } from 'astro:content'
import satori from 'satori'
import sharp from 'sharp'
import { site } from '@/config/site'

interface Cover {
	route: string
	section: string
	title: string
	description: string
	pubDate?: Date
}

export async function getStaticPaths() {
	const [posts, drinks] = await Promise.all([
		getCollection('blog', ({ data }) => !data.draft),
		getCollection('drinks', ({ data }) => !data.draft),
	])

	const covers: Cover[] = [
		{ route: 'home', section: 'Journal', title: site.title, description: site.description },
		{
			route: 'drinks',
			section: 'Drinks',
			title: '酒单',
			description: '鸡尾酒的配方、风味，以及在吧台听到的故事。',
		},
		{
			route: 'guestbook',
			section: 'Guestbook',
			title: '留言板',
			description: '来打个招呼吧。要是喝到特别好喝的干马天尼，记得告诉我店名。',
		},
		...posts.map(({ id, data }) => ({
			route: `blog/${id}`,
			section: data.category || 'Blog',
			title: data.title,
			description: data.description,
			pubDate: data.pubDate,
		})),
		...drinks.map(({ id, data }) => ({
			route: `drinks/${id}`,
			section: 'Drinks',
			title: data.title,
			description: data.description,
			pubDate: data.pubDate,
		})),
	]

	return covers.flatMap(cover => [
		{ params: { route: cover.route }, props: { ...cover, dark: false } },
		{ params: { route: `${cover.route}/dark` }, props: { ...cover, dark: true } },
	])
}

// Satori needs WOFF for these fonts. Reuse the Simplified Chinese faces across covers.
const { resolve } = createRequire(import.meta.url)
const fonts = Promise.all(([400, 700] as const).map(async weight => ({
	name: 'Noto Serif SC',
	weight,
	data: await readFile(resolve(
		`@fontsource/noto-serif-sc/files/noto-serif-sc-chinese-simplified-${weight}-normal.woff`,
	)),
})))

function block(style: Record<string, string | number>, children?: Parameters<typeof satori>[0]) {
	return { type: 'div', props: { style: { display: 'flex', ...style }, children } }
}

export const GET: APIRoute = async ({ props }) => {
	const { route, title, description, section, pubDate, dark } = props as Cover & { dark: boolean }
	const ink = '#192f44'
	const paper = '#faf8f2'
	const color = dark ? paper : ink
	const isHome = route === 'home'
	const { hostname, host } = new URL(site.url)
	const address = hostname === 'localhost' || hostname === '127.0.0.1' ? (isHome ? '' : `/${route}`) : host
	const fontSize = isHome ? 144 : title.length > 12 ? 76 : 100
	const date = pubDate?.toISOString().slice(0, 10).replaceAll('-', ' / ')
	const row = { alignItems: 'center', justifyContent: 'space-between' }

	const cover = block({
		width: '100%', height: '100%', padding: '60px 80px',
		flexDirection: 'column', justifyContent: 'space-between',
		backgroundColor: dark ? ink : paper, color,
		fontFamily: 'Noto Serif SC', fontSize: 26,
	}, [
		block({ ...row, borderBottom: `2px solid ${color}`, paddingBottom: 22 }, [
			block({ alignItems: 'center', fontWeight: 700, letterSpacing: 4 }, [
				block({ width: 20, height: 20, backgroundColor: '#c14a31', marginRight: 18 }),
				section.toUpperCase(),
			]),
			block({ letterSpacing: 2 }, date),
		]),
		block({ flexDirection: 'column' }, [
			block({ fontSize, fontWeight: 700, lineHeight: 1.25, lineClamp: 2, wordBreak: 'break-word' }, title),
			block({ fontSize: 32, lineHeight: 1.6, lineClamp: 2, marginTop: 26 }, description),
		]),
		block({ ...row, borderTop: `1px solid ${color}`, paddingTop: 18 }, [
			block({ fontSize: 32, fontWeight: 700 }, isHome ? site.author : site.title),
			block({ letterSpacing: 1 }, address),
		]),
	])

	const svg = await satori(cover, { width: 1200, height: 630, fonts: await fonts })
	const png = await sharp(Buffer.from(svg)).png().toBuffer()
	return new Response(new Uint8Array(png), {
		headers: {
			'Content-Type': 'image/png',
			'Cache-Control': 'public, max-age=31536000, immutable',
		},
	})
}
