# Skill policy prototype (extracted from the dsh-vscode fork)

This directory preserves the uncommitted "disabled skills" work that lived in the
`dsh-vscode` fork working tree on 2026-12-02. It was moved here at the user's
request so the fork can be merged with upstream `dsh-v0.2.3-alpha.3` from a clean
tree, and so the feature can be finished in the skills/MCP product instead.

## What it implements

- `<DSH_HOME>/skills-disabled.json`: a per-installation list of Skill names the
  user turned off.
- The VS Code host reads that file at boot and passes the disabled set into the
  preset composition.
- `packages/skill`, `packages/skill/skill-filesystem`, `packages/fs/tool-fs-search`
  and `packages/extensions/tool-cordis` filter what they publish so a disabled
  Skill disappears from the model catalog and the tool list.
- The managed **Skills** tab gains a per-row toggle.

## Why this is a prototype, not a patch you can drop into this plugin

The change edits DSH core packages and the VS Code host, so it cannot ship as a
plugin package as-is. A plugin-side version has to be re-expressed against the
plugin's own host and client halves:

| Concern | Fork prototype | Plugin-side shape |
| --- | --- | --- |
| Disabled set storage | `skills-disabled.json` under `DSH_HOME` | the plugin's own host route and storage |
| Catalog filtering | core `skill` / `skill-filesystem` filtering | filter the catalog the plugin's `GET /api/skills-mcp.skills` serves |
| Tool filtering | `tool-fs-search`, `tool-cordis` | out of reach for a plugin; needs an upstream seam |
| Toggle UI | managed Skills tab in `ui-agent-preset` | this plugin's `ManagedSkillsTab` |

## Files

| File | Origin |
| --- | --- |
| `skill-policy.patch` | full diff of the 24 touched paths, including the two new host files |
| `skill-policy.ts` | `apps/vscode/src/host/skill-policy.ts` as it stood in the fork |
| `skill-policy.spec.ts` | its unit test |

## Known state

The user reported that some Skill features do not work correctly while validating
the AI-developed Skill/MCP panels. That report has not been reproduced or
narrowed down here; this directory only preserves the code so no work is lost.
