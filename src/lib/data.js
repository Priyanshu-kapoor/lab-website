import fs from 'node:fs';
import path from 'node:path';
import { load as parseYaml } from 'js-yaml';

const dir = path.join(process.cwd(), 'src', 'data');
export const load = (name) => parseYaml(fs.readFileSync(path.join(dir, `${name}.yaml`), 'utf8'));

// Prefix internal links and image paths with the site's base path.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (p = '/') => `${base}${p.startsWith('/') ? p : '/' + p}`;

export const initials = (name = '') =>
  name.replace(/,.*$/, '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
