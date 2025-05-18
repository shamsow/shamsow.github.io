import Image from 'next/image'
import Link from 'next/link'

export function useMDXComponents(components) {
  return {
    // Allows customizing built-in components, e.g. to add styling.
    h1: ({ children }) => <h1 className="text-4xl font-bold mb-4">{children}</h1>,
    h2: ({ children }) => <h2 className="text-3xl font-semibold mb-3">{children}</h2>,
    h3: ({ children }) => <h3 className="text-2xl font-semibold mb-2">{children}</h3>,
    p: ({ children }) => <p className="mb-4">{children}</p>,
    a: ({ href, children }) => (
      <Link href={href} className="text-blue-600 hover:underline">
        {children}
      </Link>
    ),
    img: ({ src, alt, width, height }) => (
      <Image
        src={src}
        alt={alt}
        width={width || 800}
        height={height || 400}
        className="rounded-lg my-4"
      />
    ),
    code: ({ children, className }) => (
      <code className={`${className} bg-gray-100 dark:bg-gray-800 rounded px-1`}>
        {children}
      </code>
    ),
    pre: ({ children }) => (
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto my-4">
        {children}
      </pre>
    ),
    ...components,
  }
} 