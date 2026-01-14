import { defineConfig } from "vite";

export default defineConfig({
    build: {
        rollupOptions: {
            // 分包优化 - 第三方库
            manualChunks(id) {
                if (id.includes('node_modules')) {
                    return 'vendor';
                }
            }
        }
    }
})