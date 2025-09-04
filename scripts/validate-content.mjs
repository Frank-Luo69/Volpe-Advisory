#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const contentRoot = path.resolve('content')

const schemas = {
  cases: {
    required: ['title', 'slug', 'industry', 'services', 'summary', 'date', 'metrics']
  },
  insights: {
    required: ['title', 'slug', 'summary', 'date']
  },
  team: {
    required: ['name', 'role', 'bio']
  },
  services: {
    required: ['name', 'slug', 'problem', 'approach', 'deliverables', 'durationTeam']
  }
}

let failed = false

for (const folder of Object.keys(schemas)) {
  const dir = path.join(contentRoot, folder)
  if (!fs.existsSync(dir)) continue
  const files = fs.readdirSync(dir)
  for (const f of files) {
    if (!f.endsWith('.md') && !f.endsWith('.mdx')) continue
    const full = path.join(dir, f)
    const raw = fs.readFileSync(full, 'utf8')
    const { data } = matter(raw)
    const { required } = schemas[folder]
    for (const key of required) {
      if (data[key] === undefined) {
        console.error(`[content] ${folder}/${f} missing required field: ${key}`)
        failed = true
      }
    }
  }
}

if (failed) {
  process.exit(1)
} else {
  console.log('Content validation passed')
}
