import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { viteSingleFile } from 'vite-plugin-singlefile';

export default defineConfig({
  appType: 'spa',
  base: './',
  plugins: [vue(), viteSingleFile({ removeViteModuleLoader: true })],
});
