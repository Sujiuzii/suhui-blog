export const profile = {
	siteName: 'suhui.log',
	name: 'suhui',
	nickname: 'suhui',
	avatar: '/avatar.jpg',
	institution: 'University of Science and Technology of China',
	department: 'USTC NIC, Network Information Center',
	email: 'daisyhuisu@outlook.com',
	description:
		'USTC NIC 成员，Arch Linux / NixOS / Nix-Darwin 使用者。白天修网络和系统，夜里给笔记、电影和酒单调一点霓虹色。',
	heroSubtitle: '在终端和吧台之间切换：写代码、折腾系统、看书看片，也给每一杯酒留一行日志。',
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
		editorTerminalShell: 'neovim / vscode / tmux / zsh',
		hardware: 'Macbook Air M4',
	},
} as const;

export const profileLinks = [
	{
		name: 'GitHub',
		url: profile.links.github,
		icon: 'mdi:github',
	},
	{
		name: 'Email',
		url: profile.links.email,
		icon: 'mdi:email',
	},
	{
		name: 'Douban',
		url: profile.links.douban,
		icon: 'mdi:book-open-page-variant',
	},
] as const;
