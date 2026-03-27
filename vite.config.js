import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react({
            // React 19: Habilita JSX Dev para desenvolvimento mais rápido
            jsxDev: true,
            // Otimizações de build para React 19
            include: '**/*.{tsx,ts,jsx,js}',
        })
    ],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
            '@modules': path.resolve(__dirname, './src/modules'),
            '@shared': path.resolve(__dirname, './src/shared'),
            '@config': path.resolve(__dirname, './src/config'),
            '@mocks': path.resolve(__dirname, './src/mocks'),
            '@tests': path.resolve(__dirname, './tests'),
        },
    },
    server: {
        port: 3000,
        open: true,
        // Otimização: Pre-bundle dependencies para dev mais rápido
        warmup: {
            clientFiles: [
                './src/main.tsx',
                './src/App.tsx',
                './src/contexts/AuthContext.tsx',
            ],
        },
    },
    build: {
        sourcemap: false, // Remove sourcemap em produção para build menor
        minify: 'esbuild', // Esbuild é mais rápido que Terser
        target: 'esnext', // Target moderno para melhor performance
        rollupOptions: {
            output: {
                manualChunks: {
                    'react-vendor': ['react', 'react-dom', 'react-router-dom'],
                    'tanstack-vendor': ['@tanstack/react-query', '@tanstack/react-table'],
                    'ui-vendor': ['@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu', '@radix-ui/react-select'],
                    'charts-vendor': ['recharts'],
                    'utils-vendor': ['date-fns', 'dinero.js', 'zod'],
                },
            },
        },
        // Otimização: Tree shaking agressivo
        treeShake: true,
        // Otimização: Limitar tamanho do chunk
        chunkSizeWarningLimit: 500,
    },
    // Otimização: Configurações do esbuild para build mais rápido
    esbuild: {
        drop: process.env.NODE_ENV === 'production' ? ['console', 'debugger'] : [],
        legalComments: 'none',
    },
    // Otimização: Cache de dependências
    optimizeDeps: {
        include: [
            'react',
            'react-dom',
            'react-router-dom',
            '@tanstack/react-query',
            '@tanstack/react-table',
            'lucide-react',
        ],
        exclude: ['msw'],
    },
});
