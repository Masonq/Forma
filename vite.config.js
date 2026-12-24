import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({ plugins: [react()], define: { __V__: JSON.stringify(Date.now().toString(36)) }, build: { target: 'es2020', assetsInlineLimit: 0 }, preview: { proxy: { '/api': { target: 'http://127.0.0.1:8160', ws: true } } }, server: { proxy: { '/api': { target: 'http://127.0.0.1:8160', ws: true } } } });
