import type { Site } from "@/types";
import { profile, profileLinks } from "@/data/profile";

const siteUrl = import.meta.env.PUBLIC_SITE_URL || "http://localhost:4321";

export const site: Site = {
    title: profile.siteName,
    description: profile.description,
    author: profile.name,
    creator: profile.nickname,
    url: siteUrl,
};

export const WebsiteLinks = [
	{
		name: '首页',
		url: '/',
	},
	{
		name: '文章',
		url: '/blog',
	},
	{
		name: '项目',
		url: '/projects',
	},
	{
		name: 'Uses',
		url: '/uses',
	},
	{
		name: '酒单',
		url: '/drinks',
	},
	{
		name: '友链',
		url: '/friends',
	},
	{
		name: '留言板',
		url: '/guestbook',
	},
	{
		name: '关于',
		url: '/about',
	},
]

export const SocialLinks = profileLinks;
