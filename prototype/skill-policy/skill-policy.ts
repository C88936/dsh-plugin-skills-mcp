/**
 * Durable per-user skill enablement for the VS Code Skills page.
 *
 * The list lives beside the DSH home and is applied to every agent-preset
 * patch before the Host boots, so each preset's `tool-skill` entry receives
 * `excludedSkills` and the model catalog and named loads both omit disabled
 * skills. Applying it needs a Host restart because preset configs are read
 * during boot.
 * @module @deepseek-ai/dsh-vscode/host/skill-policy
 */
import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

/** Policy file name, relative to the DSH home. */
const POLICY_FILE = 'skills-disabled.json'

/** The registry's public kebab-case skill name grammar. */
const SKILL_NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/

/**
 * Read the disabled skill names stored for one DSH home.
 * @param home - absolute DSH home directory.
 * @returns validated names, or an empty list when the file is absent or malformed.
 */
export function readDisabledSkills(home: string): string[] {
  let raw: string
  try {
    raw = readFileSync(join(home, POLICY_FILE), 'utf8')
  } catch {
    // A missing policy file is the ordinary "nothing disabled" state.
    return []
  }
  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    // A malformed policy file must not prevent the Host from booting.
    return []
  }
  if (!isRecord(parsed) || !Array.isArray(parsed.disabled)) return []
  return parsed.disabled.filter((name): name is string => typeof name === 'string' && SKILL_NAME.test(name))
}

/**
 * Persist the disabled skill names for one DSH home.
 * @param home - absolute DSH home directory.
 * @param names - candidate names; invalid and duplicate names are dropped.
 * @returns the normalized list that was written.
 */
export function writeDisabledSkills(home: string, names: readonly unknown[]): string[] {
  const normalized = [...new Set(names.filter((name): name is string => typeof name === 'string' && SKILL_NAME.test(name)))].sort()
  mkdirSync(home, { recursive: true })
  const path = join(home, POLICY_FILE)
  const temporary = `${path}.${process.pid}.tmp`
  writeFileSync(temporary, `${JSON.stringify({ disabled: normalized }, null, 2)}\n`, 'utf8')
  renameSync(temporary, path)
  return normalized
}

/**
 * Apply the disabled list to every agent-preset row in a patch list.
 *
 * The patches are detached objects returned by `readProfilePatches`, so this
 * mutation only affects the boot in progress. A preset row without a
 * `tool-skill` entry keeps its own behavior; a present entry receives the list
 * merged over its existing config.
 * @param patches - detached patch list about to be handed to the Loader.
 * @param names - validated disabled skill names.
 */
export function applyExcludedSkills(patches: readonly unknown[], names: readonly string[]): void {
  if (names.length === 0) return
  // The bundle presets are `insert` rows, while the VS Code preset overlays are
  // top-level id-targeted replacements; both carry the whole `plugins` array.
  const applyRow = (row: unknown): void => {
    if (!isRecord(row) || row.name !== '@deepseek-ai/dsh-agent-preset') return
    if (!isRecord(row.config) || !Array.isArray(row.config.plugins)) return
    for (const plugin of row.config.plugins) {
      if (!isRecord(plugin) || plugin.id !== 'tool-skill') continue
      const config = isRecord(plugin.config) ? plugin.config : {}
      const existing = Array.isArray(config.excludedSkills)
        ? config.excludedSkills.filter((name): name is string => typeof name === 'string')
        : []
      // Union: a deployment overlay may already hide shipped skills.
      plugin.config = { ...config, excludedSkills: [...new Set([...existing, ...names])] }
    }
  }
  for (const patch of patches) {
    if (!isRecord(patch)) continue
    applyRow(patch)
    if (!Array.isArray(patch.insert)) continue
    for (const row of patch.insert) applyRow(row)
  }
}

/**
 * @param value - candidate value from a JSON or patch boundary.
 * @returns whether the value is a plain object record.
 */
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}
