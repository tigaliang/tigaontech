import { formatDate, type BlogPost } from 'app/blog/utils'
import { CustomMDX } from './mdx'

export function BlogArticle({ post }: { post: BlogPost }) {
  const { title, publishedAt } = post.metadata

  return (
    <article>
      <h1 className="title font-semibold text-2xl tracking-tighter">{title}</h1>
      <p className="mt-2 mb-8 text-sm text-neutral-600 dark:text-neutral-400">
        <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
      </p>
      <div className="prose">
        <CustomMDX source={post.content} />
      </div>
    </article>
  )
}
