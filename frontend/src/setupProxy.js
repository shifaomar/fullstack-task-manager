import { createProxyMiddleware } from 'http-proxy-middleware';

export default function setupProxy(app) {
    app.use(
        '/api',
        createProxyMiddleware({
            target: process.env.BACKEND_PROXY,
            changeOrigin: true,
            onProxyReq: (proxyReq, req, res) => {
                console.log('Proxying request to:', process.env.BACKEND_PROXY);
                console.log('Original request path:', req.originalUrl);
                console.log('Proxied request path:', proxyReq.path);
            },
            onError: (err, req, res) => {
                console.error('Proxy error:', err);
            },
            onProxyRes: (proxyRes, req, res) => {
                console.log('Received response from target:', proxyRes.statusCode);
            },
        })
    );
}
