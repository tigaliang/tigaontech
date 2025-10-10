import { BlogPosts } from 'app/components/posts'

export const metadata = {
  title: 'Blog',
  description: 'Read my thoughts on Android development, software security, and technology.',
}

export default function Page() {
  return (
    <section>
      <h1 className="font-semibold text-2xl mb-8 tracking-tighter">Tiga's Blog</h1>
      <BlogPosts />
    </section>
  )
}
