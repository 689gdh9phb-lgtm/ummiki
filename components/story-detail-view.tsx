'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { BackButton } from '@/components/back-button'
import type { Story } from '@/lib/data/stories'

export function StoryDetailView({ story }: { story: Story }) {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/30 pb-12 safe-area-inset">
      <div className="px-5 py-6"><div className="mb-4"><BackButton label="Истории" /></div></div>
      <div className="px-5">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative mb-6 h-64 overflow-hidden rounded-2xl bg-secondary/40 md:h-80"
        >
          <Image
            src={story.image}
            alt={`Иллюстрация к истории «${story.title}»`}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            priority
            className="object-contain"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6 rounded-2xl bg-secondary/50 p-5"
        >
          <h1 className="mb-2 text-2xl font-bold text-foreground">{story.title}</h1>
          <p className="text-sm text-muted-foreground">{story.readingTime} чтения</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="mb-6 space-y-4 rounded-2xl border border-border/50 bg-card p-5 shadow-[0_4px_16px_rgba(123,63,242,0.06)]"
        >
          {story.content.map((paragraph, index) => <p key={index} className="text-base leading-relaxed text-foreground">{paragraph}</p>)}
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.4 }}>
          <h2 className="mb-3 text-lg font-semibold text-foreground">Вопросы</h2>
          <div className="rounded-2xl border border-border/30 bg-secondary/50 p-5">
            <ol className="space-y-3">
              {story.questions.map((question, index) => (
                <li key={question} className="flex gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">{index + 1}</span>
                  <span className="pt-0.5 text-sm leading-relaxed text-foreground/90">{question}</span>
                </li>
              ))}
            </ol>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
