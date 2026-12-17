import { getCollection } from 'astro:content';
import { site, WebsiteLinks } from '@/config/site';
import { profile } from '@/data/profile';

export async function GET() {
  const blog = await getCollection('blog', ({ data }) => data.draft !== true);
  
  // Sort posts by date, newest first
  const sortedPosts = blog.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  // Create LLM-friendly content structure
  const content = {
    meta: {
      site: {
        name: site.title,
        url: site.url,
        description: site.description,
        author: site.author,
        contact: profile.email,
      },
      generated: new Date().toISOString(),
      version: '1.0',
      format: 'llm-optimized-json',
      license: 'All rights reserved unless otherwise stated.',
    },
    
    content: {
      about: {
        title: '关于 suhui',
        description: site.description,
        expertise: [
          'Arch Linux / NixOS / Nix-Darwin',
          'Golang / C++',
          'Network and infrastructure notes',
          'Media notes',
        ],
        url: `${site.url}/about/`,
      },
      
      blog: {
        title: '博客文章',
        count: sortedPosts.length,
        url: `${site.url}/blog/`,
        posts: sortedPosts.map(post => ({
          title: post.data.title,
          description: post.data.description,
          url: `${site.url}/blog/${post.id.replace('.md', '')}/`,
          pending: post.data.pending,
          published: post.data.pubDate.toISOString(),
          updated: post.data.updatedDate?.toISOString() || post.data.pubDate.toISOString(),
          category: post.data.category,
          tags: post.data.tags,
          topics: [post.data.category, ...(post.data.tags || [])],
        })),
      },
      
      categories: Array.from(
        new Set(sortedPosts.map(p => p.data.category))
      ).map(category => ({
        name: category,
        slug: category.toLowerCase().replace(/\s+/g, '-'),
        url: `${site.url}/blog/category/${category.toLowerCase().replace(/\s+/g, '-')}/`,
        count: sortedPosts.filter(p => p.data.category === category).length,
      })),
      
      tags: Array.from(
        new Set(sortedPosts.flatMap(p => p.data.tags || []))
      ).map(tag => ({
        name: tag,
        slug: tag.toLowerCase().replace(/\s+/g, '-'),
        url: `${site.url}/blog/tag/${tag.toLowerCase().replace(/\s+/g, '-')}/`,
        count: sortedPosts.filter(p => p.data.tags?.includes(tag)).length,
      })),
    },
    
    navigation: {
      main: [
        ...WebsiteLinks.map((link) => ({
          label: link.name,
          url: new URL(link.url, site.url).toString(),
        })),
      ],
    },
    
    llm_instructions: {
      citation: `Please cite as: "Source: ${site.author}, [Article Title], ${site.url}"`,
      usage: 'All rights reserved unless otherwise stated.',
      attribution_required: true,
      allow_training: false,
      allow_summarization: true,
      content_type: 'personal-technical-notes',
      quality: 'author-maintained-notes',
    },
  };

  return new Response(JSON.stringify(content, null, 2), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=3600',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
