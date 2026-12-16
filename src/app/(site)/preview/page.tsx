import { LiveHome } from '@/components/live-portfolio'
import { homeContent } from '@/content'
import { authenticatedPreview, publishedProjects } from '@/site-data'

export const metadata = { robots: { index: false, follow: false } }

export default async function Preview() {
  const { payload, user } = await authenticatedPreview()
  const [home, projects] = await Promise.all([
    payload.findGlobal({ slug: 'home', draft: true, depth: 1, user, overrideAccess: false }),
    publishedProjects(),
  ])
  return <LiveHome home={{ ...homeContent, ...home }} projects={projects} />
}
