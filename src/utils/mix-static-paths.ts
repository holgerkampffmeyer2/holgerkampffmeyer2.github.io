import type { BlogPostData } from '../types/blog';
import { loadBlogPosts } from './blog-data';

export interface MixPageProps {
  post: BlogPostData;
  prevPost: BlogPostData | null;
  nextPost: BlogPostData | null;
  isLatest: boolean;
}

/** Shared static paths so both locale variants contain exactly the same mixes. */
export async function getMixStaticPaths() {
  const allPosts = await loadBlogPosts();
  const postsWithTracklists = allPosts.filter((post: BlogPostData) => post.hasTracklist);

  return postsWithTracklists.map((post: BlogPostData, index: number) => {
    const currentIndex = index;
    const prevPost = currentIndex < postsWithTracklists.length - 1 ? postsWithTracklists[currentIndex + 1] : null;
    const nextPost = currentIndex > 0 ? postsWithTracklists[currentIndex - 1] : null;
    const isLatest = index === 0;

    return {
      params: { number: post.slug },
      props: { post, prevPost, nextPost, isLatest } satisfies MixPageProps,
    };
  });
}
