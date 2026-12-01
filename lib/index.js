/** Route the panel calls; it answers the catalog and one Skill's instructions. */
const ROUTE = '/api/skills-mcp.skills';
/**
 * Answer one catalog request.
 * @param request - the panel's GET request.
 * @param ctx - host context, read per request because a rebuild can replace the registry.
 * @returns the catalog, one Skill, or a structured failure.
 */
async function answer(request, ctx) {
    const skills = ctx.get('skills');
    if (skills === undefined)
        return Response.json({ error: 'skills-unavailable' }, { status: 503 });
    const query = new URL(request.url).searchParams;
    const cwd = query.get('cwd') ?? undefined;
    try {
        const name = query.get('name');
        if (name === null) {
            const catalog = await skills.list(cwd === undefined ? undefined : { cwd });
            return Response.json(catalog.filter(item => item.invocation.userInvocable));
        }
        const item = await skills.get(name, cwd === undefined ? undefined : { cwd });
        return item?.invocation.userInvocable === true
            ? Response.json(item)
            : Response.json({ error: 'skill-not-found' }, { status: 404 });
    }
    catch (error) {
        const reason = error instanceof Error ? error.message : String(error);
        ctx.logger.warn(`skills-mcp: catalog request failed: ${reason}`);
        return Response.json({ error: 'skills-failed' }, { status: 500 });
    }
}
/** Cordis plugin name. */
export const name = 'skills-mcp';
/** The route needs the Host connection service. */
export const inject = ['connection'];
/**
 * Mount the Skill catalog route.
 * @param ctx - host plugin context; the route is released with the fiber.
 */
export function apply(ctx) {
    ctx.inject(['connection'], (child) => {
        const connection = child.get('connection');
        if (connection === undefined)
            return;
        child.effect(() => connection.fetch.register({
            path: ROUTE,
            methods: ['GET'],
            requestBody: 'buffered',
            fetch: async (request) => await answer(request, child),
        }), 'skills-mcp: skill catalog route');
    });
}
//# sourceMappingURL=index.js.map