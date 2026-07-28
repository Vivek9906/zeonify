import { defineConfig } from 'vite'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

function getHtmlEntries(dir, entries = {}) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = resolve(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory() && file !== 'node_modules' && file !== 'dist') {
      getHtmlEntries(fullPath, entries);
    } else if (file.endsWith('.html')) {
      // Create a relative path without extension as the entry name
      let entryName = fullPath.replace(__dirname, '').replace(/^[\\\/]+/, '').replace('.html', '');
      // Replace path separators with underscores for rollup entry names
      entryName = entryName.replace(/[\\\/]/g, '_');
      // special case for index.html at root
      if (entryName === 'index') entryName = 'main';
      entries[entryName] = fullPath;
    }
  }
  return entries;
}

export default defineConfig({
  plugins: [],
  build: {
    rollupOptions: {
      input: getHtmlEntries(__dirname)
    }
  }
})
