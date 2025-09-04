import { defineDocumentType, defineNestedType, makeSource } from 'contentlayer/source-files'

const Metric = defineNestedType(() => ({
  name: 'Metric',
  fields: {
    kpi: { type: 'string', required: true },
    baseline: { type: 'string', required: true },
    delta: { type: 'string', required: true },
    period: { type: 'string', required: true }
  }
}))

export const Case = defineDocumentType(() => ({
  name: 'Case',
  filePathPattern: `cases/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    title: { type: 'string', required: true },
    slug: { type: 'string', required: true },
    industry: { type: 'list', of: { type: 'string' }, required: true },
    services: { type: 'list', of: { type: 'string' }, required: true },
    summary: { type: 'string', required: true },
    date: { type: 'date', required: true },
  metrics: { type: 'list', of: Metric, required: true },
    heroImage: { type: 'string', required: false },
    quote: { type: 'string', required: false },
    quoteAuthor: { type: 'string', required: false },
    company: { type: 'string', required: false },
    seoTitle: { type: 'string', required: false },
    seoDescription: { type: 'string', required: false },
    ogImage: { type: 'string', required: false }
  },
  computedFields: {
    url: { type: 'string', resolve: (doc: any) => `/cases/${doc.slug}` }
  }
}))

export const Insight = defineDocumentType(() => ({
  name: 'Insight',
  filePathPattern: `insights/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    title: { type: 'string', required: true },
    slug: { type: 'string', required: true },
    summary: { type: 'string', required: true },
    date: { type: 'date', required: true },
    tags: { type: 'list', of: { type: 'string' }, required: false },
    cover: { type: 'string', required: false }
  },
  computedFields: {
    url: { type: 'string', resolve: (doc: any) => `/insights/${doc.slug}` }
  }
}))

export const Team = defineDocumentType(() => ({
  name: 'Team',
  filePathPattern: `team/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    name: { type: 'string', required: true },
    role: { type: 'string', required: true },
    headshot: { type: 'string', required: false },
    bio: { type: 'string', required: true },
    focus: { type: 'list', of: { type: 'string' }, required: false },
    linkedin: { type: 'string', required: false },
    email: { type: 'string', required: false }
  }
}))

export const Service = defineDocumentType(() => ({
  name: 'Service',
  filePathPattern: `services/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    name: { type: 'string', required: true },
    slug: { type: 'string', required: true },
    problem: { type: 'string', required: true },
    approach: { type: 'string', required: true },
    deliverables: { type: 'string', required: true },
    durationTeam: { type: 'string', required: true },
    faqs: { type: 'string', required: false }
  },
  computedFields: {
    url: { type: 'string', resolve: (doc: any) => `/services/${doc.slug}` }
  }
}))

export default makeSource({
  contentDirPath: 'content',
  documentTypes: [Case, Insight, Team, Service],
  disableImportAliasWarning: true
})
