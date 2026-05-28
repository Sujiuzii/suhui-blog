import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import rehypeFigureTitle from "rehype-figure-title"
import { rehypeAccessibleEmojis } from 'rehype-accessible-emojis'
import { remarkReadingTime } from './src/plugins/remark-reading-time.mjs'
import { remarkModifiedTime } from './src/plugins/remark-modified-time.mjs'
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';

const siteUrl = process.env.PUBLIC_SITE_URL || 'http://localhost:4321';

// https://astro.build/config
export default defineConfig({
    integrations: [
        icon(),
        sitemap({
            changefreq: 'weekly',
            priority: 0.7,
            lastmod: new Date(),
            customPages: [],
            filter: (page) => !page.includes('/og/'),
        }),
    ],

    markdown: {
        remarkPlugins: [remarkReadingTime, remarkModifiedTime],
		rehypePlugins: [rehypeFigureTitle, rehypeAccessibleEmojis],
    },

    site: siteUrl,

    vite: {
        plugins: [tailwindcss()],
    }
});
