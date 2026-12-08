import { highlight } from '#lib/server/highlight.js';

// Built once, at deploy time
export const prerender = true;

const command = `curl https://hl.fouram.co/api/highlight \\
  -H 'Content-Type: application/json' \\
  -d '{"code": "echo hi", "language": "bash"}'`;

// The command, highlighted by the service itself
export async function load() {
  return { command: await highlight(command, 'bash', 'tablo-light') };
}
