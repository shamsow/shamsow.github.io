import Link from 'next/link'

const dayAndMonthFormatter = new Intl.DateTimeFormat('en', {
  day: '2-digit',
  month: '2-digit',
  timeZone: 'UTC'
})

const monthAndYearFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  timeZone: 'UTC',
  year: 'numeric'
})

function groupPostsByYear(posts) {
  const groups = new Map()

  posts.forEach((post) => {
    const year = post.publishedAt.slice(0, 4)
    const group = groups.get(year) ?? []
    group.push(post)
    groups.set(year, group)
  })

  return [...groups.entries()]
}

function formatDate(date, formatter) {
  return formatter.format(new Date(`${date}T00:00:00Z`))
}

export function HomeWritingList({ posts }) {
  const groups = groupPostsByYear(posts)

  return (
    <section className="mt-12">
      <Link href="/writing" className="inline-block">
        <h2 className="mb-4">Writing</h2>
      </Link>

      {posts.length === 0 ? (
        <p className="text-sm text-gray-500">The first article is in progress.</p>
      ) : (
        <div className="text-sm">
          <div className="grid grid-cols-6 py-2 font-medium text-gray-500">
            <span className="col-span-1 hidden md:block">Year</span>
            <span className="col-span-6 grid grid-cols-4 md:col-span-5 md:grid-cols-8">
              <span className="col-span-1">Date</span>
              <span className="col-span-3 md:col-span-7">Title</span>
            </span>
          </div>

          <div className="group/writing-list">
            {groups.map(([year, yearPosts]) => (
              <ul key={year} className="list-none p-0 group-hover/writing-list:text-gray-300">
                {yearPosts.map((post, postIndex) => (
                  <li key={post.slug} className="group/writing-item grid grid-cols-6 p-0">
                    <span
                      className={`pointer-events-none col-span-1 hidden items-center tabular-nums transition-colors duration-200 group-hover/writing-item:text-gray-900 md:grid ${postIndex === 0 ? 'border-t border-gray-200' : ''}`}
                    >
                      {postIndex === 0 ? year : ''}
                    </span>
                    <Link
                      href={`/writing/${post.slug}`}
                      className="col-span-6 transition-colors duration-200 group-hover/writing-item:text-gray-900 md:col-span-5"
                    >
                      <span className="grid grid-cols-4 items-center border-t border-gray-200 py-4 md:grid-cols-8">
                        <span className="col-span-1 tabular-nums">
                          <time dateTime={post.publishedAt} className="hidden md:block">
                            {formatDate(post.publishedAt, dayAndMonthFormatter)}
                          </time>
                          <time dateTime={post.publishedAt} className="md:hidden">
                            {formatDate(post.publishedAt, monthAndYearFormatter)}
                          </time>
                        </span>
                        <span className="col-span-3 line-clamp-3 md:col-span-7">
                          {post.title}
                          {post.draft && <span className="ml-2 text-xs text-amber-700">Draft</span>}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
