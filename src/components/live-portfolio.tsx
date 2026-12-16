'use client'

import { isLivePreviewEvent, mergeData, ready } from '@payloadcms/live-preview'
import { useEffect, useState } from 'react'
import type { Home, Project } from '@/payload-types'
import { Homepage, ProjectPage } from './portfolio'

function useLivePortfolio<T extends Home | Project>(initialData: T) {
  const [data, setData] = useState(initialData)

  useEffect(() => {
    const serverURL = window.location.origin
    const editor = window.opener || window.parent
    let revision = 0

    async function onMessage(event: MessageEvent) {
      if (event.source !== editor || !isLivePreviewEvent(event, serverURL)) return

      const { collectionSlug, data: incomingData, globalSlug, locale } = event.data
      if (!collectionSlug && !globalSlug) return
      const requestRevision = ++revision

      try {
        const updated = await mergeData({
          collectionSlug,
          depth: 1,
          globalSlug,
          incomingData,
          initialData,
          locale,
          serverURL,
        })
        if (requestRevision === revision && updated && ('heroTitle' in updated || 'title' in updated)) {
          setData(updated)
        }
      } catch {
        // Keep the last preview if a relationship request fails.
      }
    }

    window.addEventListener('message', onMessage)
    ready({ serverURL })

    return () => {
      revision++
      window.removeEventListener('message', onMessage)
    }
  }, [initialData])

  return data
}

export function LiveHome({ home, projects }: { home: Home; projects: Project[] }) {
  const data = useLivePortfolio(home)
  return <Homepage home={data} projects={projects} />
}

export function LiveProject({ project, architectName }: { project: Project; architectName: string }) {
  const data = useLivePortfolio(project)
  return <ProjectPage project={data} architectName={architectName} />
}
