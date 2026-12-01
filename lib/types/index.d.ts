/**
 * Host half of the Skills & MCP plugin: the Skill catalog route the panel reads.
 *
 * MCP servers are not handled here. The deployment's own `mcp-manager` owns
 * server lifecycle, credentials and its settings editor, and the panel reaches
 * it through the Client remote that package publishes.
 */
import type { Context } from '@deepseek-ai/cordis';
/** Cordis plugin name. */
export declare const name = "skills-mcp";
/** The route needs the Host connection service. */
export declare const inject: string[];
/**
 * Mount the Skill catalog route.
 * @param ctx - host plugin context; the route is released with the fiber.
 */
export declare function apply(ctx: Context): void;
//# sourceMappingURL=index.d.ts.map