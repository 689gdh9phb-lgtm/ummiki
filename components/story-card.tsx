'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useTelegram } from './telegram-provider'
import type { StoryPreview } from '@/lib/data/stories'

const categoryLabels: Record<StoryPreview['category'], string> = {
  honesty: 'Честность',
  kindness: 'Доброта и помощь',
  family: 'Семья и дружба',
  self: 'Работа над собой',
  gratitude: 'Благодарность',
}

interface StoryCardProps {
  story: StoryPreview
  index: number
}

export function StoryCard({ story, index }: StoryCardProps) {
  const { hapticFeedback } = useTelegram()

  return (
    <Link href={`/stories/${story.id}`} onClick={() => hapticFeedback('light')}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          delay: index * 0.1,
          duration: 0.4,
          ease: [0.25, 0.46, 0.45, 0.94]
        }}
        whileHover={{ scale: 1.01, y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="overflow-hidden rounded-[20px] bg-card shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
      >
        <div className="relative aspect-[16/9] bg-secondary/40">
          <Image
            src={story.image}
            alt={`Иллюстрация к истории «${story.title}»`}
            fill
            sizes="(max-width: 768px) 100vw, 600px"
            className="object-contain"
          />
        </div>
        <div className="flex min-h-32 flex-col justify-between gap-4 bg-secondary/50 p-5">
          <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {categoryLabels[story.category]}
          </span>
          <h3 className="text-xl font-bold leading-tight text-foreground">
            {story.title}
          </h3>
        </div>
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            {/* Book icon */}
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none"
              className="text-primary flex-shrink-0"
            >
              <path 
                d="M12 6.25278V19.2528M12 6.25278C10.8321 5.47686 9.24649 5 7.5 5C5.75351 5 4.16789 5.47686 3 6.25278V19.2528C4.16789 18.4769 5.75351 18 7.5 18C9.24649 18 10.8321 18.4769 12 19.2528M12 6.25278C13.1679 5.47686 14.7535 5 16.5 5C18.2465 5 19.8321 5.47686 21 6.25278V19.2528C19.8321 18.4769 18.2465 18 16.5 18C14.7535 18 13.1679 18.4769 12 19.2528" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-sm text-muted-foreground">
              {story.readingTime} чтения
            </span>
          </div>
          <span className="text-primary font-semibold text-sm flex-shrink-0">
            Читать
          </span>
        </div>
      </motion.div>
    </Link>
  )
}
