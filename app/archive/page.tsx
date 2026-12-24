import { BlogPosts } from 'app/components/posts'

export const metadata = {
  title: 'Archive',
  description: 'Read my thoughts on Android development, mobile security, Linux kernel, AI applications, physics education tech, and technology leadership.',
}

export default function Page() {
  return (
    <section>
      <h1 className="sr-only">Archive</h1>
      <BlogPosts />
    </section>
  )
}
