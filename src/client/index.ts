/**
 * Client half of the Skills & MCP plugin: the two tabs the Plugins page hosts.
 *
 * The Skill tab reads the Host's catalog through the route this package's host
 * half mounts. The MCP tab reaches the deployment's `mcp-manager` through that
 * package's Client remote, so server lifecycle and credentials stay with it.
 */
import type { Context } from '@deepseek-ai/cordis'
import { ManagedSkillsTab } from './ManagedSkillsTab.tsx'
import { ManagedMcpTab } from './ManagedMcpTab.tsx'
import { createManagedMcp } from './managed-mcp.ts'
import { managedMcpDictionaries } from './locales/managed-mcp.ts'
import { managedSkillDictionaries } from './locales/managed-skills.ts'

/** Skill tab's locale namespace. */
const SKILL_NAMESPACE = 'plugins.managedSkills'
/** MCP tab's locale namespace. */
const MCP_NAMESPACE = 'plugins.managedMcp'

/** Cordis plugin name. */
export const name = 'skills-mcp'
/** The tabs need the slot registry, the dictionaries, and an active session controller. */
export const inject = ['slots', 'locale']

/**
 * Register the Skill and MCP tabs.
 * @param ctx - Client plugin context; both registrations leave with its fiber.
 */
export function apply(ctx: Context): void {
  ctx.effect(() => ctx.locale.register(SKILL_NAMESPACE, managedSkillDictionaries), 'skills-mcp: Skills dictionaries')
  ctx.slots.inject('plugins.tab', () => ctx.slots.register({
    name: 'plugins.tab',
    id: 'skills-mcp-skills',
    order: -20,
    locale: SKILL_NAMESPACE,
    label: () => ctx.locale.bind(SKILL_NAMESPACE)('tab'),
    inject: () => ({
      // The panel has no carrier to bind a project folder, so the catalog covers
      // the global scope; a deployment that knows its workspace passes a path.
      projectPath: null,
      launchWorkspacePath: undefined,
      openSkillFile: async () => { throw new Error('Skill file action unavailable') },
      start: (skill: string, workspaceId: Parameters<typeof ctx.uiWorkspace.startSession>[0]) => {
        ctx.uiWorkspace.startSession(workspaceId, { prompt: '/' + skill + ' ', fresh: true })
      },
    }),
  }, ManagedSkillsTab))

  ctx.inject(['remote.mcpManager', 'configForms'], (mcpScope: Context) => {
    const actions = createManagedMcp(mcpScope)
    mcpScope.effect(() => mcpScope.locale.register(MCP_NAMESPACE, managedMcpDictionaries), 'skills-mcp: MCP dictionaries')
    mcpScope.slots.inject('plugins.tab', () => mcpScope.slots.register({
      name: 'plugins.tab',
      id: 'skills-mcp-mcp',
      order: -10,
      locale: MCP_NAMESPACE,
      label: () => mcpScope.locale.bind(MCP_NAMESPACE)('tab'),
      inject: () => ({ ...actions, pickExe: undefined }),
    }, ManagedMcpTab))
  })
}
