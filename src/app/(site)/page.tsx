import { Homepage } from '@/components/portfolio'
import { publishedHomepage, publishedProjects } from '@/site-data'

export const dynamic = 'force-dynamic'

export default async function Page() {
  const [home, projects] = await Promise.all([publishedHomepage(), publishedProjects()])
  return <Homepage home={home} projects={projects} />
}
