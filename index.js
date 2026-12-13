#!/usr/bin/env node
// noxtag MCP server, stdio edition: a thin bridge to the hosted server at https://noxtag.com/api/scan/mcp.
// Use it with MCP clients that only start local (stdio) servers. Clients that support remote servers
// can connect to the hosted URL directly (see README.md).
// Needs Node 18+ and a free API key from https://noxtag.com/developers/ in NOXTAG_API_KEY.
'use strict';
const readline = require('readline');

const ENDPOINT = process.env.NOXTAG_MCP_URL || 'https://noxtag.com/api/scan/mcp';
const KEY = (process.env.NOXTAG_API_KEY || '').trim();

function send(msg) { process.stdout.write(JSON.stringify(msg) + '\n'); }

async function forward(msg) {
  const headers = { 'content-type': 'application/json', accept: 'application/json, text/event-stream', 'user-agent': 'noxtag-mcp-stdio/1.0' };
  if (KEY) headers.authorization = 'Bearer ' + KEY;
  try {
    const r = await fetch(ENDPOINT, { method: 'POST', headers, body: JSON.stringify(msg) });
    if (r.status === 202) return; // notification accepted
    const text = await r.text();
    let out;
    try { out = JSON.parse(text); } catch (e) { out = null; }
    if (out) return Array.isArray(out) ? out.forEach(send) : send(out);
    if (msg.id !== undefined) send({ jsonrpc: '2.0', id: msg.id, error: { code: -32603, message: `noxtag returned HTTP ${r.status}` } });
  } catch (e) {
    if (msg.id !== undefined) send({ jsonrpc: '2.0', id: msg.id, error: { code: -32603, message: 'Could not reach noxtag: ' + e.message } });
  }
}

const rl = readline.createInterface({ input: process.stdin });
rl.on('line', (line) => {
  if (!line.trim()) return;
  let msg;
  try { msg = JSON.parse(line); } catch (e) { return send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }); }
  forward(msg);
});
