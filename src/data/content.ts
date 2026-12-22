import { getCollection } from 'astro:content';

export async function getPublishedPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime() || a.id.localeCompare(b.id));
}

export async function getProjects() {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}

export const articleUrl = (id: string) => `/blog/${id}/`;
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
