import { notFound } from 'next/navigation'
import { LiveProject } from '@/components/live-portfolio'
import { authenticatedPreview, publishedHomepage } from '@/site-data'

export const metadata = { robots: { index: false, follow: false } }

export default async function Preview({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const projectID = Number(id)
  if (!/^\d+$/.test(id) || !Number.isSafeInteger(projectID)) notFound()
  const { payload, user } = await authenticatedPreview()
  const [project, home] = await Promise.all([
    payload.findByID({ collection: 'projects', id: projectID, draft: true, depth: 1, user, overrideAccess: false, disableErrors: true }),
    publishedHomepage(),
  ])
  if (!project) notFound()
  return <LiveProject project={project} architectName={home.architectName} />
}
