import { getBlogPostsNewestFirst } from 'app/blog/utils'
import { BlogArticle } from 'app/components/blog-article'

export default function Page() {
  const [latestPost] = getBlogPostsNewestFirst()

  return latestPost ? <BlogArticle post={latestPost} /> : <p>No posts yet.</p>
}
