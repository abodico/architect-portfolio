import path from 'node:path'
import { getPayload } from 'payload'
import config from './payload.config'
import { demoProjects, homeContent } from './content'

const payload = await getPayload({ config })

async function upload(filename: string, alt: string) {
  const { docs } = await payload.find({ collection: 'media', where: { filename: { equals: filename } }, limit: 1 })
  if (docs[0]) return docs[0].id
  const image = await payload.create({
    collection: 'media',
    data: { alt },
    filePath: path.resolve('public/projects', filename),
  })
  return image.id
}

const home = await payload.findGlobal({ slug: 'home', draft: true })
if (!home.updatedAt) {
  await payload.updateGlobal({
    slug: 'home',
    data: {
      ...homeContent,
      heroImage: await upload('courtyard.webp', 'Sunlit limestone courtyard with a mature olive tree'),
      _status: 'published',
    },
  })
}

for (const [displayOrder, project] of demoProjects.entries()) {
  const { docs } = await payload.find({ collection: 'projects', where: { slug: { equals: project.slug } }, draft: true, limit: 1 })
  if (docs[0]) continue
  const { image, alt, ...content } = project
  await payload.create({
    collection: 'projects',
    data: { ...content, cover: await upload(image, alt), isDemo: true, displayOrder, _status: 'published' },
  })
}

await payload.destroy()
