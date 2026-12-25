import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { articleUrl, getPublishedPosts } from '../data/content';
import { writingDescription } from '../data/profile';

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Set the site URL in astro.config.mjs before generating RSS.');
  return rss({
    title: 'Writing by Reza Jahadi',
    description: writingDescription,
    site: new URL('/blog/', site),
    items: (await getPublishedPosts()).map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      categories: post.data.tags,
      link: articleUrl(post),
    })),
  });
};
