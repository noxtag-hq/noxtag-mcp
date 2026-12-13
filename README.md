# noxtag MCP server: check any website's tracking from your AI assistant

Ask Claude, ChatGPT, Cursor or any MCP client "is GA4 set up right on example.com?" and get a real answer. The noxtag MCP server loads the page in a real browser, reads every analytics and ad request, and returns what is broken and how to fix it.

- **Hosted:** `https://noxtag.com/api/scan/mcp` (Streamable HTTP)
- **Free:** 25 fresh scans a day per API key. Get a key at [noxtag.com/developers](https://noxtag.com/developers/).
- **Read-only:** it only looks at public pages, the same way a visitor's browser does.
- **Official MCP Registry:** `com.noxtag/tracking-checker`

## Tools

| Tool | What it does |
| --- | --- |
| `scan_website_tracking` | Checks one page: GA4 installed and sending, duplicate page_view, Universal Analytics leftovers, GTM containers, Google Consent Mode v2, consent banner, marketing cookies before consent, ad pixels, personal data in hits, data layer, server-side tagging, and Google Ads click IDs and UTM tags surviving redirects. Returns a score, each failing check with its fix, and the tracking IDs found. |
| `find_tracking_ids` | Lists the GA4 measurement IDs, GTM containers, Google Ads IDs, Meta Pixel IDs, consent tools and other marketing tags on a page. |

## Connect

### Claude Code
```bash
claude mcp add --transport http noxtag https://noxtag.com/api/scan/mcp --header "Authorization: Bearer nxk_your_key"
```

### Claude Desktop, Cursor, VS Code and other clients with remote servers
```json
{
  "mcpServers": {
    "noxtag": {
      "type": "http",
      "url": "https://noxtag.com/api/scan/mcp",
      "headers": { "Authorization": "Bearer nxk_your_key" }
    }
  }
}
```

### Clients that only run local (stdio) servers
This repo has a tiny stdio bridge (no dependencies, Node 18+) that forwards to the hosted server:
```json
{
  "mcpServers": {
    "noxtag": {
      "command": "npx",
      "args": ["-y", "github:noxtag-hq/noxtag-mcp"],
      "env": { "NOXTAG_API_KEY": "nxk_your_key" }
    }
  }
}
```
Or with Docker: `docker build -t noxtag-mcp . && docker run -i --rm -e NOXTAG_API_KEY=nxk_your_key noxtag-mcp`

## Example prompts
- "Check the tracking on shop.example.com/checkout and tell me what to fix first."
- "Which GA4 and GTM IDs load on example.com?"
- "Does example.com set marketing cookies before the visitor consents?"

## More
- REST API and Zapier integration: [noxtag.com/developers](https://noxtag.com/developers/)
- The same checks in your browser: [free tracking checker](https://noxtag.com/tools/tracking-checker/)
- Want it fixed, not just found? [noxtag tracking audit and fix](https://noxtag.com/audit/)

Questions: hello@noxtag.com. Made by the noxtag team.
