import { createProxyMiddleware } from 'http-proxy-middleware';

/**
 * Sets up a proxy middleware for the application.
 * @param {import('express').Application} app - The Express application instance.
 */
export default function setupProxy(app: import('express').Application): void {
    app.use(
        '/api',
        createProxyMiddleware({
            target: process.env.BACKEND_PROXY || 'http://localhost:8080', // Default fallback
            changeOrigin: true,
            // Uncomment this section if path rewriting is needed
            // pathRewrite: {
            //     '^/api': '', // Remove /api from the request path
            // },
            onProxyReq: (proxyReq, req) => {
                console.log('Proxying request to:', process.env.BACKEND_PROXY || 'http://localhost:8080');
                console.log('Original request path:', req.originalUrl);
                console.log('Proxied request path:', proxyReq.path);
            },
            onError: (err) => {
                console.error('Proxy error:', err);
            },
            onProxyRes: (proxyRes) => {
                console.log('Received response from target:', proxyRes.statusCode);
            },
        })
    );
}
