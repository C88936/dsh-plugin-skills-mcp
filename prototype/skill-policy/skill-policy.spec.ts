import { afterEach, describe, expect, it } from 'vitest'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { applyExcludedSkills, readDisabledSkills, writeDisabledSkills } from '../src/host/skill-policy.ts'

/** Every temp home created by this file, removed after each test. */
const homes: string[] = []
afterEach(async () => {
  for (const home of homes.splice(0)) await rm(home, { recursive: true, force: true })
})

async function tempHome(): Promise<string> {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-skill-policy-'))
  homes.push(dir)
  return dir
}

describe('skill policy', () => {
  it('merges the disabled list into every preset tool-skill row', () => {
    const inserted = {
      id: 'tool-skill',
      name: '@deepseek-ai/dsh-tool-skill',
      config: { catalogDescriptionMaxLength: 40, excludedSkills: ['deployment-hidden'] },
    }
    const overlayRow = {
      id: 'preset-standard',
      name: '@deepseek-ai/dsh-agent-preset',
      config: { plugins: [inserted] },
    }
    const patches = [
      { insert: [{ id: 'preset-standard', name: '@deepseek-ai/dsh-agent-preset', config: { plugins: [inserted] } }] },
      { insert: [{ id: 'other', name: 'unrelated', config: {} }] },
      overlayRow,
    ]

    applyExcludedSkills(patches, ['alpha', 'beta'])

    expect(inserted.config).toEqual({
      catalogDescriptionMaxLength: 40,
      excludedSkills: ['deployment-hidden', 'alpha', 'beta'],
    })
    expect(overlayRow.config.plugins[0]).toBe(inserted)
  })

  it('leaves the patches untouched when nothing is disabled', () => {
    const toolSkill = { id: 'tool-skill', name: '@deepseek-ai/dsh-tool-skill', config: {} }
    const patches = [{ insert: [{ id: 'preset-standard', name: '@deepseek-ai/dsh-agent-preset', config: { plugins: [toolSkill] } }] }]

    applyExcludedSkills(patches, [])

    expect(toolSkill.config).toEqual({})
  })

  it('round-trips the list and drops names that are not kebab-case', async () => {
    const home = await tempHome()
    expect(readDisabledSkills(home)).toEqual([])

    expect(writeDisabledSkills(home, ['zeta', 'alpha', 'alpha', 'Bad Name', '日报'])).toEqual(['alpha', 'zeta'])
    expect(readDisabledSkills(home)).toEqual(['alpha', 'zeta'])
  })

  it('treats a malformed policy file as an empty list', async () => {
    const home = await tempHome()
    const { writeFile } = await import('node:fs/promises')
    await writeFile(join(home, 'skills-disabled.json'), '{ not json', 'utf8')
    expect(readDisabledSkills(home)).toEqual([])
  })
})
