export const profile = {
	siteName: 'suhui.log',
	name: 'suhui',
	nickname: 'suhui',
	avatar: '/avatar.jpg',
	institution: 'University of Science and Technology of China',
	department: 'USTC NIC, Network Information Center',
	email: 'daisyhuisu@outlook.com',
	description: 'suhui 的个人博客。写 Linux 和校园网，偶尔记几杯在合肥喝过的酒。',
	heroSubtitle: '在中科大折腾校园网，写 Go 和 C++。\n喜欢看电影，也喜欢干马天尼里的橄榄。',
	interests: [
		'Arch Linux / NixOS / Nix-Darwin',
		'Golang / C++',
		'网络与基础设施',
		'书影音',
		'世界酒吧与酒单',
	],
	systems: ['Arch Linux', 'NixOS', 'Nix-Darwin'],
	languages: ['Go', 'C++'],
	links: {
		github: 'https://github.com/Sujiuzii/',
		email: 'mailto:daisyhuisu@outlook.com',
		douban: 'https://www.douban.com/people/253239305/',
	},
	doubanId: '253239305',
	details: {
		direction: 'Agent Security',
		longTermProjects: 'USTC ITDR',
		editorTerminalShell: 'Neovim / VS Code / tmux / zsh',
		hardware: 'MacBook Air M4',
	},
} as const;

export const profileLinks = [
	{
		name: 'GitHub',
		url: profile.links.github,
		icon: 'mdi:github',
	},
	{
		name: '邮箱',
		url: profile.links.email,
		icon: 'mdi:email-outline',
	},
	{
		name: '豆瓣',
		url: profile.links.douban,
		icon: 'mdi:book-open-variant-outline',
	},
] as const;
