import { defineConfig } from 'vite';
import pugPlugin from 'vite-plugin-pug';

export default defineConfig({
  plugins: [pugPlugin({ pretty: true })],
  build: {
    minify: false,
    rollupOptions: {
      input: {
        index: 'index.html',
        orders: 'orders.html',
      },
      output: {
        entryFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name].[ext]',
      },
    },
  },
});
