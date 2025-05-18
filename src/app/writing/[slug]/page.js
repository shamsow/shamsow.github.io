import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  const postsDirectory = path.join(process.cwd(), 'src/content/writing')
  const files = fs.readdirSync(postsDirectory)
  
  return files
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => ({
      slug: file.replace(/\.mdx$/, '')
    }))
}

export async function generateMetadata({ params }) {
  const post = await getPost(params.slug)
  if (!post) return {}

  return {
    title: `${post.title} | Sadat Chowdhury`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
    }
  }
}

async function getPost(slug) {
  const postsDirectory = path.join(process.cwd(), 'src/content/writing')
  const filePath = path.join(postsDirectory, `${slug}.mdx`)
  
  try {
    const fileContents = fs.readFileSync(filePath, 'utf8')
    const { data } = matter(fileContents)
    
    return {
      slug,
      title: data.title,
      date: data.date,
      description: data.description
    }
  } catch (error) {
    return null
  }
}

export default async function WritingPost({ params }) {
  const post = await getPost(params.slug)
  
  if (!post) {
    notFound()
  }

  // Import the MDX file dynamically
  const MDXContent = (await import(`@/content/writing/${params.slug}.mdx`)).default

  return (
    <article className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
        <time className="text-gray-500">{post.date}</time>
      </header>
      <div className="prose prose-lg max-w-none">
        <MDXContent />
      </div>
    </article>
  )
}
