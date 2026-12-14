'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { BackButton } from '@/components/back-button'
import { StoryCard } from '@/components/story-card'
import { stories, storyCategories, type StoryCategory, type StoryPreview } from '@/lib/data/stories'

export function StoriesList({ cmsStories }: { cmsStories: StoryPreview[] }) {
  const [activeCategory, setActiveCategory] = useState<StoryCategory | 'all'>('all')
  const allStories: StoryPreview[] = [...cmsStories, ...stories]
  const filteredStories = activeCategory === 'all'
    ? allStories
    : allStories.filter((story) => story.category === activeCategory)

  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/30 px-5 py-6 pb-12 safe-area-inset">
      <div className="mb-6"><BackButton /></div>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <h1 className="mb-2 text-2xl font-bold text-foreground">Истории</h1>
        <p className="text-sm text-muted-foreground">Поучительные истории для души</p>
      </motion.div>
      <motion.nav
        aria-label="Фильтр историй по темам"
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="-mx-5 mb-8 overflow-x-auto px-5 scrollbar-hide"
      >
        <div className="flex w-max gap-2">
          {storyCategories.map((category) => {
            const isActive = activeCategory === category.id
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                aria-pressed={isActive}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${isActive ? 'bg-primary text-primary-foreground shadow-sm' : 'bg-secondary text-secondary-foreground hover:bg-secondary/70'}`}
              >
                {category.label}
              </button>
            )
          })}
        </div>
      </motion.nav>
      {filteredStories.length > 0 ? (
        <div className="space-y-6">
          {filteredStories.map((story, index) => <StoryCard key={story.id} story={story} index={index} />)}
        </div>
      ) : (
        <p className="py-12 text-center text-sm text-muted-foreground">В этой теме пока нет историй</p>
      )}
    </main>
  )
}
