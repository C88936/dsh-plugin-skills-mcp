# dsh-plugin-skills-mcp

Skill catalog and MCP server management for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness), as one panel in the Plugins page.

## What it adds

- **Skills** — browse the deployment's Skill catalog, read one Skill's instructions, copy its Markdown, and start a conversation with it already selected.
- **MCP** — list the configured MCP servers with their connection status, add a stdio or streamable-HTTP server, edit or remove one, import a JSON block, and probe the tools a server exposes.

The plugin ships a host half and a client half:

| Half | File | Responsibility |
| --- | --- | --- |
| Host | `src/index.ts` | Mounts `GET /api/skills-mcp.skills`: the Skill catalog and one Skill's instructions, read from the application's skill registry |
| Client | `src/client/` | The two tabs, their dictionaries, and the MCP editor store |

MCP server lifecycle, credentials and settings stay with the deployment's own `mcp-manager` package; the panel reaches it through that package's Client remote.

## Install

```sh
dsh plugin add dsh-plugin-skills-mcp
```

The bundle patch in `cordis.patch.yml` mounts the host half. The client half is discovered from the `dsh.client` manifest and appears as the **Skills** and **MCP** tabs on the Plugins page.

## Requirements

- DeepSeek Harness `>=0.2.3 <0.3.0`
- A deployment whose composition mounts the Plugins page and an `mcp-manager` remote

## Design

The panel is the Skill and MCP surface this fork built for its VS Code extension, moved out of the extension so any DSH deployment can use it:

- One page, two tabs, both read-only unless you act on a row.
- The Skill tab answers from a host route rather than a filesystem walk in the browser, so the catalog is the same one the agent sees.
- The MCP tab never runs a command to render: connection status comes from the manager's live snapshot, and probing is an explicit action.

## Licence

MIT.
