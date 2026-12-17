import { profile } from "@/data/profile";
import type { PageProps } from "@/types";

export const home: PageProps = {
    title: profile.siteName,
    description: profile.description,
    url: "home",
};


export const about: PageProps = {
    title: "关于 suhui",
    description: "我在中科大网络信息中心做什么，以及怎么联系我。",
    url: "home",
};

export const error404: PageProps = {
    title: "404 - 页面不存在",
    description: "这个页面暂时不存在。",
    url: "home",
};

export const blog: PageProps = {
    title: "文章",
    description: "系统、编程、网络与书影音相关的个人笔记。",
    url: "home",
};
