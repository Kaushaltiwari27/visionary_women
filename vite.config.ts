import { defineConfig, loadEnv, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import type { IncomingMessage, ServerResponse } from 'http';

function localVercelApiPlugin(): Plugin {
  return {
    name: 'local-vercel-api',
    apply: 'serve',
    configureServer(server) {
      const env = loadEnv('development', process.cwd(), '');
      Object.assign(process.env, env);

      server.middlewares.use(async (req: IncomingMessage, res: ServerResponse, next) => {
        const urlPath = (req.url || '').split('?')[0];
        if (!urlPath.startsWith('/api/')) {
          return next();
        }

        const routeMap: Record<string, string> = {
          '/api/create-order': '/api/create-order.ts',
          '/api/verify-payment': '/api/verify-payment.ts',
          '/api/razorpay-webhook': '/api/razorpay-webhook.ts',
          '/api/verify-skillbridge': '/api/verify-skillbridge.ts',
          '/api/gst-lookup': '/api/gst-lookup.ts',
          '/api/google-reviews': '/api/google-reviews.ts',
          '/api/send-enquiry-emails': '/api/send-enquiry-emails.ts',
        };

        const modulePath = routeMap[urlPath];
        if (!modulePath) {
          res.statusCode = 404;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'API route not found' }));
          return;
        }

        try {
          // Parse JSON body for non-webhook routes
          let parsedBody: unknown = undefined;
          if (urlPath !== '/api/razorpay-webhook' && req.method === 'POST') {
            const chunks: Buffer[] = [];
            for await (const chunk of req) {
              chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
            }
            const raw = Buffer.concat(chunks).toString('utf8');
            parsedBody = raw ? JSON.parse(raw) : {};
          }

          const mod = await server.ssrLoadModule(modulePath);
          const mockReq = Object.assign(req, { body: parsedBody });
          const mockRes = Object.assign(res, {
            status(code: number) {
              res.statusCode = code;
              return mockRes;
            },
            json(payload: unknown) {
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(payload));
              return mockRes;
            },
          });

          await mod.default(mockReq, mockRes);
        } catch (err) {
          console.error('Local API error:', err);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              error: err instanceof Error ? err.message : 'Internal server error',
            })
          );
        }
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), localVercelApiPlugin()],
  server: {
    port: 3000,
    host: true,
  },
});
