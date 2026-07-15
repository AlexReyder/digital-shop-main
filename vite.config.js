import { defineConfig } from 'vite';

const removeCrossoriginForLocalBuild = () => ({
  name: 'remove-crossorigin-for-local-build',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html) {
      return html.replace(/\s+crossorigin(?:="[^"]*")?/g, '');
    },
  },
});

const inlineEntryScriptForLocalBuild = () => ({
  name: 'inline-entry-script-for-local-build',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html, context) {
      if (!context.bundle) {
        return html;
      }

      const entryChunk = Object.values(context.bundle).find(
        (bundleItem) => bundleItem.type === 'chunk' && bundleItem.isEntry,
      );

      if (!entryChunk) {
        return html;
      }

      const entryPath = `./${entryChunk.fileName}`;
      const escapedEntryPath = entryPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const entryScriptPattern = new RegExp(
        `<script\\s+type="module"[^>]*\\bsrc="${escapedEntryPath}"[^>]*><\\/script>`,
      );
      const inlineCode = entryChunk.code.replace(/<\/script/gi, '<\\/script');
      const htmlWithoutEntryScript = html.replace(entryScriptPattern, '');

      return htmlWithoutEntryScript.replace('</body>', `<script>${inlineCode}</script>\n</body>`);
    },
  },
});

export default defineConfig({
  base: './',
  plugins: [removeCrossoriginForLocalBuild(), inlineEntryScriptForLocalBuild()],
  build: {
    assetsInlineLimit: 0,
  },
  server: {
    port: 5173,
    strictPort: true,
  },
  preview: {
    port: 4173,
    strictPort: true,
  },
});
