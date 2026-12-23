// Reads content/bus-notices.yaml for the build, with plain YYYY-MM-DD dates.
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { CONTENT_DIR, ymd } from './content.mjs';
export function loadBusNotices() {
  const list = YAML.parse(fs.readFileSync(path.join(CONTENT_DIR, 'bus-notices.yaml'), 'utf8'))?.notices ?? [];
  return list.map((n) => ({ ...n, from: ymd(n.from), to: ymd(n.to), source: { ...n.source, checked: ymd(n.source?.checked) } }));
}
