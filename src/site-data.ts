import { getPayload } from 'payload'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import config from '@payload-config'
import { homeContent } from './content'

export async function publishedHomepage() {
  const payload = await getPayload({ config })
  const home = await payload.findGlobal({ slug: 'home', depth: 1, draft: false })
  return { ...homeContent, ...home }
}

export async function publishedProjects() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'projects',
    where: { _status: { equals: 'published' } },
    sort: ['displayOrder', 'title'],
    limit: 0,
    depth: 1,
    overrideAccess: false,
  })
  return docs
}

export async function authenticatedPreview() {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) notFound()
  return { payload, user }
}
