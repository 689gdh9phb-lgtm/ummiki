import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { BackButton } from '@/components/back-button'
import { StoryDetailView } from '@/components/story-detail-view'
import { cms } from '@/lib/cms'
import { stories, type StoryCategory } from '@/lib/data/stories'

interface StoryDetailPageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  const entries = await cms.getEntries('stories')
  return [
    ...stories.map(({ id }) => ({ id })),
    ...entries.filter((entry) => entry.data.status === 'published').map(({ slug }) => ({ id: slug })),
  ]
}

export default async function StoryDetailPage({ params }: StoryDetailPageProps) {
  const { id } = await params
  const entry = await cms.getEntry('stories', id)

  if (entry?.data.status === 'published') {
    return (
      <main className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/30 pb-12 safe-area-inset">
        <div className="px-5 py-6"><div className="mb-4"><BackButton label="Истории" /></div></div>
        <div className="mb-6 px-5">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl shadow-lg">
            <Image src={entry.data.image} alt={entry.data.imageAlt} fill sizes="(max-width: 768px) 100vw, 700px" className="object-cover" />
          </div>
        </div>
        <article className="px-5">
          <h1 className="mb-2 text-2xl font-bold text-foreground">{entry.data.title}</h1>
          <p className="mb-6 text-sm text-muted-foreground">{entry.data.readingTime} чтения</p>
          <div className="mb-6 space-y-4 rounded-2xl border border-border/50 bg-card p-5 shadow-[0_4px_16px_rgba(123,63,242,0.06)]">
            <Content markdown={entry.body} className="space-y-4 text-base leading-relaxed text-foreground [&_p]:leading-relaxed" />
          </div>
          <section aria-labelledby="story-questions-title">
            <h2 id="story-questions-title" className="mb-3 text-lg font-semibold text-foreground">Вопросы</h2>
            <div className="rounded-2xl border border-border/30 bg-secondary/50 p-5">
              <ol className="space-y-3">
                {entry.data.questions.map((question, index) => (
                  <li key={question} className="flex gap-3">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">{index + 1}</span>
                    <span className="pt-0.5 text-sm leading-relaxed text-foreground/90">{question}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </article>
      </main>
    )
  }

  const story = stories.find((item) => item.id === id)
  if (!story) notFound()
  return <StoryDetailView story={story} />
}
