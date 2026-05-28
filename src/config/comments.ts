export type GiscusCommentsConfig = {
	enabled: boolean
	provider: 'giscus'
	repo: string
	repoId: string
	category: string
	categoryId: string
	mapping: 'pathname' | 'url' | 'title' | 'og:title' | 'specific' | 'number'
	strict: '0' | '1'
	reactionsEnabled: '0' | '1'
	emitMetadata: '0' | '1'
	inputPosition: 'top' | 'bottom'
	theme: string
	lang: string
	guestbookTerm?: string
	guestbookDiscussionNumber?: string
}

// Generate repoId/categoryId and verify repository/category values at https://giscus.app.
// The GitHub repository must be public, have Discussions enabled, and have the giscus app installed.
export const comments: GiscusCommentsConfig = {
	enabled: true,
	provider: 'giscus',
	repo: 'Sujiuzii/giscus-discussions',
	repoId: 'R_kgDOSqGQzw',
	category: 'Announcements',
	categoryId: 'DIC_kwDOSqGQz84C-AAz',
	mapping: 'pathname',
	strict: '0',
	reactionsEnabled: '1',
	emitMetadata: '0',
	inputPosition: 'bottom',
	theme: 'preferred_color_scheme',
	lang: 'zh-CN',
}

