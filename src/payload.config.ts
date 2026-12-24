import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { buildConfig, type Access, type Field } from 'payload'
import sharp from 'sharp'
import { homeContent } from './content'

const directory = path.dirname(fileURLToPath(import.meta.url))
const databaseURL = process.env.TURSO_DATABASE_URL || process.env.DATABASE_URL || 'file:./portfolio.db'
const blobToken = process.env.BLOB_READ_WRITE_TOKEN

if (process.env.VERCEL === '1' && (
  !databaseURL.startsWith('libsql://') || !process.env.TURSO_AUTH_TOKEN ||
  !blobToken || !process.env.PAYLOAD_SECRET
)) {
  throw new Error('Vercel requires TURSO_DATABASE_URL, TURSO_AUTH_TOKEN, BLOB_READ_WRITE_TOKEN, and PAYLOAD_SECRET.')
}

const authenticated: Access = ({ req }) => Boolean(req.user)

const homeFields: Field[] = [
  { name: 'architectName', type: 'text', required: true, defaultValue: homeContent.architectName },
  { name: 'professionalTitle', type: 'text', defaultValue: homeContent.professionalTitle },
  { name: 'heroTitle', type: 'textarea', required: true, defaultValue: homeContent.heroTitle },
  { name: 'heroDescription', type: 'textarea', required: true, defaultValue: homeContent.heroDescription },
  { name: 'heroImage', type: 'upload', relationTo: 'media' },
  { name: 'workTitle', type: 'text', required: true, defaultValue: homeContent.workTitle },
  {
    type: 'collapsible',
    label: 'Services',
    fields: [
      { name: 'showServices', type: 'checkbox', defaultValue: true },
      { name: 'servicesTitle', type: 'text', defaultValue: 'Services' },
      {
        name: 'services',
        type: 'array',
        admin: { description: 'Add the services you offer. An empty list displays suggested services if the section is enabled.' },
        fields: [
          { name: 'title', type: 'text', required: true },
          { name: 'description', type: 'textarea', required: true },
        ],
      },
    ],
  },
  {
    type: 'collapsible',
    label: 'Testimonials',
    fields: [
      { name: 'testimonialsTitle', type: 'text', defaultValue: 'Client Testimonials' },
      {
        name: 'testimonials',
        type: 'array',
        admin: { description: 'Add quotes you have permission to publish. The section appears when the list contains a complete testimonial.' },
        fields: [
          { name: 'quote', type: 'textarea', required: true },
          { name: 'name', type: 'text', required: true },
          { name: 'attribution', type: 'text', label: 'Role or Project' },
        ],
      },
    ],
  },
  { name: 'aboutTitle', type: 'text', required: true, defaultValue: homeContent.aboutTitle },
  { name: 'aboutDescription', type: 'textarea', required: true, defaultValue: homeContent.aboutDescription },
  {
    type: 'collapsible',
    label: 'Achievements',
    fields: [
      { name: 'achievementsTitle', type: 'text', defaultValue: 'Achievements' },
      {
        name: 'achievements',
        type: 'array',
        fields: [
          { name: 'title', type: 'text', required: true },
          { name: 'category', type: 'select', required: true, options: ['Award', 'Certification', 'Publication', 'Exhibition', 'Other'] },
          { name: 'organization', type: 'text' },
          { name: 'year', type: 'number', min: 1900, max: 9999 },
          { name: 'description', type: 'textarea' },
        ],
      },
    ],
  },
  { name: 'contactTitle', type: 'text', required: true, defaultValue: homeContent.contactTitle },
  { name: 'contactEmail', type: 'email', defaultValue: homeContent.contactEmail },
  { name: 'contactPhone', type: 'text', defaultValue: homeContent.contactPhone },
  { name: 'contactLocation', type: 'text', defaultValue: homeContent.contactLocation },
]

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || '',
  db: sqliteAdapter({
    client: { url: databaseURL, authToken: process.env.TURSO_AUTH_TOKEN },
    push: databaseURL.startsWith('file:'),
  }),
  plugins: [vercelBlobStorage({
    collections: { media: true },
    token: blobToken,
    enabled: Boolean(blobToken),
    alwaysInsertFields: true,
    clientUploads: true,
  })],
  sharp,
  admin: { user: 'users', importMap: { baseDir: directory } },
  typescript: { outputFile: path.resolve(directory, 'payload-types.ts') },
  collections: [
    { slug: 'users', auth: true, fields: [] },
    {
      slug: 'media',
      access: { read: () => true, create: authenticated, update: authenticated, delete: authenticated },
      upload: {
        staticDir: process.env.MEDIA_DIRECTORY || path.resolve(directory, '../media'),
        mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
      },
      fields: [{ name: 'alt', type: 'text', required: true }],
    },
    {
      slug: 'projects',
      admin: {
        useAsTitle: 'title',
        livePreview: { url: ({ data }) => data.id ? '/preview/project/' + data.id : null },
      },
      access: {
        read: ({ req }) => req.user ? true : { _status: { equals: 'published' } },
        create: authenticated,
        update: authenticated,
        delete: authenticated,
      },
      versions: { drafts: true },
      fields: [
        { name: 'title', type: 'text', required: true },
        {
          name: 'slug', type: 'text', required: true, unique: true,
          validate: (value: string | null | undefined) =>
            Boolean(value && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) || 'Use lowercase words separated by hyphens.',
        },
        { name: 'category', type: 'text', required: true },
        { name: 'location', type: 'text', required: true },
        { name: 'role', type: 'text', admin: { description: 'Your contribution to this project.' } },
        { name: 'description', type: 'textarea', required: true },
        { name: 'cover', type: 'upload', relationTo: 'media', required: true },
        { name: 'gallery', type: 'array', fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }] },
        { name: 'displayOrder', type: 'number', defaultValue: 0 },
        { name: 'isDemo', type: 'checkbox', defaultValue: false },
      ],
    },
  ],
  globals: [{
    slug: 'home',
    label: 'Homepage',
    admin: { livePreview: { url: '/preview' } },
    access: { read: authenticated, readVersions: authenticated, update: authenticated },
    versions: { drafts: true },
    fields: homeFields,
  }],
})
