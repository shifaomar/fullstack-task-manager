import { createProxyMiddleware } from 'http-proxy-middleware';

/**
 * Sets up a proxy middleware for the application.
 * @param {import('express').Express} app - The Express application instance.
 * @returns {void}
 */
export default function setupProxy(app) {
    app.use(
        '/api',
        createProxyMiddleware({
            target: process.env.BACKEND_PROXY,
            changeOrigin: true,
            onProxyReq: (proxyReq, req) => {
                console.log('Proxying request to:', 'http://localhost:8080');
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
