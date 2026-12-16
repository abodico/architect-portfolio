import type { Metadata } from 'next'
import { cache } from 'react'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { ProjectPage } from '@/components/portfolio'
import { publishedHomepage } from '@/site-data'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

const findProject = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const { docs: [project] } = await payload.find({
    collection: 'projects',
    where: { slug: { equals: slug }, _status: { equals: 'published' } },
    limit: 1,
    depth: 1,
    overrideAccess: false,
  })
  return project
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = await findProject(slug)
  if (!project) notFound()
  return { title: project.title, description: project.description }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const project = await findProject(slug)
  if (!project) notFound()
  const home = await publishedHomepage()
  return <ProjectPage project={project} architectName={home.architectName} />
}
