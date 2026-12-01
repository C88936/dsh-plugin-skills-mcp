/**
 * Host half of the Skills & MCP plugin: the Skill catalog route the panel reads.
 *
 * MCP servers are not handled here. The deployment's own `mcp-manager` owns
 * server lifecycle, credentials and its settings editor, and the panel reaches
 * it through the Client remote that package publishes.
 */
import type { Context } from '@deepseek-ai/cordis'

/** One catalog entry as the panel receives it. */
interface SkillEntry {
  readonly name: string
  readonly description: string
  readonly source: string
  readonly path?: string
  readonly invocation: { readonly userInvocable: boolean }
}

/** The application's skill registry. */
interface SkillRegistry {
  list(options?: { cwd?: string | undefined }): Promise<readonly SkillEntry[]>
  get(name: string, options?: { cwd?: string | undefined }): Promise<(SkillEntry & { content: string }) | undefined>
}

/** The route registrar the Host connection service exposes. */
interface ConnectionService {
  fetch: {
    register(route: {
      readonly path: string
      readonly methods: readonly string[]
      readonly requestBody: 'buffered'
      readonly fetch: (request: Request) => Promise<Response>
    }): () => void
  }
}

/** Route the panel calls; it answers the catalog and one Skill's instructions. */
const ROUTE = '/api/skills-mcp.skills'

/**
 * Answer one catalog request.
 * @param request - the panel's GET request.
 * @param ctx - host context, read per request because a rebuild can replace the registry.
 * @returns the catalog, one Skill, or a structured failure.
 */
async function answer(request: Request, ctx: Context): Promise<Response> {
  const skills = ctx.get('skills') as SkillRegistry | undefined
  if (skills === undefined) return Response.json({ error: 'skills-unavailable' }, { status: 503 })
  const query = new URL(request.url).searchParams
  const cwd = query.get('cwd') ?? undefined
  try {
    const name = query.get('name')
    if (name === null) {
      const catalog = await skills.list(cwd === undefined ? undefined : { cwd })
      return Response.json(catalog.filter(item => item.invocation.userInvocable))
    }
    const item = await skills.get(name, cwd === undefined ? undefined : { cwd })
    return item?.invocation.userInvocable === true
      ? Response.json(item)
      : Response.json({ error: 'skill-not-found' }, { status: 404 })
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error)
    ctx.logger.warn(`skills-mcp: catalog request failed: ${reason}`)
    return Response.json({ error: 'skills-failed' }, { status: 500 })
  }
}

/** Cordis plugin name. */
export const name = 'skills-mcp'
/** The route needs the Host connection service. */
export const inject = ['connection']

/**
 * Mount the Skill catalog route.
 * @param ctx - host plugin context; the route is released with the fiber.
 */
export function apply(ctx: Context): void {
  ctx.inject(['connection'], (child) => {
    const connection = child.get('connection') as ConnectionService | undefined
    if (connection === undefined) return
    child.effect(() => connection.fetch.register({
      path: ROUTE,
      methods: ['GET'],
      requestBody: 'buffered',
      fetch: async request => await answer(request, child),
    }), 'skills-mcp: skill catalog route')
  })
}
