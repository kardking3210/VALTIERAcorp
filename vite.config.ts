import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import contactHandler from './api/contact.js';

function localContactFunction() {
  return {
    name: 'valtiera-local-contact-function',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405; res.setHeader('Allow', 'POST'); res.setHeader('Content-Type', 'application/json');
          return res.end(JSON.stringify({ error: 'Method not allowed.' }));
        }
        const chunks = [];
        let size = 0;
        for await (const chunk of req) {
          size += chunk.length;
          if (size > 6500) { res.statusCode = 413; res.setHeader('Content-Type', 'application/json'); return res.end(JSON.stringify({ error: 'Your message is too long.' })); }
          chunks.push(chunk);
        }
        try { req.body = JSON.parse(Buffer.concat(chunks).toString('utf8')); }
        catch { res.statusCode = 400; res.setHeader('Content-Type', 'application/json'); return res.end(JSON.stringify({ error: 'Invalid request body.' })); }
        const response = {
          status(code) { res.statusCode = code; return this; },
          setHeader(name, value) { res.setHeader(name, value); return this; },
          json(value) { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(value)); return this; },
        };
        await contactHandler(req, response);
      });
    },
  };
}
export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''));
  return { plugins: [react(), localContactFunction()] };
});
