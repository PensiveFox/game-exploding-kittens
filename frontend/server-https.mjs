import { createServer } from 'https';
import { parse } from 'url';
import next from 'next';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = process.env.PORT || 3000;

// Initialize Next.js app
const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  // Check if HTTPS certificates exist
  const httpsOptions = {};
  const certPath = path.join(__dirname, 'certs', 'localhost.pem');
  const keyPath = path.join(__dirname, 'certs', 'localhost-key.pem');
  
  if (fs.existsSync(certPath) && fs.existsSync(keyPath)) {
    console.log('🔐 HTTPS certificates found, starting HTTPS server...');
    httpsOptions.cert = fs.readFileSync(certPath);
    httpsOptions.key = fs.readFileSync(keyPath);
    
    // Create HTTPS server
    createServer(httpsOptions, async (req, res) => {
      try {
        const parsedUrl = parse(req.url, true);
        await handle(req, res, parsedUrl);
      } catch (err) {
        console.error('Error occurred handling', req.url, err);
        res.statusCode = 500;
        res.end('internal server error');
      }
    })
    .once('error', (err) => {
      console.error('HTTPS Server error:', err);
      process.exit(1);
    })
    .listen(port, () => {
      console.log(`✅ HTTPS Server ready on https://${hostname}:${port}`);
      console.log('🎯 QR Scanner will now work with full camera access!');
      console.log('📱 Open https://localhost:3000/tea to test QR scanning');
    });
  } else {
    console.log('❌ HTTPS certificates not found!');
    console.log('📋 Please run the setup script first:');
    console.log('   chmod +x setup-https.sh && ./setup-https.sh');
    process.exit(1);
  }
});
