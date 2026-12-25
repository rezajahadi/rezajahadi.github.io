import { getCollection, type CollectionEntry } from 'astro:content';

export async function getPublishedPosts() {
  const posts = await getCollection('blog');
  const slugs = new Map<string, string>();
  // Include drafts in this check so they cannot reserve a published article's URL.
  for (const post of posts) {
    const slug = articleSlug(post);
    const previous = slugs.get(slug);
    if (previous !== undefined) {
      throw new Error(`Duplicate article URL /blog/${slug}/ in "${previous}" and "${post.id}". Choose a unique URL slug.`);
    }
    slugs.set(slug, post.id);
  }
  return posts.filter(({ data }) => !data.draft)
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime() || a.id.localeCompare(b.id));
}

export async function getProjects() {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}

export const articleSlug = (post: CollectionEntry<'blog'>) => post.data.urlSlug ?? post.id;
export const articleUrl = (post: CollectionEntry<'blog'>) => `/blog/${articleSlug(post)}/`;
export const projectUrl = (id: string) => `/projects/${id}/`;
export const dateLabel = new Intl.DateTimeFormat('en', {
  year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC',
});
export const dateAttribute = (date: Date) => date.toISOString().slice(0, 10);

export function readingMinutes(markdown = '') {
  const prose = markdown
    .replace(/^```[^\n]*\n[\s\S]*?^```[^\n]*/gm, '')
    .replace(/^~~~[^\n]*\n[\s\S]*?^~~~[^\n]*/gm, '')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '');
  const words = [...new Intl.Segmenter('en', { granularity: 'word' }).segment(prose)]
    .filter(({ isWordLike }) => isWordLike).length;
  return Math.max(1, Math.ceil(words / 220));
}
