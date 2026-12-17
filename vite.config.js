import { defineConfig } from 'vite';
import glsl from 'vite-plugin-glsl';
import eslint from 'vite-plugin-eslint';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig(({ mode }) => {
	const cloudflare = mode === 'cloudflare';

	return {
		publicDir: cloudflare ? 'cloudflare' : 'public',
		plugins: [
			glsl(),
			eslint(),
			!cloudflare && visualizer({
				open: true,
				filename: 'stats.html',
			}),
		],
		build: {
			sourcemap: !cloudflare,
		},
	};
});
