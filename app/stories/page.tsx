import { StoriesList } from '@/components/stories-list'
import { cms } from '@/lib/cms'
import type { StoryCategory, StoryPreview } from '@/lib/data/stories'

export default async function StoriesPage() {
  const entries = await cms.getEntries('stories')
  const cmsStories: StoryPreview[] = entries
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => a.data.sortOrder - b.data.sortOrder)
    .map((entry) => ({
      id: entry.slug,
      title: entry.data.title,
      category: entry.data.category as StoryCategory,
      readingTime: entry.data.readingTime,
      image: entry.data.image,
    }))

  return <StoriesList cmsStories={cmsStories} />
}
